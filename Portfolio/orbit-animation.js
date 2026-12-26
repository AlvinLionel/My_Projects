// A rotating wireframe version of the hero's static orbit illustration.
(() => {
    const art = document.querySelector(".hero-art");
    if (!art || !window.requestAnimationFrame || !window.matchMedia) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = document.createElement("canvas");
    canvas.className = "orbit-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const context = canvas.getContext("2d");
    if (!context) return;

    // Sample the surface once, then project the same points as it turns.
    const lengthSteps = 160;
    const ringSteps = 26;
    const count = lengthSteps * ringSteps;
    const points = new Float32Array(count * 3);
    const screen = new Float32Array(count * 2);
    const a = 0.52, b = -0.48, c = -0.27;
    const ca = Math.cos(a), sa = Math.sin(a);
    const cb = Math.cos(b), sb = Math.sin(b);
    const cc = Math.cos(c), sc = Math.sin(c);

    for (let i = 0; i < lengthSteps; i++) {
        const t = i * Math.PI * 2 / lengthSteps;
        const r = 1.48 + 0.53 * Math.cos(3 * t);
        const ct = Math.cos(2 * t), st = Math.sin(2 * t);
        for (let j = 0; j < ringSteps; j++) {
            const v = j * Math.PI * 2 / ringSteps;
            const radius = r + 0.26 * Math.cos(v);
            const x = radius * ct;
            const y = radius * st;
            const z = 0.53 * Math.sin(3 * t) + 0.26 * Math.sin(v);
            const y1 = y * ca - z * sa;
            const z1 = y * sa + z * ca;
            const x2 = x * cb + z1 * sb;
            const z2 = -x * sb + z1 * cb;
            const k = (i * ringSteps + j) * 3;
            points[k] = x2 * cc - y1 * sc;
            points[k + 1] = x2 * sc + y1 * cc;
            points[k + 2] = z2;
        }
    }

    let width = 0, height = 0, ratio = 1;
    let frame = 0, lastTime = 0, angle = 0, inView = true;

    function resize() {
        const bounds = art.getBoundingClientRect();
        width = bounds.width;
        height = bounds.height;
        ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        if (width && height && !motion.matches) draw();
    }

    function draw() {
        if (!width || !height) return;
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, width, height);
        const scale = Math.min((width - 24) / 540, (height - 24) / 470);
        if (scale <= 0) return;
        context.translate(width / 2, height / 2);
        context.scale(scale, scale);
        const cos = Math.cos(angle), sin = Math.sin(angle);
        for (let i = 0; i < count; i++) {
            const x = points[i * 3], y = points[i * 3 + 1], z = points[i * 3 + 2];
            const rx = x * cos + z * sin;
            const rz = -x * sin + z * cos;
            const perspective = 1 / (1 - rz / 12);
            screen[i * 2] = rx * 105 * perspective;
            screen[i * 2 + 1] = y * 94 * perspective;
        }
        const gradient = context.createLinearGradient(-220, -190, 220, 190);
        gradient.addColorStop(0, "#e2ceff");
        gradient.addColorStop(0.45, "#a88bff");
        gradient.addColorStop(1, "#6843db");
        context.strokeStyle = gradient;
        context.lineWidth = 1;
        context.globalAlpha = 0.78;
        context.beginPath();
        function vertex(index, first) {
            const x = screen[index * 2], y = screen[index * 2 + 1];
            if (first) context.moveTo(x, y);
            else context.lineTo(x, y);
        }
        for (let j = 0; j < ringSteps; j++) {
            for (let i = 0; i <= lengthSteps; i++) {
                vertex((i % lengthSteps) * ringSteps + j, i === 0);
            }
        }
        for (let i = 0; i < lengthSteps; i++) {
            for (let j = 0; j <= ringSteps; j++) {
                vertex(i * ringSteps + j % ringSteps, j === 0);
            }
        }
        context.stroke();
        context.globalAlpha = 1;
        art.classList.add("orbit-animated");
    }

    function tick(time) {
        frame = 0;
        if (motion.matches || document.hidden || !inView) {
            lastTime = 0;
            return;
        }
        if (!lastTime) lastTime = time;
        // Limit rendering to about 30 fps and avoid jumps after a pause.
        if (time - lastTime >= 33) {
            angle = (angle + Math.min(time - lastTime, 100) * Math.PI / 16000) % (Math.PI * 2);
            lastTime = time;
            draw();
        }
        frame = window.requestAnimationFrame(tick);
    }

    function updatePlayback() {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        lastTime = 0;
        if (motion.matches) {
            art.classList.remove("orbit-animated");
            return;
        }
        if (!document.hidden && inView) frame = window.requestAnimationFrame(tick);
    }

    art.append(canvas);
    resize();
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(art);
    else window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) {
        new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            updatePlayback();
        }).observe(art);
    }
    document.addEventListener("visibilitychange", updatePlayback);
    if (motion.addEventListener) motion.addEventListener("change", updatePlayback);
    else if (motion.addListener) motion.addListener(updatePlayback);
    updatePlayback();
})();
