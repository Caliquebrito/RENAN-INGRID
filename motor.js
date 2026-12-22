// Motor 360°: desenha a panorâmica direto na placa de vídeo, sem biblioteca externa.
// Duas camadas (de onde se sai e para onde se vai), cada uma com seu giro, altura e zoom.
window.Motor = function (canvas) { try {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const vs = 'attribute vec2 p;varying vec2 q;void main(){q=p;gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec4 cA,cB;uniform float asp,m;
  vec3 pega(sampler2D t,vec4 c){vec3 d=vec3(q.x*c.z*asp,q.y*c.z,1.);float s=sin(c.y),k=cos(c.y);
    vec3 r=vec3(d.x,d.y*k+d.z*s,-d.y*s+d.z*k);float u=fract((atan(r.x,r.z)+c.x)/6.28318531+.5);
    float v=.5-atan(r.y,length(r.xz))/3.14159265;return texture2D(t,vec2(u,v)).rgb;}
  void main(){vec3 a=m<1.?pega(A,cA):vec3(0.);vec3 b=m>0.?pega(B,cB):vec3(0.);gl_FragColor=vec4(mix(a,b,m),1.);}`;
  const faz = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, faz(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, faz(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); gl.useProgram(pr);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (const n of ['A', 'B', 'cA', 'cB', 'asp', 'm']) u[n] = gl.getUniformLocation(pr, n);
  gl.uniform1i(u.A, 0); gl.uniform1i(u.B, 1);
  const RAD = Math.PI / 180;
  return {
    maximo: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    textura(img) {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      return t;
    },
    apaga(t) { gl.deleteTexture(t); },
    ajusta() {
      const d = Math.min(devicePixelRatio || 1, 2), w = Math.round(innerWidth * d), h = Math.round(innerHeight * d);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    },
    // a, b: {t, g, p, z}: textura, giro, altura (graus) e tangente vertical do campo de visão
    desenha(a, b, m) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, (a || b).t);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b.t);
      const s = a || b;
      gl.uniform4f(u.cA, s.g * RAD, s.p * RAD, s.z, 0); gl.uniform4f(u.cB, b.g * RAD, b.p * RAD, b.z, 0);
      gl.uniform1f(u.asp, canvas.width / canvas.height); gl.uniform1f(u.m, a ? m : 1);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
} catch (e) { console.error('360° indisponível:', e); return null; } };
