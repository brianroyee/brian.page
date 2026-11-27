/**
 * @file Main JavaScript for Brian Roy Mathew's personal platform.
 * @description Deliberately small: navigation, scroll state, progressive
 *              reveal, and two data integrations (writing archive, visit
 *              logging). No dependencies, no animation framework.
 */

document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initHeaderState();
    initActiveSection();
    initReveal();
    initGridBackground();
    initArchive();
    initCreativeList();
    trackPageVisit();
    setYear();
});

/* ------------------------------------------------------------------ *
 * Navigation
 * ------------------------------------------------------------------ */
function initNavigation() {
    const toggle = document.getElementById('navToggle');
    const nav = document.getElementById('primaryNav');
    if (!toggle || !nav) return;

    const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', String(open));
        nav.classList.toggle('is-open', open);
        document.body.classList.toggle('nav-open', open);
        const label = toggle.querySelector('.nav-toggle__label');
        if (label) label.textContent = open ? 'Close' : 'Menu';
    };

    toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setOpen(false);
    });

    // Close the overlay if the viewport grows past the mobile breakpoint.
    const desktop = window.matchMedia('(min-width: 1081px)');
    const onChange = (event) => { if (event.matches) setOpen(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onChange);
}

/* ------------------------------------------------------------------ *
 * Header hairline once the page is scrolled
 * ------------------------------------------------------------------ */
function initHeaderState() {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    const update = () => header.classList.toggle('is-stuck', window.scrollY > 12);
    update();
    window.addEventListener('scroll', update, { passive: true });
}

/* ------------------------------------------------------------------ *
 * Highlight the section currently being read
 * ------------------------------------------------------------------ */
function initActiveSection() {
    const nav = document.getElementById('primaryNav');
    if (!nav || !('IntersectionObserver' in window)) return;

    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = links
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);
    if (sections.length === 0) return;

    const byId = new Map(links.map((link) => [link.getAttribute('href'), link]));
    let current = null;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const id = `#${entry.target.id}`;
                if (id === current) return;
                current = id;
                links.forEach((link) => link.classList.remove('is-active'));
                const active = byId.get(id);
                if (active) active.classList.add('is-active');
            });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
}

/* ------------------------------------------------------------------ *
 * Progressive reveal (skipped when the user prefers reduced motion)
 * ------------------------------------------------------------------ */
function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (items.length === 0) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
        items.forEach((item) => item.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    items.forEach((item) => observer.observe(item));
}

/* ------------------------------------------------------------------ *
 * Hero background: faint drifting chessboard, dependency-free WebGL.
 * Decorative only: no interaction, no layout work, static frame when
 * the user prefers reduced motion, halted when off-screen or hidden.
 * ------------------------------------------------------------------ */
function initGridBackground() {
    const canvas = document.querySelector('.hero__grid-canvas');
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        powerPreference: 'low-power',
    });
    if (!gl) return;

    const vertexSrc = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;

    // Checkerboard with two faint tones, hairline seams, a slow diagonal
    // drift and a soft light sweep. All contrast stays under ~4% so the
    // type keeps its editorial authority.
    const fragmentSrc = `
        precision mediump float;
        uniform vec2 u_res;
        uniform float u_time;

        void main() {
            vec2 px = gl_FragCoord.xy;

            // Cell size scales gently with the viewport.
            float cell = max(72.0, min(u_res.x, u_res.y) * 0.11);

            // Very slow diagonal drift (one cell every ~48s).
            vec2 drift = vec2(u_time * 2.1, u_time * 1.4);
            vec2 cellId = floor((px + drift) / cell);
            float checker = mod(cellId.x + cellId.y, 2.0);

            vec3 paper = vec3(0.961, 0.961, 0.953);  // #F5F5F3
            vec3 toneA = vec3(0.945, 0.945, 0.937);
            vec3 toneB = vec3(0.976, 0.976, 0.969);
            vec3 color = mix(toneA, toneB, checker);

            // Hairline seams between squares.
            vec2 inCell = fract((px + drift) / cell);
            float seam = 1.0 - smoothstep(0.0, 1.5, min(inCell.x, inCell.y) * cell);
            color = mix(color, paper, seam * 0.5);

            // Soft diagonal light sweep, one pass every ~14s.
            float sweep = sin((px.x + px.y) * 0.0016 - u_time * 0.45);
            color += sweep * 0.006;

            // Fade the board out toward the edges so it never competes
            // with the headline or the portrait.
            vec2 uv = gl_FragCoord.xy / u_res;
            float edge = smoothstep(0.0, 0.42, uv.x) * smoothstep(1.0, 0.62, uv.x)
                       * smoothstep(0.0, 0.38, uv.y) * smoothstep(1.0, 0.7, uv.y);
            color = mix(paper, color, 0.35 + 0.65 * edge);

            gl_FragColor = vec4(color, 1.0);
        }
    `;

    function compile(type, src) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    const vs = compile(gl.VERTEX_SHADER, vertexSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentSrc);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
    );
    const pos = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let running = false;
    let start = 0;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.round(canvas.clientWidth * dpr);
        const height = Math.round(canvas.clientHeight * dpr);
        if (width === canvas.width && height === canvas.height) return;
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
    }

    function draw(time) {
        resize();
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uTime, (time - start) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    function loop(time) {
        draw(time);
        frame = requestAnimationFrame(loop);
    }

    function play() {
        if (running || reduceMotion.matches) return;
        running = true;
        start = performance.now() - (performance.now() - start);
        frame = requestAnimationFrame(loop);
    }

    function pause() {
        running = false;
        cancelAnimationFrame(frame);
    }

    function sync() {
        if (reduceMotion.matches || document.hidden || !visible) {
            pause();
            draw(performance.now()); // keep a single static frame
        } else {
            play();
        }
    }

    let visible = true;
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(
            (entries) => {
                visible = entries[0].isIntersecting;
                sync();
            },
            { threshold: 0 }
        ).observe(canvas);
    }

    document.addEventListener('visibilitychange', sync);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', sync);
    window.addEventListener('resize', () => draw(performance.now()), { passive: true });

    draw(performance.now());
    canvas.classList.add('is-ready');
    sync();
}

/* ------------------------------------------------------------------ *
 * Writing archive (populated from /api/creatives when records exist)
 * ------------------------------------------------------------------ */
function initArchive() {
    const list = document.getElementById('archiveList');
    const block = document.getElementById('archiveBlock');
    if (!list || !block) return;

    fetch('/api/creatives')
        .then((response) => (response.ok ? response.json() : []))
        .then((works) => {
            if (!Array.isArray(works) || works.length === 0) return;

            works.forEach((work) => {
                const item = document.createElement('li');
                const anchor = document.createElement('a');
                anchor.href = work.url;
                anchor.target = '_blank';
                anchor.rel = 'noopener noreferrer';
                anchor.textContent = work.title || 'Untitled';
                item.appendChild(anchor);
                list.appendChild(item);
            });

            block.hidden = false;
        })
        .catch(() => {
            /* Archive is optional - fail silently. */
        });
}

/* ------------------------------------------------------------------ *
 * Standalone archive page (/creatives)
 * ------------------------------------------------------------------ */
function initCreativeList() {
    const list = document.getElementById('creative-list');
    if (!list || document.getElementById('archiveBlock')) return;

    fetch('/api/creatives')
        .then((response) => (response.ok ? response.json() : []))
        .then((works) => {
            list.innerHTML = '';

            if (!Array.isArray(works) || works.length === 0) {
                list.innerHTML =
                    '<li><p class="empty-list-message">Nothing archived yet. ' +
                    'New work is published on Ryndeer.</p></li>';
                return;
            }

            works.forEach((work) => {
                const item = document.createElement('li');
                const anchor = document.createElement('a');
                anchor.href = work.url;
                anchor.target = '_blank';
                anchor.rel = 'noopener noreferrer';
                anchor.innerHTML =
                    `<span>${escapeHtml(work.title || 'Untitled')}</span>` +
                    '<span class="meta">Read ↗</span>';
                item.appendChild(anchor);
                list.appendChild(item);
            });
        })
        .catch(() => {
            list.innerHTML =
                '<li><p class="empty-list-message">The archive could not be loaded right now.</p></li>';
        });
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    }[char]));
}

/* ------------------------------------------------------------------ *
 * Visit logging - best effort, never noisy
 * ------------------------------------------------------------------ */
function trackPageVisit() {
    try {
        fetch('/api/track-visit', { method: 'POST' }).catch(() => {});
    } catch (error) {
        /* Ignore: analytics must never affect the page. */
    }
}

function setYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = String(new Date().getFullYear());
}
