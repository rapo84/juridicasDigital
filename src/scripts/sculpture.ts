// Balanza de partículas plateadas en WebGL puro (sin librerías).
// Se carga con import() dinámico desde HeroSculpture.astro, solo si el dispositivo puede.

export interface Sculpture {
  destroy(): void;
}

type Vec3 = [number, number, number];

/** Genera puntos 3D que dibujan una balanza (poste, base, brazo, cadenas y platos). */
function buildScale(count: number): Float32Array {
  const pts: number[] = [];
  const r = Math.random;
  const push = (x: number, y: number, z: number) => pts.push(x, y, z, r());
  const line = (a: Vec3, b: Vec3, n: number, jitter = 0.012) => {
    for (let i = 0; i < n; i++) {
      const t = r();
      push(
        a[0] + (b[0] - a[0]) * t + (r() - 0.5) * jitter,
        a[1] + (b[1] - a[1]) * t + (r() - 0.5) * jitter,
        a[2] + (b[2] - a[2]) * t + (r() - 0.5) * jitter,
      );
    }
  };
  const share = (p: number) => Math.round(count * p);

  line([0, -0.82, 0], [0, 0.78, 0], share(0.1), 0.03); // poste
  line([-0.8, 0.62, 0], [0.8, 0.62, 0], share(0.09), 0.03); // brazo

  // Finísimo remate superior
  for (let i = 0, n = share(0.03); i < n; i++) {
    const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u) * 0.07;
    push(s * Math.cos(th), 0.86 + u * 0.07, s * Math.sin(th));
  }

  // Base: discos concéntricos
  for (let i = 0, n = share(0.12); i < n; i++) {
    const rad = 0.12 + Math.sqrt(r()) * 0.3, th = r() * Math.PI * 2;
    push(rad * Math.cos(th), -0.84 - rad * 0.08, rad * Math.sin(th));
  }

  // Platos (hemisferio inferior) y cadenas
  for (const sx of [-1, 1]) {
    const cx = sx * 0.8, cy = -0.18, R = 0.38;
    for (let i = 0, n = share(0.2); i < n; i++) {
      const th = r() * Math.PI * 2, ph = Math.acos(r()); // hemisferio inferior
      push(cx + R * Math.sin(ph) * Math.cos(th), cy - R * Math.cos(ph) * 0.55, R * Math.sin(ph) * Math.sin(th));
    }
    for (const a of [0, 2.094, 4.189]) {
      line([cx, 0.62, 0], [cx + R * Math.cos(a), cy, R * Math.sin(a)], share(0.04), 0.008);
    }
  }
  return new Float32Array(pts);
}

const VERT = `
attribute vec4 aPos; // xyz + semilla
uniform float uTime, uYaw, uAspect, uDpr, uSize;
varying float vShade;
varying float vSeed;
varying float vTw;
void main() {
  vec3 p = aPos.xyz;
  float seed = aPos.w;
  // "respiración": leve desplazamiento por punto
  p += 0.012 * vec3(sin(uTime * 0.8 + seed * 40.0), cos(uTime * 0.7 + seed * 31.0), sin(uTime * 0.6 + seed * 17.0));
  float c = cos(uYaw), s = sin(uYaw);
  p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  float depth = 3.2 - p.z;
  vec2 xy = p.xy * 3.2 / depth;
  gl_Position = vec4(xy.x / uAspect * 0.74, xy.y * 0.74 - 0.02, 0.0, 1.0);
  gl_PointSize = uSize * uDpr * (3.2 / depth) * (0.7 + seed * 0.7);
  vShade = clamp(0.5 + p.z * 0.6 + p.y * 0.18, 0.15, 1.0);
  vSeed = seed;
  vTw = 0.75 + 0.25 * sin(uTime * 1.2 + seed * 60.0);
}`;

const FRAG = `
precision mediump float;
varying float vShade;
varying float vSeed;
varying float vTw;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.05, length(d));
  float tw = vTw;
  // degradado metálico: #7A7F85 -> #C9CCD1 -> #FFFFFF
  vec3 col = mix(vec3(0.48, 0.5, 0.52), vec3(0.79, 0.8, 0.82), vShade);
  col = mix(col, vec3(1.0), smoothstep(0.8, 1.0, vShade) * 0.8);
  gl_FragColor = vec4(col * tw, a * (0.35 + 0.5 * vShade));
}`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type)!;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.warn('[sculpture] shader:', gl.getShaderInfoLog(sh));
  return sh;
}

export function createSculpture(
  canvas: HTMLCanvasElement,
  opts: { particles: number; maxDpr: number; onFirstFrame?: () => void },
): Sculpture | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('[sculpture] link:', gl.getProgramInfoLog(prog));
    return null;
  }
  gl.useProgram(prog);

  const data = buildScale(opts.particles);
  const count = data.length / 4;
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const uTime = u('uTime'), uYaw = u('uYaw'), uAspect = u('uAspect'), uDpr = u('uDpr'), uSize = u('uSize');

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE); // aditivo: brillo metálico
  gl.clearColor(0, 0, 0, 0);

  let dpr = 1, w = 1, h = 1;
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, opts.maxDpr);
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(r.width * dpr));
    h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  let pointerX = 0, smoothX = 0;
  const onMove = (e: PointerEvent) => { pointerX = (e.clientX / window.innerWidth) * 2 - 1; };
  window.addEventListener('pointermove', onMove, { passive: true });

  let raf = 0, visible = true, first = true, last = performance.now(), t = 0;
  const frame = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    t += Math.min((now - last) / 1000, 0.05);
    last = now;
    smoothX += (pointerX - smoothX) * 0.04;
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uYaw, Math.sin(t * 0.22) * 0.65 + smoothX * 0.3); // balanceo lento
    gl.uniform1f(uAspect, w / h);
    gl.uniform1f(uDpr, dpr);
    gl.uniform1f(uSize, 2.6);
    gl.drawArrays(gl.POINTS, 0, count);
    if (first) { first = false; opts.onFirstFrame?.(); }
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  // Pausa fuera de pantalla y con la pestaña oculta
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); });
  io.observe(canvas);
  const onVis = () => { if (!document.hidden) start(); };
  document.addEventListener('visibilitychange', onVis);
  start();

  return {
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVis);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
