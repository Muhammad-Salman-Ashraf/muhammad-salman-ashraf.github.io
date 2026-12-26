/* Engineering calculations used by the interactive tools. Pure functions, no page access. */
const CALC = {
  /* Linear solve by Gaussian elimination with partial pivoting. Returns null if the system is singular. */
  solve(A, b) {
    const n = b.length; A = A.map(r => r.slice()); b = b.slice();
    for (let i = 0; i < n; i++) {
      let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
      if (Math.abs(A[p][i]) < 1e-12) return null;
      [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
      for (let r = i + 1; r < n; r++) {
        const f = A[r][i] / A[i][i]; if (!f) continue;
        for (let c = i; c < n; c++) A[r][c] -= f * A[i][c]; b[r] -= f * b[i];
      }
    }
    const x = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let c = i + 1; c < n; c++) s -= A[i][c] * x[c]; x[i] = s / A[i][i]; }
    return x;
  },

  /* Euler-Bernoulli beam by finite elements.
     L (m), w (kN/m, full span), P (kN) at distance a (m) from the left end, EI (kN.m2),
     sup: "ss" simply supported, "cant" cantilever fixed at the left, "prop" fixed left + roller right, "fixed" fixed both ends.
     Deflection is positive downward. Bending moment is positive when sagging. */
  beam({ L, w = 0, P = 0, a = 0, EI, sup = "ss" }) {
    const ne = 80, n = ne + 1, l = L / ne, nd = 2 * n;
    const K = Array.from({ length: nd }, () => Array(nd).fill(0)), F = Array(nd).fill(0), c = EI / l ** 3;
    const ke = [[12, 6 * l, -12, 6 * l], [6 * l, 4 * l * l, -6 * l, 2 * l * l], [-12, -6 * l, 12, -6 * l], [6 * l, 2 * l * l, -6 * l, 4 * l * l]];
    for (let e = 0; e < ne; e++) {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K[2 * e + i][2 * e + j] += c * ke[i][j];
      F[2 * e] += w * l / 2; F[2 * e + 1] += w * l * l / 12; F[2 * e + 2] += w * l / 2; F[2 * e + 3] -= w * l * l / 12;
    }
    const ia = Math.min(ne, Math.max(0, Math.round(a / L * ne))), xa = ia * l;
    F[2 * ia] += P;
    const fixed = { ss: [0, 2 * ne], cant: [0, 1], prop: [0, 1, 2 * ne], fixed: [0, 1, 2 * ne, 2 * ne + 1] }[sup];
    const free = []; for (let i = 0; i < nd; i++) if (!fixed.includes(i)) free.push(i);
    const uf = CALC.solve(free.map(i => free.map(j => K[i][j])), free.map(i => F[i]));
    if (!uf) return null;
    const u = Array(nd).fill(0); free.forEach((d, i) => u[d] = uf[i]);
    const R = i => fixed.includes(i) ? K[i].reduce((s, k, j) => s + k * u[j], 0) - F[i] : 0;
    const RA = -R(0), MA = R(1), RB = -R(2 * ne);
    const x = [], v = [], M = [], Vl = [], Vr = [];
    for (let i = 0; i < n; i++) {
      const xi = i * l; x.push(xi); v.push(u[2 * i]);
      M.push(MA + RA * xi - w * xi * xi / 2 - P * Math.max(0, xi - xa));
      const base = RA - w * xi; Vl.push(base - (i > ia ? P : 0)); Vr.push(base - (i >= ia ? P : 0));
    }
    Vl[0] = 0; Vr[ne] = 0;
    let dmax = 0, xd = 0; v.forEach((d, i) => { if (Math.abs(d) > Math.abs(dmax)) { dmax = d; xd = x[i]; } });
    const iMax = M.indexOf(Math.max(...M)), iMin = M.indexOf(Math.min(...M));
    return { x, v, M, Vl, Vr, xa, RA, RB, MA, MB: M[ne], dmax, xd,
      Msag: Math.max(0, M[iMax]), xsag: x[iMax], Mhog: Math.min(0, M[iMin]), xhog: x[iMin],
      Vmax: Math.max(...Vl.map(Math.abs), ...Vr.map(Math.abs)) };
  },

  /* Euler buckling of an ideal column. L (m), b and h (mm), E (GPa), K effective length factor. */
  euler({ L, b, h, E, K }) {
    const lo = Math.min(b, h), hi = Math.max(b, h), I = hi * lo ** 3 / 12, Le = K * L * 1000, r = lo / Math.sqrt(12);
    const Pcr = Le ? Math.PI ** 2 * E * I / Le ** 2 : 0;
    return { I, Le: Le / 1000, slender: r ? Le / r : 0, Pcr, stress: b * h ? Pcr * 1000 / (b * h) : 0 };
  },

  /* Buckled shapes for the four classic end conditions; s runs from the base (0) to the top (1). */
  buckleShape(kind, s) {
    if (kind === "pp") return Math.sin(Math.PI * s);
    if (kind === "ff") return (1 - Math.cos(2 * Math.PI * s)) / 2;
    if (kind === "fr") return 1 - Math.cos(Math.PI * s / 2);
    const k = 4.493409457909064;
    return (Math.sin(k * s) - k * Math.cos(k * s) - k * s + k) / 6.2832;
  },

  /* Triangular pin-jointed truss with a vertical load P at the apex. S span, H height. */
  truss({ S, H, P }) {
    const th = Math.atan2(H, S / 2);
    return { angle: th * 180 / Math.PI, R: P / 2, rafter: H ? -P / (2 * Math.sin(th)) : 0, tie: H ? P / (2 * Math.tan(th)) : 0 };
  },

  /* Shear building: natural modes of N equal floor masses on storey stiffnesses k[0..N-1] (Jacobi method).
     Returns eigenvalues (ascending, proportional to frequency squared) and mode shapes scaled to a maximum of 1. */
  shearModes(k) {
    const N = k.length, A = Array.from({ length: N }, () => Array(N).fill(0)), V = A.map((r, i) => r.map((_, j) => +(i === j)));
    for (let i = 0; i < N; i++) { A[i][i] = k[i] + (i + 1 < N ? k[i + 1] : 0); if (i + 1 < N) A[i][i + 1] = A[i + 1][i] = -k[i + 1]; }
    for (let sweep = 0; sweep < 60; sweep++) {
      let off = 0;
      for (let p = 0; p < N; p++) for (let q = p + 1; q < N; q++) {
        const apq = A[p][q]; off += apq * apq; if (Math.abs(apq) < 1e-15) continue;
        const th = (A[q][q] - A[p][p]) / (2 * apq), t = (th < 0 ? -1 : 1) / (Math.abs(th) + Math.hypot(th, 1)), c = 1 / Math.hypot(t, 1), s = t * c;
        for (let i = 0; i < N; i++) { const x = A[i][p], y = A[i][q]; A[i][p] = c * x - s * y; A[i][q] = s * x + c * y; }
        for (let i = 0; i < N; i++) { const x = A[p][i], y = A[q][i]; A[p][i] = c * x - s * y; A[q][i] = s * x + c * y; }
        for (let i = 0; i < N; i++) { const x = V[i][p], y = V[i][q]; V[i][p] = c * x - s * y; V[i][q] = s * x + c * y; }
      }
      if (off < 1e-22) break;
    }
    return A.map((r, i) => i).sort((a, b) => A[a][a] - A[b][b]).map(j => {
      let sh = V.map(r => r[j]); const m = Math.max(...sh.map(Math.abs)) * (sh[N - 1] < 0 ? -1 : 1);
      return { lam: A[j][j], shape: sh.map(x => x / m) };
    });
  },

  /* In-place radix-2 FFT. inv = true gives the inverse transform (scaled by 1/n). */
  fft(re, im, inv) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = 2 * Math.PI / len * (inv ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let k = 0; k < len / 2; k++) {
          const a = i + k, b = a + len / 2, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
    if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
};
