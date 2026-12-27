/* Casas dibujadas para los inmuebles que todavía no tienen foto. */
window.Ilustraciones = (() => {
  const CIELOS = [['#bfe6f5', '#f1fafd'], ['#ffcfb8', '#fff1e6'], ['#ffe39a', '#fff8df'], ['#cfe0ff', '#f3f7ff']];
  const MUROS = [['#ffffff', '#dfe6d8'], ['#f7d9b0', '#dfb583'], ['#f3efe6', '#d3cbbb'], ['#f0a58f', '#d07f68']];
  const TECHOS = [['#74bc36', '#589527'], ['#ec3237', '#b92126'], ['#3b3b3b', '#232323'], ['#c9643f', '#9d4728']];
  const ventana = (x, y, a = 34, h = 34) =>
    `<path fill="#2f4a57" d="M${x} ${y}h${a}v${h}h-${a}z"/><path fill="#8fc7dc" d="M${x + 3} ${y + 3}h${a - 6}v${h - 6}z"/><path stroke="#fff" stroke-width="3" d="M${x + a / 2} ${y}v${h}"/>`;
  const arbol = (x, y, r) =>
    `<path fill="#7a5236" d="M${x - 4} ${y - r}h8v${r}h-8z"/><circle cx="${x}" cy="${y - r * 1.7}" r="${r}" fill="#5d9e2b"/><path fill="#7cc33e" d="M${x - r * .9} ${y - r * 1.6}a${r * .9} ${r * .9} 0 0 1 ${r * 1.3}-${r * .9}a${r} ${r} 0 0 1-${r * 1.3} ${r * .9}"/>`;

  const casa = (m, t, v) => `
    <path fill="${m[0]}" d="M92 146h150v108H92z"/><path fill="${m[1]}" d="M242 146h76v108h-76z"/>
    <path fill="${t[1]}" d="m167 78 88 2 82 70h-84z"/><path fill="${t[0]}" d="m167 78 88 74h-18l-70-58-70 58H76z"/>
    <path fill="${m[0]}" d="m167 94 72 60H95z"/>
    ${ventana(150, 112, 34, 28)}${ventana(108, 174)}${ventana(262, 172, 38, 34)}
    <path fill="${t[0]}" d="M176 178h42v76h-42z"/><path fill="${t[1]}" d="M200 178h18v76h-18z"/><circle cx="184" cy="218" r="3" fill="#fff"/>
    <path fill="#e9e4d8" d="M170 254h54l14 14h-82z"/>
    ${v % 2 ? arbol(356, 262, 30) : arbol(50, 264, 26) + arbol(352, 258, 20)}`;

  const apartamento = (m, t, v) => {
    const pisos = [0, 1, 2, 3].map(p => {
      const y = 60 + p * 48;
      return `${ventana(128, y, 40, 28)}<path fill="${t[0]}" d="M184 ${y + 16}h62v16h-62z"/><path fill="${t[1]}" d="M184 ${y + 32}h62v5h-62z"/><path fill="#2f4a57" d="M194 ${y - 4}h42v20h-42z"/><path fill="#8fc7dc" d="M194 ${y - 4}h20v20z"/>${ventana(264, y, 26, 26)}`;
    }).join('');
    return `
    <path fill="#dbe5d2" d="M36 122h64v140H36zM322 96h52v166h-52z"/>
    <path fill="${m[0]}" d="M112 40h142v222H112z"/><path fill="${m[1]}" d="M254 40l48 14v208h-48z"/><path fill="${t[0]}" d="M106 30h150v14H106z"/><path fill="${t[1]}" d="m256 30 52 16v12l-52-14z"/>
    ${pisos}${v % 2 ? arbol(74, 266, 26) : arbol(340, 266, 28)}`;
  };

  const finca = (m, t, v) => `
    <path fill="#a9cfa0" d="M0 214 78 116l58 62 74-96 92 104 46-44 52 60v60H0z"/><path fill="#8dbd80" d="m210 82 92 104 10 28H190z"/>
    <path fill="${m[0]}" d="M66 172h268v82H66z"/><path fill="${m[1]}" d="M66 172h268v18H66z"/>
    <path fill="${t[0]}" d="M104 118h192l66 58H38z"/><path fill="${t[1]}" d="M38 176h324v8H38z"/>
    ${ventana(92, 200)}${ventana(272, 200)}${ventana(146, 200, 30)}
    <path fill="${t[1]}" d="M196 196h40v58h-40z"/>
    <path fill="#8a5a3a" d="M60 184h7v72h-7zm78 0h6v72h-6zm116 0h6v72h-6zm78 0h7v72h-7z"/><path fill="#8a5a3a" d="M60 232h84v5H60zm194 0h84v5h-84z"/><path fill="#e2d3b8" d="M50 254h300v8H50z"/>
    ${v % 2 ? arbol(30, 270, 24) : arbol(372, 270, 26)}`;

  const FORMAS = { casa, apartamento, finca };

  function dibujar(inmueble, n) {
    const cielo = CIELOS[n % 4], muro = MUROS[(n * 3 + 1) % 4], techo = TECHOS[(n + (n >> 2)) % 4];
    const sol = 60 + (n * 83) % 280;
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <linearGradient id="cielo${n}" x2="0" y2="1"><stop stop-color="${cielo[0]}"/><stop offset="1" stop-color="${cielo[1]}"/></linearGradient>
      <path fill="url(#cielo${n})" d="M0 0h400v300H0z"/><circle cx="${sol}" cy="52" r="24" fill="#fff" opacity=".85"/>
      <path fill="#c5e3a8" d="M0 232q110-44 220-14t180-12v94H0z"/>
      <path fill="#93cc5c" d="M0 256q200-16 400 0v44H0z"/>
      <path fill="#5d9e2b" opacity=".35" d="M92 262h270l30 14H120z"/>
      ${(FORMAS[inmueble.tipo] || casa)(muro, techo, n)}
    </svg>`;
  }
  /* Una franja del barrio en un solo color, para las capas que se mueven al bajar. */
  function barrio(color, luz, corrido) {
    const base = 200;
    const lote = [
      (x, h) => [`M${x - 8} ${base - h}l48-40 48 40h-8V${base}H${x}v-${h}zM${x + 58} ${base - h - 14}v-26h12v36z`, 88, [[18, 14], [48, 14]], h],
      (x, h) => [`M${x} ${base}v-${h + 46}h30v-10h18v10h14V${base}z`, 72, [[10, -34], [36, -34], [10, -8], [36, -8], [10, 18], [36, 18]], h],
      (x, h) => [`M${x + 16} ${base}v-${h * .5}a22 26 0 1 1 8 0V${base}z`, 46, [], h],
      (x, h) => [`M${x - 6} ${base - h + 12}l20-26h64l20 26h-6V${base}H${x}v-${h - 12}z`, 100, [[14, 24], [40, 24], [66, 24]], h],
      (x, h) => [`M${x + 18} ${base}l3-${h + 14}q-20-6-26 10 2-24 24-20-6-14-22-10 18-14 28 6 12-20 28-6-18-2-22 12 22-4 24 20-10-16-26-10l-3 ${h + 12}z`, 52, [], h]
    ];
    const plan = [0, 2, 1, 3, 4, 0, 1, 2, 3, 0, 4, 1, 0, 2, 3, 1];
    let x = -20, forma = '', ventanas = '';
    plan.forEach((_, n) => {
      const [d, ancho, huecos, h] = lote[plan[(n + corrido) % plan.length]](x, 54 + ((n * 7 + corrido * 5) % 4) * 9);
      forma += d;
      for (const [a, b] of huecos) ventanas += `M${x + a} ${base - h + b}h14v14h-14z`;
      x += ancho;
    });
    return `<svg viewBox="0 40 860 160" preserveAspectRatio="xMinYMax meet"><path fill="${color}" d="${forma}M-20 ${base - 12}h1300v12H-20z"/><path fill="${luz}" d="${ventanas}"/></svg>`;
  }
  return { dibujar, barrio };
})();
