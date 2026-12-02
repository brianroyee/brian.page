"""
content.py
==========

Single source of truth for every piece of editorial content on the public site.

Everything the templates render - biography, experience, interests, writing,
initiatives, projects and links - lives here as plain Python data structures.
Edit this file to update the website; no template or markup changes required.

Content integrity rules
-----------------------
* Experience entries are transcribed from Brian's LinkedIn profile export.
* Roles without confirmed dates use `period=None` and render without a date.
* `ARTICLES` is intentionally empty until real pieces exist. Never fabricate
  titles, publications or dates to fill the section.
"""

# ---------------------------------------------------------------------------
# Identity
# ---------------------------------------------------------------------------

PROFILE = {
    "first_name": "Brian",
    "middle_name": "Roy",
    "last_name": "Mathew",
    "name": "Brian Roy Mathew",
    "initials": "BRM",
    "location": "Ernakulam, Kerala, India",
    "status": "Engineering student · Researcher · Community builder",
    "headline": "Exploring the intersections of power, policy, technology and society.",
    "standfirst": (
        "I'm Brian Roy Mathew - an engineering student, researcher and community "
        "builder with interests in journalism, geopolitics, public affairs and "
        "technology. I explore ideas, investigate issues and bring people together "
        "around meaningful initiatives."
    ),
    "email": "briancodee@gmail.com",
    "linkedin": "https://www.linkedin.com/in/brianroymathew/",
    "github": "https://github.com/brianroyee",
    "ryndeer": "https://ryndeer.pages.dev",
}

# ---------------------------------------------------------------------------
# Biography - the long-form About copy
# ---------------------------------------------------------------------------

BIOGRAPHY = [
        (
            "I study Electrical and Electronics Engineering at Adi Shankara Institute "
            "of Engineering and Technology, Kalady. Alongside the degree, I spend most "
            "of my time reading about how countries, institutions and policies actually "
            "work - and writing about what I find."
        ),
        (
            "My interest in journalism is investigative rather than performative: "
            "documenting things properly, checking claims against records, and asking "
            "the follow-up question that usually goes unasked. That instinct came from "
            "engineering, where a system either behaves as described or it does not."
        ),
        (
            "I have spent the last few years building and running communities - a "
            "technology collective, campus chapters of IEEE and Hack Club, and a "
            "student science club. Organising people around a shared goal is the work "
            "I find most rewarding, and it is the thread running through everything "
            "else I do."
        ),
        (
            "The long-term aim is straightforward: to build a public body of work that "
            "is accurate, useful and worth returning to - and to connect people who "
            "ought to be talking to each other."
        ),
    ]

# ---------------------------------------------------------------------------
# Areas of interest
# ---------------------------------------------------------------------------

INTERESTS = [
    {
        "number": "01",
        "title": "Geopolitics & International Affairs",
        "description": (
            "International relations, diplomacy, global power dynamics, foreign "
            "policy and the developments that move borders and alliances."
        ),
        "keywords": ["Diplomacy", "Foreign policy", "Global order"],
    },
    {
        "number": "02",
        "title": "Politics & Public Policy",
        "description": (
            "Governance, public institutions, political developments, policy "
            "decisions and the accountability that follows them."
        ),
        "keywords": ["Governance", "Institutions", "Accountability"],
    },
    {
        "number": "03",
        "title": "Journalism & Investigations",
        "description": (
            "Independent journalism, investigative research, fact-checking, "
            "documentation and reporting in the public interest."
        ),
        "keywords": ["Reporting", "Research", "Verification"],
    },
    {
        "number": "04",
        "title": "Economics & Society",
        "description": (
            "Economic developments, public welfare, youth issues, employment, "
            "inequality and the forces shaping everyday life."
        ),
        "keywords": ["Gen Z", "Employment", "Public welfare"],
    },
    {
        "number": "05",
        "title": "Technology & Digital Society",
        "description": (
            "Cybersecurity, surveillance, AI governance, digital privacy and the "
            "social consequences of emerging technology."
        ),
        "keywords": ["Cybersecurity", "AI governance", "Privacy"],
    },
    {
        "number": "06",
        "title": "Leadership & Community",
        "description": (
            "Building communities, organising people, developing initiatives and "
            "creating the conditions for others to contribute."
        ),
        "keywords": ["Organising", "Community", "Mentoring"],
    },
]

# ---------------------------------------------------------------------------
# Experience - transcribed from the LinkedIn profile export
# `roles` may hold several tenures at the same organisation.
# Set "period": None where dates are unconfirmed (renders no date).
# ---------------------------------------------------------------------------

EXPERIENCE = [
    {
        "group": "Professional Experience",
        "org": "Exodia Technologies",
        "roles": [
            {
                "title": "Product Designer",
                "period": "April 2026 – Present",
                "location": "Kalady, Kerala, India",
            }
        ],
        "summary": "",
        "bullets": [],
    },
    {
        "group": "Professional Experience",
        "org": "YE STACK",
        "roles": [
            {
                "title": "Entrepreneur in Residence",
                "period": "May 2026 – July 2026",
                "location": "",
            }
        ],
        "summary": "",
        "bullets": [],
    },
    {
        "group": "Professional Experience",
        "org": "Cénit Labs",
        "roles": [
            {
                "title": "Founder (CEO)",
                "period": "December 2025 – March 2026",
                "location": "",
            }
        ],
        "summary": "",
        "bullets": [],
    },
    {
        "group": "Professional Experience",
        "org": "Datamate Info Solutions Limited",
        "roles": [
            {
                "title": "UX Designer",
                "period": "August 2025 – January 2026",
                "location": "Kerala, India",
            }
        ],
        "summary": (
            "UX design for enterprise products, working on design systems, "
            "research and redesign initiatives."
        ),
        "bullets": [],
    },
    {
        "group": "Professional Experience",
        "org": "Algoclans",
        "roles": [
            {
                "title": "Design Lead",
                "period": "August 2024 – June 2025",
                "location": "Kalady, Kerala, India",
            }
        ],
        "summary": "",
        "bullets": [],
    },
    {
        "group": "Leadership, Community & Research",
        "org": "IEEE EdSoc Kerala Chapter",
        "roles": [
            {
                "title": "Research Activities Coordinator",
                "period": "March 2025 – March 2026",
                "location": "Kerala, India",
            }
        ],
        "summary": "",
        "bullets": [],
    },
    {
        "group": "Leadership, Community & Research",
        "org": "Techiepedia",
        "roles": [
            {
                "title": "Community Lead",
                "period": "August 2024 – Present",
                "location": "Ernakulam, Kerala, India",
            },
            {
                "title": "Founder",
                "period": "June 2024 – December 2025",
                "location": "Kerala, India",
            },
        ],
        "summary": (
            "A community focused on technology education, cybersecurity awareness "
            "and humanitarian initiatives."
        ),
        "bullets": [],
    },
    {
        "group": "Leadership, Community & Research",
        "org": "IEEE Student Branch ASIET",
        "roles": [
            {
                "title": "Technical Coordinator",
                "period": "March 2025 – December 2025",
                "location": "Ernakulam, Kerala, India",
            },
            {
                "title": "Technical Coordinator",
                "period": "March 2024 – March 2025",
                "location": "Ernakulam, Kerala, India",
            },
        ],
        "summary": "",
        "bullets": [
            "Handled the technical aspects of student branch events and programmes.",
            "Guided team members in troubleshooting technical issues.",
        ],
    },
    {
        "group": "Leadership, Community & Research",
        "org": "Hack Club ASIET",
        "roles": [
            {
                "title": "Campus Lead",
                "period": "January 2025 – December 2025",
                "location": "Kalady, Kerala, India",
            },
            {
                "title": "Associate Designer",
                "period": "February 2024 – January 2025",
                "location": "Kalady, Kerala, India",
            },
        ],
        "summary": "",
        "bullets": [
            "Managed the club's graphics, posters and other content.",
            "Volunteered with the technical and content-writing teams on multiple "
            "occasions.",
        ],
    },
    {
        "group": "Leadership, Community & Research",
        "org": "Science Club ASIET",
        "roles": [
            {
                "title": "Advisory Council Member",
                "period": "November 2024 – March 2025",
                "location": "",
            },
            {
                "title": "Chairperson",
                "period": "April 2024 – January 2025",
                "location": "Kalady, Kerala, India",
            },
            {
                "title": "Creative Lead",
                "period": "February 2024 – April 2024",
                "location": "Ernakulam, Kerala, India",
            },
        ],
        "summary": "",
        "bullets": [
            "Led a team in planning and executing science-related events and "
            "activities (4+ events and activities).",
            "Oversaw the club's resources and their allocation to events and projects.",
            "Represented the Science Club at college events and meetings.",
            "Played a key role in increasing club membership and participation in "
            "science initiatives.",
            "Mentored the executive committee to act in full capacity.",
        ],
    },
    {
        "group": "Engineering & Technical Internships",
        "org": "ESAF Bank",
        "roles": [
            {
                "title": "DevOps Intern",
                "period": "June 2025 – July 2025",
                "location": "Thrissur, Kerala, India",
            }
        ],
        "summary": "",
        "bullets": [],
    },
    {
        "group": "Engineering & Technical Internships",
        "org": "Saudi Powertec Co. Ltd.",
        "roles": [
            {
                "title": "Intern",
                "period": "June 2024 – July 2024",
                "location": "Riyadh, Saudi Arabia",
            }
        ],
        "summary": (
            "Production, testing and site commissioning of low-voltage control panels."
        ),
        "bullets": [
            "Distribution panels, DDC & PLC panels and ATS panels.",
            "Air circuit breakers, busbar fabrication and control wiring.",
            "Testing equipment, estimation and breaker selection.",
            "Preparation of single-line diagrams (SLDs).",
        ],
    },
]

EXPERIENCE_GROUPS = [
    "Leadership, Community & Research",
    "Professional Experience",
    "Engineering & Technical Internships",
]

EDUCATION = {
    "institution": "Adi Shankara Institute of Engineering and Technology, Kalady",
    "degree": "Bachelor of Technology - Electrical and Electronics Engineering",
    "period": "September 2023 – January 2027",
    "location": "Kalady, Kerala, India",
}

# ---------------------------------------------------------------------------
# Writing
# ---------------------------------------------------------------------------
# Add real pieces here as they are published. Fields:
#   title, dek, category, date (display string), url, reading_time, image
# Leave the list empty rather than inventing entries.

ARTICLES: list = []

WRITING_CATEGORIES = [
    "International Affairs",
    "Geopolitics",
    "Indian Politics",
    "Kerala",
    "Economics",
    "Technology",
    "Science",
    "Public Policy",
    "Investigations",
    "Personal Perspectives",
]

# ---------------------------------------------------------------------------
# Initiatives & leadership
# ---------------------------------------------------------------------------

INITIATIVES = [
    {
        "name": "Ryndeer",
        "role": "Founder",
        "period": "",
        "url": "https://ryndeer.pages.dev",
        "description": (
            "An independent journalism and research initiative - reporting, "
            "documentation and long-form analysis on public affairs."
        ),
        "areas": ["Independent journalism", "Research", "Public affairs"],
    },
    {
        "name": "Techiepedia",
        "role": "Founder & Community Lead",
        "period": "June 2024 – Present",
        "url": "",
        "description": (
            "A technology free-for-all and community initiative centred on tech "
            "education, cybersecurity awareness and humanitarian work."
        ),
        "areas": ["Technology education", "Cybersecurity awareness", "Community"],
    },
    {
        "name": "Hack Club ASIET",
        "role": "Campus Lead",
        "period": "January 2025 – December 2025",
        "url": "",
        "description": (
            "Led the campus chapter - organising build events, managing club "
            "content and supporting members with technical and writing work."
        ),
        "areas": ["Campus chapter", "Events", "Mentoring"],
    },
    {
        "name": "IEEE Student Branch ASIET",
        "role": "Technical Coordinator",
        "period": "March 2024 – December 2025",
        "url": "",
        "description": (
            "Handled the technical delivery of student branch events and "
            "programmes and supported members with troubleshooting."
        ),
        "areas": ["Technical production", "Events"],
    },
    {
        "name": "IEEE EdSoc Kerala Chapter",
        "role": "Research Activities Coordinator",
        "period": "March 2025 – March 2026",
        "url": "",
        "description": (
            "Coordinated research activities for the chapter across the state."
        ),
        "areas": ["Research coordination", "Chapter programmes"],
    },
    {
        "name": "Science Club ASIET",
        "role": "Chairperson · Creative Lead · Advisory Council",
        "period": "February 2024 – March 2025",
        "url": "",
        "description": (
            "Led the club through four-plus events and activities, oversaw "
            "resources and representation, and later advised the executive "
            "committee on strategy."
        ),
        "areas": ["Leadership", "Event production", "Mentoring"],
    },
]

# ---------------------------------------------------------------------------
# Sessions, workshops & talks
# ---------------------------------------------------------------------------

SESSIONS = [
    {
        "title": "Digital Security Awareness",
        "topic": "Cybersecurity & Digital Society",
        "description": (
            "A session introducing digital security, safe online practices and "
            "awareness of common threats for students and community members."
        ),
        "image": "session-digital-security.jpg",
        "width": 1280,
        "height": 963,
        "webp_widths": [480, 768, 1280],
        "alt": "Brian Roy Mathew leading a digital security awareness session",
        "period": "",
    },
    {
        "title": "Social Awareness & Community",
        "topic": "Community & Leadership",
        "description": (
            "A session on social awareness, civic responsibility and the role of "
            "young people in their communities."
        ),
        "image": "session-social-awareness.jpg",
        "width": 916,
        "height": 1600,
        "webp_widths": [480, 768, 916],
        "alt": "Brian Roy Mathew at a social awareness session",
        "period": "",
    },
]

# ---------------------------------------------------------------------------
# Selected projects
# ---------------------------------------------------------------------------
# Only work that can be verified is listed. Status must stay honest:
# "Completed", "Open source", "Ongoing" or "Contribution".

PROJECTS = [
    {
        "title": "GetHumbled",
        "status": "Completed",
        "year": "",
        "category": "Technology & Public Policy",
        "overview": (
            "An AI-powered web app that roasts LinkedIn profiles, giving users a "
            "reality check on corporate buzzwords."
        ),
        "problem": "Résumé culture rewards jargon over substance.",
        "role": "Concept, design and build",
        "stack": "Python, LLM APIs, Web",
        "url": "https://github.com/brianroyee/gethumbled",
        "link_label": "View on GitHub",
    },
    {
        "title": "Wilx",
        "status": "Open source",
        "year": "",
        "category": "Technology & Digital Society",
        "overview": (
            "GNU-like command line tools for Windows, bringing Unix power to the "
            "Windows ecosystem."
        ),
        "problem": "Windows users lack familiar, composable shell tooling.",
        "role": "Author and maintainer",
        "stack": "CLI, Windows systems",
        "url": "https://github.com/brianroyee/Wilx",
        "link_label": "View on GitHub",
    },
    {
        "title": "Brahma'25 Telegram Bot",
        "status": "Completed",
        "year": "2025",
        "category": "Community & Events",
        "overview": (
            "A Telegram bot built for the Brahma'25 event to provide information "
            "and support to attendees."
        ),
        "problem": "Attendees needed fast, reliable answers during a live event.",
        "role": "Builder",
        "stack": "Python, Telegram API",
        "url": "https://github.com/brianroyee/brahma25helpline",
        "link_label": "View on GitHub",
    },
    {
        "title": "Enterprise Finance Management Software",
        "status": "Completed",
        "year": "2025",
        "category": "Professional work",
        "overview": (
            "Contributed during the work period at Datamate Info Solutions Ltd., "
            "covering research, solution architecture, prototyping and testing."
        ),
        "problem": "Finance teams need auditable, low-friction workflows.",
        "role": "UX research, architecture, prototyping, testing",
        "stack": "Design systems, enterprise SaaS",
        "url": "",
        "link_label": "",
        "tags": ["UX Research", "Solution Architecture", "Prototyping", "UX Testing"],
    },
    {
        "title": "Malayattor Cultural Library Webpage",
        "status": "Completed",
        "year": "",
        "category": "Professional work",
        "overview": (
            "Designed workflows and reworked critical features for a cultural "
            "library's public webpage."
        ),
        "problem": "A community archive needed to be legible to first-time visitors.",
        "role": "Workflow and interface design",
        "stack": "UI design, dashboard design, accessibility",
        "url": "",
        "link_label": "",
        "tags": ["UI Design", "Dashboard Design", "Accessibility"],
    },
]

# ---------------------------------------------------------------------------
# Footer / misc
# ---------------------------------------------------------------------------

FOOTER_NOTE = "Built and maintained by Brian Roy Mathew."
