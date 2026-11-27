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
 * Chessboard field: dependency-free WebGL, one instance per canvas.
 *
 * Markup:  <canvas class="grid-canvas" data-grid aria-hidden="true"></canvas>
 * Options via data attributes (all optional):
 *   data-tone="dark|light"   square ink (dark = black on light section)
 *   data-cell="96"           square size in CSS px
 *   data-speed="1"           drift multiplier
 *   data-alpha="0.05"        peak contrast of the squares
 *
 * Decorative only: no interaction, no layout work, static frame when the
 * user prefers reduced motion, halted when off-screen or hidden.
 * ------------------------------------------------------------------ */
function initGridBackground() {
    const canvases = document.querySelectorAll('canvas[data-grid]');
    if (canvases.length === 0) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const instances = [];

    const vertexSrc = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `;

    // Two faint checker tones plus hairline seams. Motion is threefold:
    // a slow diagonal drift, a soft light sweep crossing the board, and a
    // per-square "breathing" wave so individual cells gently brighten in
    // sequence - like a position being played out. Contrast stays under
    // ~6% so the type keeps its editorial authority.
    const fragmentSrc = `
        precision mediump float;
        uniform vec2 u_res;
        uniform float u_time;
        uniform float u_cell;
        uniform float u_speed;
        uniform float u_alpha;
        uniform float u_tone;

        float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        void main() {
            vec2 px = gl_FragCoord.xy;
            float cell = u_cell;

            // Slow diagonal drift (one cell every ~18s at speed 1).
            vec2 drift = vec2(u_time * 5.4, u_time * 3.6) * u_speed;
            vec2 pos = (px + drift) / cell;
            vec2 id = floor(pos);
            float checker = mod(id.x + id.y, 2.0);

            // Per-square breathing: each cell pulses on its own phase, so
            // the board ripples rather than blinking as one.
            float phase = hash(id) * 6.2831;
            float breathe = 0.5 + 0.5 * sin(u_time * 0.55 * u_speed + phase);
            float ripple = 0.5 + 0.5 * sin((id.x + id.y) * 0.6 - u_time * 0.7 * u_speed);

            float strength = checker * mix(0.45, 1.0, breathe * ripple);

            // Base tone: alternate squares, then a broad light sweep.
            vec3 light = vec3(1.0, 1.0, 1.0);
            vec3 dark = vec3(0.039, 0.039, 0.039);
            vec3 ink = mix(light, dark, u_tone);

            float a = u_alpha * (0.35 + 0.65 * strength);

            vec2 uv = px / u_res;
            float sweep = sin((uv.x + uv.y) * 3.1415 - u_time * 0.35 * u_speed);
            a *= 0.75 + 0.25 * sweep;

            // Hairline seams between squares.
            vec2 inCell = fract(pos);
            float seam = 1.0 - smoothstep(0.0, 1.4, min(inCell.x, inCell.y) * cell);
            a = mix(a, a * 0.25, seam);

            // Fade toward the edges so it never competes with content.
            float edge = smoothstep(0.0, 0.4, uv.x) * smoothstep(1.0, 0.6, uv.x)
                       * smoothstep(0.0, 0.35, uv.y) * smoothstep(1.0, 0.68, uv.y);
            a *= 0.3 + 0.7 * edge;

            gl_FragColor = vec4(ink, clamp(a, 0.0, 1.0));
        }
    `;

    function compile(gl, type, src) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function create(canvas) {
        const gl = canvas.getContext('webgl', {
            alpha: true,
            premultipliedAlpha: false,
            antialias: false,
            powerPreference: 'low-power',
        });
        if (!gl) return null;

        const vs = compile(gl, gl.VERTEX_SHADER, vertexSrc);
        const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentSrc);
        if (!vs || !fs) return null;

        const program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const pos = gl.getAttribLocation(program, 'a_pos');
        gl.enableVertexAttribArray(pos);
        gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

        return {
            canvas,
            gl,
            uRes: gl.getUniformLocation(program, 'u_res'),
            uTime: gl.getUniformLocation(program, 'u_time'),
            uCell: gl.getUniformLocation(program, 'u_cell'),
            uSpeed: gl.getUniformLocation(program, 'u_speed'),
            uAlpha: gl.getUniformLocation(program, 'u_alpha'),
            uTone: gl.getUniformLocation(program, 'u_tone'),
            cell: parseFloat(canvas.dataset.cell) || 96,
            speed: parseFloat(canvas.dataset.speed) || 1,
            alpha: parseFloat(canvas.dataset.alpha) || 0.055,
            tone: canvas.dataset.tone === 'light' ? 0 : 1,
            visible: true,
        };
    }

    function resize(inst) {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.round(inst.canvas.clientWidth * dpr);
        const height = Math.round(inst.canvas.clientHeight * dpr);
        if (width === inst.canvas.width && height === inst.canvas.height) return;
        inst.canvas.width = width;
        inst.canvas.height = height;
        inst.gl.viewport(0, 0, width, height);
    }

    function draw(inst, seconds) {
        resize(inst);
        const gl = inst.gl;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(inst.uRes, inst.canvas.width, inst.canvas.height);
        gl.uniform1f(inst.uTime, seconds);
        gl.uniform1f(inst.uCell, inst.cell * Math.min(window.devicePixelRatio || 1, 1.5));
        gl.uniform1f(inst.uSpeed, inst.speed);
        gl.uniform1f(inst.uAlpha, inst.alpha);
        gl.uniform1f(inst.uTone, inst.tone);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    canvases.forEach((canvas) => {
        const inst = create(canvas);
        if (!inst) return;
        instances.push(inst);
        canvas.classList.add('is-ready');
    });
    if (instances.length === 0) return;

    let frame = 0;
    let running = false;
    let base = performance.now();
    let elapsed = 0;

    function loop(now) {
        const seconds = elapsed + (now - base) / 1000;
        instances.forEach((inst) => {
            if (inst.visible) draw(inst, seconds);
        });
        frame = requestAnimationFrame(loop);
    }

    function sync() {
        const animate = !reduceMotion.matches && !document.hidden &&
            instances.some((inst) => inst.visible);

        if (animate && !running) {
            running = true;
            base = performance.now();
            frame = requestAnimationFrame(loop);
        } else if (!animate && running) {
            running = false;
            elapsed += (performance.now() - base) / 1000;
            cancelAnimationFrame(frame);
            instances.forEach((inst) => draw(inst, 0));
        }
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const inst = instances.find((i) => i.canvas === entry.target);
                    if (inst) inst.visible = entry.isIntersecting;
                });
                sync();
            },
            { rootMargin: '80px' }
        );
        instances.forEach((inst) => observer.observe(inst.canvas));
    }

    document.addEventListener('visibilitychange', sync);
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', sync);
    window.addEventListener('resize', () => {
        instances.forEach((inst) => draw(inst, 0));
    }, { passive: true });

    instances.forEach((inst) => draw(inst, 0));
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
