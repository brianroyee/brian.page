from datetime import datetime

from flask import Flask, render_template, jsonify, request
from config import Config
from models import db, CreativeWork, Visitor
from admin import init_admin

from content import (
    PROFILE,
    BIOGRAPHY,
    EDUCATION,
    INTERESTS,
    EXPERIENCE,
    EXPERIENCE_GROUPS,
    ARTICLES,
    WRITING_CATEGORIES,
    INITIATIVES,
    SESSIONS,
    PROJECTS,
    FOOTER_NOTE,
)

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)
init_admin(app)

# Everything the public templates render comes from content.py.
SITE_CONTEXT = {
    "profile": PROFILE,
    "biography": BIOGRAPHY,
    "education": EDUCATION,
    "interests": INTERESTS,
    "experience": EXPERIENCE,
    "experience_groups": EXPERIENCE_GROUPS,
    "articles": ARTICLES,
    "writing_categories": WRITING_CATEGORIES,
    "initiatives": INITIATIVES,
    "sessions": SESSIONS,
    "projects": PROJECTS,
    "footer_note": FOOTER_NOTE,
}


@app.route('/api/creatives')
def get_creatives():
    # Optional read-only feed. If the database is unavailable (e.g. missing
    # DATABASE_URL on Vercel) degrade to an empty list instead of a 500.
    try:
        works = CreativeWork.query.filter_by(is_published=True).order_by(CreativeWork.date_created.desc()).all()
        return jsonify([{'title': work.title, 'url': work.url} for work in works])
    except Exception as e:
        try:
            db.session.rollback()
        except Exception:
            pass
        app.logger.error(f"Error loading creatives: {e}")
        return jsonify([])


@app.route('/api/track-visit', methods=['POST'])
def track_visit():
    try:
        new_visitor = Visitor(ip_address=request.remote_addr, user_agent=request.headers.get('User-Agent'))
        db.session.add(new_visitor)
        db.session.commit()
        return jsonify({'status': 'success'}), 201
    except Exception as e:
        try:
            db.session.rollback()  # Rollback on error to prevent broken sessions
        except Exception:
            pass
        app.logger.error(f"Error tracking visit: {e}")
        # Analytics are optional: never surface a failed request for a
        # page view when the database is not reachable.
        return jsonify({'status': 'unavailable'}), 200


SITE_URL = 'https://brian-page.vercel.app'


@app.route('/robots.txt')
def robots_txt():
    body = 'User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n' % SITE_URL
    return app.response_class(body, mimetype='text/plain')


@app.route('/sitemap.xml')
def sitemap_xml():
    pages = [
        ('/', '1.0', 'daily'),
        ('/creatives', '0.5', 'monthly'),
    ]
    urls = '\n'.join(
        '  <url>\n'
        '    <loc>%s%s</loc>\n'
        '    <lastmod>%s</lastmod>\n'
        '    <changefreq>%s</changefreq>\n'
        '    <priority>%s</priority>\n'
        '  </url>' % (SITE_URL, path, datetime.utcnow().date().isoformat(), freq, prio)
        for path, prio, freq in pages
    )
    body = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        '%s\n'
        '</urlset>\n' % urls
    )
    return app.response_class(body, mimetype='application/xml')


@app.route('/')
def index():
    return render_template('index.html', **SITE_CONTEXT)


@app.route('/creatives')
def creatives():
    return render_template('creative.html', **SITE_CONTEXT)


if __name__ == '__main__':
    app.run(debug=True)
