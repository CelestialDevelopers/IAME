/* About Us "The CREST method".
   1. The boxes: pressing a letter widens its box sideways to show what it stands for (the CSS does the motion);
      pressing it again closes it, pressing another letter moves the opening there.
   2. The stage behind: a gold terrain flowing towards the viewer, after a villa studio's hero. Theirs is three.js;
      this is the same thing in plain WebGL: a 256 x 256 plane of 256 x 256 squares, laid flat, pushed up at the sides
      into a valley and roughened by three layers of Perlin noise that drift along it over time, drawn as faint
      see-through triangles (their camera, shader and blending, in IAME gold instead of rose gold). It renders at
      one pixel per CSS pixel like theirs, runs only while the section is on screen, and holds still for reduced
      motion. Without WebGL the stage stays plain. */
(function () {
  'use strict';

  /* ---------- 1. the boxes ---------- */
  var row = document.querySelector('[data-crest]');
  if (row) {
    var btns = Array.prototype.slice.call(row.querySelectorAll('.crest__btn'));
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var opening = b.getAttribute('aria-expanded') !== 'true';
        btns.forEach(function (o) {
          var on = opening && o === b;
          o.setAttribute('aria-expanded', String(on));
          o.parentNode.classList.toggle('is-open', on);
        });
        row.classList.toggle('is-open', opening);
      });
    });
  }

  /* ---------- 2. the terrain ---------- */
  var cv = document.querySelector('[data-crest-terrain]');
  if (!cv) return;
  var stage = cv.parentNode;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var GOLD = [0.604, 0.471, 0.22]; // #9A7838, the light end of the site's gold gradient
  var SPEED = 0.5, SIZE = 256, SEG = 256;

  var VERT = [
    'attribute vec3 position;',
    'uniform mat4 projectionMatrix;',
    'uniform mat4 modelViewMatrix;',
    'uniform float time;',
    'varying vec3 vPosition;',
    'mat4 rotateMatrixX(float radian) {',
    '  return mat4(1.0, 0.0, 0.0, 0.0, 0.0, cos(radian), -sin(radian), 0.0, 0.0, sin(radian), cos(radian), 0.0, 0.0, 0.0, 0.0, 1.0);',
    '}',
    'vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }',
    'vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }',
    'vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }',
    'vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }',
    'vec3 fade(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }',
    'float cnoise(vec3 P) {',
    '  vec3 Pi0 = floor(P); vec3 Pi1 = Pi0 + vec3(1.0);',
    '  Pi0 = mod289(Pi0); Pi1 = mod289(Pi1);',
    '  vec3 Pf0 = fract(P); vec3 Pf1 = Pf0 - vec3(1.0);',
    '  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x); vec4 iy = vec4(Pi0.yy, Pi1.yy);',
    '  vec4 iz0 = Pi0.zzzz; vec4 iz1 = Pi1.zzzz;',
    '  vec4 ixy = permute(permute(ix) + iy); vec4 ixy0 = permute(ixy + iz0); vec4 ixy1 = permute(ixy + iz1);',
    '  vec4 gx0 = ixy0 * (1.0 / 7.0); vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;',
    '  gx0 = fract(gx0); vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0); vec4 sz0 = step(gz0, vec4(0.0));',
    '  gx0 -= sz0 * (step(0.0, gx0) - 0.5); gy0 -= sz0 * (step(0.0, gy0) - 0.5);',
    '  vec4 gx1 = ixy1 * (1.0 / 7.0); vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;',
    '  gx1 = fract(gx1); vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1); vec4 sz1 = step(gz1, vec4(0.0));',
    '  gx1 -= sz1 * (step(0.0, gx1) - 0.5); gy1 -= sz1 * (step(0.0, gy1) - 0.5);',
    '  vec3 g000 = vec3(gx0.x, gy0.x, gz0.x); vec3 g100 = vec3(gx0.y, gy0.y, gz0.y); vec3 g010 = vec3(gx0.z, gy0.z, gz0.z); vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);',
    '  vec3 g001 = vec3(gx1.x, gy1.x, gz1.x); vec3 g101 = vec3(gx1.y, gy1.y, gz1.y); vec3 g011 = vec3(gx1.z, gy1.z, gz1.z); vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);',
    '  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));',
    '  g000 *= norm0.x; g010 *= norm0.y; g100 *= norm0.z; g110 *= norm0.w;',
    '  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));',
    '  g001 *= norm1.x; g011 *= norm1.y; g101 *= norm1.z; g111 *= norm1.w;',
    '  float n000 = dot(g000, Pf0); float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));',
    '  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z)); float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));',
    '  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z)); float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));',
    '  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz)); float n111 = dot(g111, Pf1);',
    '  vec3 fade_xyz = fade(Pf0); vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);',
    '  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y); float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);',
    '  return 2.2 * n_xyz;',
    '}',
    'void main(void) {',
    '  vec3 updatePosition = (rotateMatrixX(radians(90.0)) * vec4(position, 1.0)).xyz;',
    '  float sin1 = sin(radians(updatePosition.x / 128.0 * 90.0));',
    '  vec3 noisePosition = updatePosition + vec3(0.0, 0.0, time * -30.0);',
    '  float noise1 = cnoise(noisePosition * 0.08); float noise2 = cnoise(noisePosition * 0.06); float noise3 = cnoise(noisePosition * 0.4);',
    '  vec3 lastPosition = updatePosition + vec3(0.0, noise1 * sin1 * 8.0 + noise2 * sin1 * 8.0 + noise3 * (abs(sin1) * 2.0 + 0.5) + pow(sin1, 2.0) * 40.0, 0.0);',
    '  vPosition = lastPosition;',
    '  gl_Position = projectionMatrix * modelViewMatrix * vec4(lastPosition, 1.0);',
    '}'
  ].join('\n');

  var FRAG = [
    'precision highp float;',
    'uniform vec3 color;',
    'varying vec3 vPosition;',
    'void main(void) {',
    '  float opacity = (96.0 - length(vPosition)) / 256.0 * 0.6;',
    '  gl_FragColor = vec4(color, opacity);',
    '}'
  ].join('\n');

  var gl, prog, uProj, uView, uTime, count, raf = 0, last = 0, t = 0, onScreen = false, w = 0, h = 0;

  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  }

  function init() {
    var opts = { alpha: true, antialias: false, premultipliedAlpha: true, depth: true };
    gl = cv.getContext('webgl2', opts);
    if (!gl) {
      gl = cv.getContext('webgl', opts) || cv.getContext('experimental-webgl', opts);
      if (!gl || !gl.getExtension('OES_element_index_uint')) return false; // the plane needs 32-bit indices
    }
    var vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    prog = gl.createProgram();
    gl.attachShader(prog, vs); gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);

    // the plane, vertex for vertex and triangle for triangle as three.js builds PlaneGeometry(256, 256, 256, 256):
    // the draw order matters, since the triangles hide one another where they overlap
    var V = SEG + 1, step = SIZE / SEG, half = SIZE / 2, k = 0, ix, iy;
    var pos = new Float32Array(V * V * 3);
    for (iy = 0; iy < V; iy++) for (ix = 0; ix < V; ix++) { pos[k++] = ix * step - half; pos[k++] = -(iy * step - half); pos[k++] = 0; }
    var idx = new Uint32Array(SEG * SEG * 6);
    k = 0;
    for (iy = 0; iy < SEG; iy++) for (ix = 0; ix < SEG; ix++) {
      var a = ix + V * iy, b = ix + V * (iy + 1), c = ix + 1 + V * (iy + 1), d = ix + 1 + V * iy;
      idx[k++] = a; idx[k++] = b; idx[k++] = d; idx[k++] = b; idx[k++] = c; idx[k++] = d;
    }
    count = idx.length;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, pos, gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

    uProj = gl.getUniformLocation(prog, 'projectionMatrix');
    uView = gl.getUniformLocation(prog, 'modelViewMatrix');
    uTime = gl.getUniformLocation(prog, 'time');
    gl.uniform3fv(gl.getUniformLocation(prog, 'color'), GOLD);
    gl.uniformMatrix4fv(uView, false, lookAt([0, 16, 125], [0, 28, 0]));

    // three.js's state for a transparent, front-sided material
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true);
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW);
    gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    w = h = 0;
    return true;
  }

  function perspective(fovDeg, aspect, near, far) {
    var f = 1 / Math.tan(fovDeg * Math.PI / 360), nf = 1 / (near - far);
    return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]);
  }
  function lookAt(e, c) {
    var z = norm([e[0] - c[0], e[1] - c[1], e[2] - c[2]]), x = norm(cross([0, 1, 0], z)), y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)); return [a[0] / l, a[1] / l, a[2] / l]; }

  function fit() {
    var cw = cv.clientWidth, ch = cv.clientHeight;
    if (!cw || !ch || (cw === w && ch === h)) return;
    w = cw; h = ch;
    cv.width = w; cv.height = h;
    gl.viewport(0, 0, w, h);
    gl.uniformMatrix4fv(uProj, false, perspective(45, w / h, 1, 10000));
  }

  function draw() {
    fit();
    gl.uniform1f(uTime, t);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
  }

  function frame(now) {
    t += Math.min((now - last) / 1000, 0.1) * SPEED; // a long pause resumes where it was, not with a jump
    last = now;
    draw();
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (raf || still || !onScreen || !gl) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  if (!init()) { gl = null; return; }

  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); });
  cv.addEventListener('webglcontextrestored', function () { if (init()) { draw(); start(); } });

  var redraw = function () { if (gl && !raf) draw(); };
  if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(cv);
  else window.addEventListener('resize', redraw);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[entries.length - 1].isIntersecting;
      if (onScreen) start(); else stop();
    }, { rootMargin: '120px 0px' }).observe(stage);
  } else onScreen = true;

  draw();
  start();
})();
