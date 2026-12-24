/* Hero only: points that form the portrait and the name, over a slow landscape. The real photo and heading take over once formed. Plain WebGL, no libraries. */
(function () {
  var cv = document.getElementById('field'), gl = cv.getContext('webgl', { antialias: true, alpha: true }); if (!gl) return;
  var N = 9000, still = matchMedia('(prefers-reduced-motion: reduce)').matches, seed = 7;
  var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  /* each generator returns [x, y, z, h]; h < 0 is a neutral point, otherwise its position along the lit path */
  var G = [
    function () { var a = [], i, j; for (i = 0; i < 120; i++) for (j = 0; j < 75; j++) { var lit = (Math.floor(i / 5) * 7 + Math.floor(j / 5) * 11) % 13 === 0; a.push([(i - 59.5) * .062, -.45 + .16 * Math.sin(i * .09) * Math.cos(j * .11), (j - 37) * .062, lit ? (Math.floor(i / 5) + Math.floor(j / 5) * 3) % 4 * 2 + i / 121 : -1]); } return a; }
  ];
  var fill = function (p, b) { var d = new Float32Array(N * 4), i; for (i = p.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = p[i]; p[i] = p[j]; p[j] = t; } for (i = 0; i < N; i++) d.set(p[i % p.length], i * 4); b = b || gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  var buf = G.map(function (g) { return fill(g()); });
  var rb = gl.createBuffer(), rd = new Float32Array(N); for (var i = 0; i < N; i++) rd[i] = rnd(); gl.bindBuffer(gl.ARRAY_BUFFER, rb); gl.bufferData(gl.ARRAY_BUFFER, rd, gl.STATIC_DRAW);
  var sh = function (t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  var P = gl.createProgram();
  gl.attachShader(P, sh(gl.VERTEX_SHADER, [
    'attribute vec4 a,b;attribute float r;attribute vec3 rgb;uniform vec3 txt;uniform float ph,pit,dark,yaw;uniform float m,t,T,asp,px,s,flat_,hero,amp;uniform vec2 rot,off,mouse;uniform vec4 box,pbox;uniform vec3 C[4],ink;varying vec4 c;',
    'vec3 area(float i){return i<.5?C[0]:i<1.5?C[1]:i<2.5?C[2]:C[3];}',
    'vec4 look(float w){if(w>=0.){float k=floor(w/2.),h=w-2.*k,d=abs(fract(h-t+.5)-.5);return vec4(area(k),.5+.5*smoothstep(.22,0.,d));}return vec4(w<-1.5?mix(ink,area(-w-2.),.42):ink,0.);}',
    'vec3 lift(vec3 c){float l=dot(c,vec3(.3,.59,.11));return c+dark*pow(1.-l,3.)*.2*vec3(.85,.93,1.15);}',
    'void photo(){float k=smoothstep(r*.45,r*.45+.55,m),g=smoothstep(0.,1.,T*.62-r*.5-.05),F=asp*6./2.5;vec3 P=vec3((a.x-.5)*box.z*F,(.5-a.y)*box.w*2.4,0.);',
    'float dz=a.z*.5*(1.-g);',
    'float yc=cos(yaw),ys=sin(yaw);P=vec3(P.x*yc+dz*ys,P.y,P.x*ys-dz*yc);P+=vec3((box.x+box.z*.5)*F,(box.y-box.w*.5)*2.4,0.);',
    'P+=(1.-g)*vec3(sin(r*70.)*3.4-1.2,cos(r*133.)*2.6,sin(r*51.)*3.);vec3 q=flat_>.5?vec3(0.):b.xyz;float x=cos(rot.x),d=sin(rot.x);q.xz=mat2(x,-d,d,x)*q.xz;x=cos(rot.y);d=sin(rot.y);q.yz=mat2(x,-d,d,x)*q.yz;q*=s;',
    'P=mix(P,q,k)+sin(k*3.1416)*.4*vec3(sin(r*40.),cos(r*57.),sin(r*91.));float z=max(.3,P.z+6.);vec2 n=vec2(P.x*2.5/asp,P.y*2.5)/z+off*k;if(flat_>.5)n=mix(n,vec2(pbox.x+b.x*pbox.z,pbox.y-b.y*pbox.w),k);vec2 w=(n-mouse)*vec2(asp,1.);',
    'float h=length(w);n+=normalize(w+1e-4)/vec2(asp,1.)*.085*exp(-h*h*60.)*(1.-k);vec3 A=area(floor(fract(r*7.3)*4.));vec3 C0=mix(A,rgb,smoothstep(.55,1.,g));C0=mix(C0,A,smoothstep(.1,.6,k));',
    'gl_Position=vec4(n,0.,1.);gl_PointSize=pit*mix(1.,1.5,1.-g)*6./z*mix(1.,.8,k);c=vec4(C0,1.)*(.35+.6*g)*(1.-smoothstep(.55,1.,k)*(1.-.5*flat_));}',
    'void main(){if(ph>.5&&ph<1.5){photo();return;}float k=smoothstep(r*.45,r*.45+.55,m);vec3 A=a.xyz;A.y+=hero*.13*sin(A.x*1.7+T*.9)*cos(A.z*1.3-T*.6);vec3 p=mix(A,b.xyz,k*(1.-flat_));',
    'p+=sin(k*3.1416)*.42*vec3(sin(r*40.),cos(r*57.),sin(r*91.));p+=amp*(1.-smoothstep(0.,1.,T*.6-r*.5))*vec3(sin(r*70.)*3.,1.5+cos(r*33.)*2.,sin(r*51.)*3.);',
    'float x=cos(rot.x),d=sin(rot.x);p.xz=mat2(x,-d,d,x)*p.xz;x=cos(rot.y);d=sin(rot.y);p.yz=mat2(x,-d,d,x)*p.yz;p*=s;float z=max(.3,p.z+6.);',
    'vec2 n=vec2(p.x*2.5/asp/z+off.x,p.y*2.5/z+off.y);float sz=s/z;vec4 l=k<.5?look(a.w):look(b.w);float f=clamp((8.2-z)/3.8,.14,1.);',
    'if(flat_>.5){n=mix(n,vec2(box.x+b.x*box.z,box.y-b.y*box.w),k);f=mix(f,.9,k);}',
    'vec2 q=(n-mouse)*vec2(asp,1.);float g=length(q);n+=(1.-flat_*k)*normalize(q+1e-4)/vec2(asp,1.)*.11*exp(-g*g*26.);',
    'float lit=l.a*abs(k*2.-1.);gl_Position=vec4(n,0.,1.);gl_PointSize=px*mix((lit>.01?23.:15.5)*sz,2.1,flat_*k);float e=lit>.01?f*.35+.65*lit:f*.68;if(ph>1.5){gl_PointSize=pit*mix(2.,1.,k);c=vec4(mix(area(floor(min(b.x,.99)*4.)),txt,smoothstep(.8,1.,k)),1.)*(.3+.7*k);}else c=vec4(l.rgb,1.)*e;}'].join('\n')));
  gl.attachShader(P, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 c;uniform float fade;void main(){gl_FragColor=c*fade;}'));
  gl.linkProgram(P); gl.useProgram(P);
  var U = {}; ['m', 't', 'T', 'asp', 'px', 's', 'flat_', 'hero', 'amp', 'fade', 'rot', 'off', 'mouse', 'box', 'C', 'ink', 'txt', 'ph', 'pit', 'dark', 'yaw', 'pbox'].forEach(function (n) { U[n] = gl.getUniformLocation(P, n); });
  var la = gl.getAttribLocation(P, 'a'), lb = gl.getAttribLocation(P, 'b'), lr = gl.getAttribLocation(P, 'r'), lc = gl.getAttribLocation(P, 'rgb'); [la, lb, lr].forEach(function (l) { gl.enableVertexAttribArray(l); });
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  var CS = getComputedStyle(document.querySelector('.xc'));
  var col = function (n) { var c = CS.getPropertyValue(n).trim(); return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16) / 255; }); };
  /* view: yaw, pitch, x offset, y offset, scale */
  var V = [-.5, .42, 0, -.06, 1.35]; var mouse = [9, 9], mt = [9, 9], T = 0;
  var W, H, dpr, dx = 0, dy = 0, time = .55, last = 0, on = true, paused = still, raf = 0;
  /* portrait and name: each point knows its place in the real <img> and <h1>, which stay in the page */
  var xb = document.querySelector('.xb'), me = document.getElementById('me'), nm = document.getElementById('nm'), face = null, word = null, faceBox = [0, 0, 1, 1], intro = !still && scrollY < innerHeight * .4, ready = still;
  xb.classList.add('forming'); if (intro) { xb.classList.add('name-wait'); setTimeout(function () { xb.classList.remove('name-wait'); }, 4500); } else T = 9;
  var mk = function (d) { var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; };
  var px4 = function (im, w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; var x = c.getContext('2d', { willReadFrequently: true }); if (im) x.drawImage(im, 0, 0, w, h); return x; };
  var pic = new Image(); pic.onload = function () {
    var g = pic.width, d = px4(pic, g, g).getImageData(0, 0, g, g).data, a = [], c = [], r = [], t = [], n = 0;
    for (var i = 0; i < g * g; i++) if (d[i * 4 + 3] > 100) { a.push((i % g + .5) / g, (Math.floor(i / g) + .5) / g, (d[i * 4 + 3] - 128) / 127, 0); c.push(d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255); r.push(rnd()); t.push(0, 0, 0, 0); n++; }
    face = { n: n, g: g, a: mk(a), b: mk(t), c: mk(c), r: mk(r) }; begin();
  }; pic.onerror = function () { xb.classList.remove('forming'); ready = true; ask(); }; pic.src = '/images/home/portrait-points.png';
  function letters() {
    var B = nm.getBoundingClientRect(), S = getComputedStyle(nm), x = px4(null, Math.ceil(B.width), Math.ceil(B.height + 40)), lh = parseFloat(S.lineHeight), st = innerWidth < 800 ? 2 : 3, a = [], b = [], r = [];
    x.font = S.fontWeight + ' ' + S.fontSize + ' ' + S.fontFamily; if ('letterSpacing' in x) x.letterSpacing = S.letterSpacing;
    nm.innerText.trim().split(/\n+/).forEach(function (l, i) { var q = x.measureText(l), A = q.fontBoundingBoxAscent, D = q.fontBoundingBoxDescent; x.fillText(l, 0, i * lh + (lh - A - D) / 2 + A); });
    var w = x.canvas.width, h = x.canvas.height, d = x.getImageData(0, 0, w, h).data;
    for (var j = 0; j < h; j += st) for (var i = 0; i < w; i += st) if (d[(j * w + i) * 4 + 3] > 120) { a.push((rnd() - .5) * 9, (rnd() - .3) * 4, (rnd() - .5) * 5, -1); b.push(i / B.width, j / B.height, 0, -1); r.push(rnd()); }
    word = { n: r.length, st: st, a: mk(a), b: mk(b), r: mk(r) };
  }
  function begin() { (document.fonts && document.fonts.ready || Promise.resolve()).then(function () { if (intro) letters(); if (!still && intro) T = 0; ready = true; ask(); }); }
  var bind = function (l) { l.forEach(function (b) { gl.bindBuffer(gl.ARRAY_BUFFER, b[1]); gl.vertexAttribPointer(b[0], b[2], gl.FLOAT, false, 0, 0); }); };
  function size() { var R = me.getBoundingClientRect(), O = xb.getBoundingClientRect(), Q = [R.left - O.left, R.top - O.top, R.width, R.height]; dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height); faceBox = [Q[0] / W * 2 - 1, 1 - Q[1] / H * 2, Q[2] / W * 2, Q[3] / H * 2]; ask(); }
  var clamp = function (x) { return Math.max(0, Math.min(1, x)); };
  function draw(ts) {
    raf = 0; var dt = Math.min(50, ts - last) / 1000; last = ts;
    if (!paused) { time += dt * .16; if (ready) T += dt; } mouse[0] += (mt[0] - mouse[0]) * .14; mouse[1] += (mt[1] - mouse[1]) * .14;
    var C = cv.getBoundingClientRect(), nar = W < 800, col4 = [], v = V, a = buf[0], ox = 0, oy = nar ? .12 : v[3], s = nar ? v[4] * .8 : v[4];
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); bind([[la, a, 4], [lb, a, 4], [lr, rb, 1]]);
    gl.uniform1f(U.m, 0); gl.uniform1f(U.t, time % 1); gl.uniform1f(U.asp, W / H); gl.uniform1f(U.px, dpr * H / 900); gl.uniform1f(U.s, s);
    for (var k = 1; k < 5; k++) col4 = col4.concat(col('--k' + k));
    gl.uniform1f(U.T, still ? 9 : T); gl.uniform1f(U.flat_, 0); gl.uniform1f(U.hero, still ? 0 : 1); gl.uniform1f(U.amp, still ? 0 : 1); gl.uniform1f(U.fade, 1); gl.uniform2f(U.mouse, mouse[0], mouse[1]); gl.uniform3fv(U.C, col4);
    gl.uniform2f(U.rot, v[0] + dx + (still ? 0 : .07 * Math.sin(T * .35)), v[1] + dy); gl.uniform2f(U.off, ox, oy); gl.uniform3fv(U.ink, col('--ink-line'));
    var bg = col('--bg'); gl.uniform1f(U.ph, 0); gl.uniform1f(U.dark, bg[0] < .3 ? 1 : 0); gl.uniform3fv(U.txt, col('--text'));
    if (ready) gl.drawArrays(gl.POINTS, 0, N);
    /* once the particles have landed, the real photo takes over */
    var ss = function (x) { x = clamp(x); return x * x * (3 - 2 * x); }, photo = face ? ss(((still ? 9 : T) - 1.95) / .55) : 0; if (face) me.style.opacity = photo;
    if (face && ready && photo < 1) {
      var FR = me.getBoundingClientRect(); faceBox = [(FR.left - C.left) / W * 2 - 1, 1 - (FR.top - C.top) / H * 2, FR.width / W * 2, FR.height / H * 2]; gl.uniform1f(U.fade, 1 - clamp((photo - .55) / .45));
      gl.uniform1f(U.ph, 1); gl.uniform4f(U.box, faceBox[0], faceBox[1], faceBox[2], faceBox[3]); gl.uniform1f(U.pit, faceBox[2] / 2 * W * dpr / face.g);
      gl.uniform1f(U.yaw, .5 * (1 - ss((T - .3) / 1.4))); bind([[la, face.a, 4], [lb, face.b, 4], [lr, face.r, 1], [lc, face.c, 3]]); gl.enableVertexAttribArray(lc);
      gl.drawArrays(gl.POINTS, 0, face.n); gl.disableVertexAttribArray(lc);
    }
    if (word && ready && T < 2.9) {
      var nb = nm.getBoundingClientRect(), wp = Math.min(1, T / 1.9); if (T > 2.05) xb.classList.remove('name-wait');
      gl.uniform1f(U.ph, 2); gl.uniform1f(U.flat_, 1); gl.uniform1f(U.amp, 0); gl.uniform1f(U.hero, 0); gl.uniform1f(U.m, wp); gl.uniform1f(U.fade, 1 - clamp((T - 2.3) / .5)); gl.uniform1f(U.pit, word.st * dpr);
      gl.uniform4f(U.box, (nb.left - C.left) / W * 2 - 1, 1 - (nb.top - C.top) / H * 2, nb.width / W * 2, nb.height / H * 2); bind([[la, word.a, 4], [lb, word.b, 4], [lr, word.r, 1]]); gl.drawArrays(gl.POINTS, 0, word.n);
    }
    if (on && !paused) ask();
  }
  function ask() { if (!raf && on) raf = requestAnimationFrame(draw); }
  new ResizeObserver(size).observe(cv); addEventListener('scroll', ask, { passive: true });
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; ask(); }, { threshold: [0, .5, 1] }).observe(cv);
  new MutationObserver(ask).observe(document.documentElement, { attributes: true });
  cv.addEventListener('pointerdown', function (e) { var x = e.clientX, y = e.clientY, a = dx, b = dy; var mv = function (m) { dx = a + (m.clientX - x) * .006; dy = Math.max(-.7, Math.min(.9, b + (m.clientY - y) * .004)); ask(); }, up = function () { ['pointermove', 'pointerup', 'pointercancel'].forEach(function (n, i) { removeEventListener(n, i ? up : mv); }); }; addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); });
  if (!still && matchMedia('(hover: hover)').matches) addEventListener('pointermove', function (e) { var c = cv.getBoundingClientRect(); mt = [(e.clientX - c.left) / W * 2 - 1, 1 - (e.clientY - c.top) / H * 2]; if (mouse[0] > 5) mouse = mt.slice(); }, { passive: true });
  var pbs = document.querySelectorAll('.js-pause');
  if (!still) pbs.forEach(function (b) { b.hidden = false; b.onclick = function () { paused = !paused; pbs.forEach(function (x) { x.textContent = paused ? 'Resume motion' : 'Pause motion'; }); ask(); }; });
})();
