import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from '../Icons'
import styles from './FerrofluidButton.module.css'

// Shader WebGL2 adapté directement de asset/UI/apparence bouton.md (Ferrofluid Button)
const VS = `#version 300 es
in vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}`

const FS = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uT;
uniform vec4 uBtn;
uniform float uRad;
uniform vec3 uCur;
uniform vec3 uTr[14];
uniform vec4 uPulse;
uniform float uDark;
out vec4 o;

const float TAU = 6.2831853;
float sq(float x) { return x * x; }
float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float H(vec2 p) {
  vec2 c = uBtn.xy;
  vec2 hb = uBtn.zw * 0.5;
  float d = sdBox(p - c, hb, uRad);
  float m = max(-d, 0.0);
  float h = 7.2 * (1.0 - exp(-m / 7.5));
  float ph = TAU * uT / 6.0;
  float inner = smoothstep(1.5, 16.0, m);
  h += 0.48 * sin(p.x * 0.05 + ph) * sin(p.y * 0.07 - ph * 2.0) * inner;

  // Bulge magnétique sous le curseur
  vec2 b = p - uCur.xy;
  h += uCur.z * 7.5 * exp(-dot(b, b) / (2.0 * 28.0 * 28.0)) * inner;

  // Ondes de sillage (wake)
  for (int i = 0; i < 14; i++) {
    vec3 w = uTr[i];
    if (w.z < 0.0) continue;
    float r = length(p - w.xy);
    float fr = r - 125.0 * w.z;
    h += 1.65 * exp(-w.z * 2.7) * exp(-fr * fr / (2.0 * 18.0 * 18.0)) * cos(fr * 0.22) * inner;
  }

  // Vagues au clic
  vec2 k = p - uPulse.xy;
  float rc = length(k);
  h += uPulse.w * 15.0 * exp(-rc * rc / (2.0 * 32.0 * 32.0)) * inner;
  float a = uPulse.z - 0.14;
  if (a > 0.0) {
    for (int j = 0; j < 3; j++) {
      float aj = a - float(j) * 0.14;
      if (aj < 0.0) break;
      float rr = 185.0 * aj;
      h += (4.4 - float(j) * 1.1) * exp(-aj * 1.5) * exp(-sq((rc - rr) / 28.0)) * cos((rc - rr) * 0.18) * inner;
    }
  }
  return h;
}

vec3 env(vec3 r) {
  float a = length(r.xy);
  float room = mix(0.015, 1.0, pow(smoothstep(0.32, 1.0, a), 1.5)) * (0.62 + 0.38 * clamp(-r.y / max(a, 1e-3), -1.0, 1.0));
  float sb = smoothstep(0.06, 0.0, sdBox(r.xy - vec2(-0.18, -0.38), vec2(0.32, 0.08), 0.05)) * 1.55;
  float st = smoothstep(0.04, 0.0, sdBox(r.xy - vec2(0.42, 0.08), vec2(0.018, 0.22), 0.01)) * 0.9;
  // Subtile réflexion chaude VIPNET orange + éclat bleu électrique sur les tranches
  float orangeRim = smoothstep(0.09, 0.0, sdBox(r.xy - vec2(0.08, 0.42), vec2(0.28, 0.04), 0.02)) * 0.65;
  float blueRim = smoothstep(0.11, 0.0, sdBox(r.xy - vec2(-0.18, -0.44), vec2(0.36, 0.05), 0.025)) * 0.75 * uDark;
  vec3 studio = vec3(room + sb + st) * vec3(1.0, 0.99, 0.97);
  studio += vec3(1.0, 0.43, 0.11) * orangeRim;
  studio += vec3(0.22, 0.56, 1.0) * blueRim;
  return studio;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 c = uBtn.xy;
  vec2 hb = uBtn.zw * 0.5;
  float d = sdBox(p - c, hb, uRad);

  // Ombre douce transparente
  float sd = sdBox(p - c - vec2(0.0, 10.0), hb - vec2(4.0), uRad - 4.0);
  float shadowA = (0.28 * exp(-max(sd, 0.0) / 14.0) + 0.12 * exp(-max(d, 0.0) / 4.0)) * (1.0 - 0.15 * uDark);

  vec4 outCol = vec4(0.02, 0.03, 0.06, shadowA);

  if (sdBox(p - c + vec2(0.0, 14.0), hb + vec2(0.0, 14.0), uRad) < 2.0) {
    float e = 1.1;
    float zh = 48.0;
    float zl = 0.0;
    bool hit = false;
    for (int i = 1; i <= 10; i++) {
      float z = 48.0 * (1.0 - float(i) / 10.0);
      vec2 qq = p + vec2(0.0, z * 0.55);
      if (H(qq) >= z) { zl = z; hit = true; break; }
      zh = z;
    }
    if (hit) {
      for (int j = 0; j < 3; j++) {
        float zm = 0.5 * (zh + zl);
        if (H(p + vec2(0.0, zm * 0.55)) >= zm) zl = zm; else zh = zm;
      }
    }
    vec2 q = p + vec2(0.0, zl * 0.55);
    float dq = sdBox(q - c, hb, uRad);
    float h0 = H(q);
    float hx = H(q + vec2(e, 0.0));
    float hy = H(q + vec2(0.0, e));
    vec3 n = normalize(vec3(-(hx - h0) / e, -(hy - h0) / e, 1.0));
    vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
    r.z = -r.z;
    float F = 0.06 + 0.94 * pow(1.0 - n.z, 3.8);
    vec3 baseInk = mix(vec3(0.015, 0.018, 0.026), vec3(0.04, 0.055, 0.09), uDark);
    vec3 f = baseInk + env(r) * mix(0.32, 1.0, F);
    f *= 0.82 + 0.2 * smoothstep(0.0, 6.5, h0);
    vec3 L = normalize(vec3(-0.38, -0.62, 0.72));
    f += vec3(1.0) * pow(max(dot(reflect(-L, n), vec3(0.0, 0.42, 0.9)), 0.0), 54.0) * 0.95;

    float mask = smoothstep(1.2, -1.2, dq);
    outCol = mix(outCol, vec4(f, 1.0), mask);
  }

  o = outCol;
}
`

function compile(gl, type, src) {
  const s = gl.createShader(type)
  gl.shaderSource(s, src)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s) || 'Shader error')
  }
  return s
}

export function FerrofluidButton({ children, to, onClick, isDark = false }) {
  const navigate = useNavigate()
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const [fallback, setFallback] = useState(false)

  const stateRef = useRef({
    curX: 150,
    curY: 63,
    targetX: 150,
    targetY: 63,
    hover: 0,
    targetHover: 0,
    trail: Array.from({ length: 14 }, () => ({ x: 0, y: 0, age: -1 })),
    trailHead: 0,
    lastDrop: 0,
    pulseX: 150,
    pulseY: 63,
    pulseAge: 99,
    spike: 0,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let gl
    try {
      gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: true })
    } catch {
      gl = null
    }
    if (!gl) {
      setFallback(true)
      return
    }

    let prog
    try {
      prog = gl.createProgram()
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS))
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS))
      gl.linkProgram(prog)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('Link failed')
    } catch {
      setFallback(true)
      return
    }

    gl.useProgram(prog)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aLoc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(aLoc)
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uDpr = gl.getUniformLocation(prog, 'uDpr')
    const uT = gl.getUniformLocation(prog, 'uT')
    const uBtn = gl.getUniformLocation(prog, 'uBtn')
    const uRad = gl.getUniformLocation(prog, 'uRad')
    const uCur = gl.getUniformLocation(prog, 'uCur')
    const uTr = gl.getUniformLocation(prog, 'uTr')
    const uPulse = gl.getUniformLocation(prog, 'uPulse')
    const uDark = gl.getUniformLocation(prog, 'uDark')

    // DPR plafonné à 1 pour garder le ray-marching ultra léger sur tous les écrans
    const dpr = 1
    const W = 300
    const H = 126
    canvas.width = W
    canvas.height = H
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const trArray = new Float32Array(14 * 3)
    let rafId = 0
    let last = performance.now()
    const start = last
    let activeUntil = performance.now() + 900

    const wake = (ms = 1400) => {
      activeUntil = Math.max(activeUntil, performance.now() + ms)
      if (!rafId && !reduced) {
        last = performance.now()
        rafId = requestAnimationFrame(draw)
      }
    }

    const onWakeHover = () => wake(1800)
    const onWakeClick = () => wake(2600)
    const wrapEl = wrapRef.current
    wrapEl?.addEventListener('pointerenter', onWakeHover)
    wrapEl?.addEventListener('pointermove', onWakeHover)
    wrapEl?.addEventListener('pointerdown', onWakeClick)

    const draw = (now) => {
      rafId = 0
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = (now - start) / 1000
      const s = stateRef.current

      s.curX += (s.targetX - s.curX) * Math.min(1, dt * 11)
      s.curY += (s.targetY - s.curY) * Math.min(1, dt * 11)
      s.hover += (s.targetHover - s.hover) * Math.min(1, dt * 8)

      s.pulseAge += dt
      s.spike = Math.max(0, s.spike - dt * 3.8)

      let hasWake = false
      for (let i = 0; i < 14; i++) {
        const w = s.trail[i]
        if (w.age >= 0) {
          w.age += dt
          if (w.age > 1.2) w.age = -1
          else hasWake = true
        }
        trArray[i * 3] = w.x
        trArray[i * 3 + 1] = w.y
        trArray[i * 3 + 2] = w.age
      }

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uDpr, dpr)
      gl.uniform1f(uT, reduced ? 0 : t)
      gl.uniform4f(uBtn, W / 2, H / 2, 248, 74)
      gl.uniform1f(uRad, 37)
      gl.uniform3f(uCur, s.curX, s.curY, s.hover)
      gl.uniform3fv(uTr, trArray)
      gl.uniform4f(uPulse, s.pulseX, s.pulseY, s.pulseAge, s.spike)
      gl.uniform1f(uDark, isDark ? 1 : 0)

      gl.drawArrays(gl.TRIANGLES, 0, 3)

      const busy =
        s.targetHover > 0.01 ||
        s.hover > 0.01 ||
        hasWake ||
        s.pulseAge < 1.8 ||
        now < activeUntil
      if (!reduced && busy) {
        rafId = requestAnimationFrame(draw)
      }
    }

    draw(performance.now())
    return () => {
      cancelAnimationFrame(rafId)
      wrapEl?.removeEventListener('pointerenter', onWakeHover)
      wrapEl?.removeEventListener('pointermove', onWakeHover)
      wrapEl?.removeEventListener('pointerdown', onWakeClick)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [isDark])

  const getLocal = (e) => {
    const r = wrapRef.current.getBoundingClientRect()
    return {
      x: e.clientX - r.left + 26,
      y: e.clientY - r.top + 26,
    }
  }

  const onMove = (e) => {
    const s = stateRef.current
    const pt = getLocal(e)
    s.targetX = pt.x
    s.targetY = pt.y
    s.targetHover = 1
    const now = performance.now()
    if (now - s.lastDrop > 48) {
      s.trail[s.trailHead] = { x: pt.x, y: pt.y, age: 0 }
      s.trailHead = (s.trailHead + 1) % 14
      s.lastDrop = now
    }
  }

  const onLeave = () => {
    stateRef.current.targetHover = 0
  }

  const handleClick = (e) => {
    const s = stateRef.current
    const pt = getLocal(e)
    s.pulseX = pt.x
    s.pulseY = pt.y
    s.pulseAge = 0
    s.spike = 1
    if (onClick) onClick(e)
    if (to) {
      setTimeout(() => navigate(to), 160)
    }
  }

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      onPointerMove={onMove}
      onPointerEnter={onMove}
      onPointerLeave={onLeave}
    >
      {!fallback && <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />}
      <button
        type="button"
        className={`${styles.btn} ${fallback ? styles.btnFallback : ''}`}
        onClick={handleClick}
      >
        <span className={styles.label}>{children}</span>
        <span className={styles.arrow}>
          <ArrowRight size={15} />
        </span>
      </button>
    </div>
  )
}
