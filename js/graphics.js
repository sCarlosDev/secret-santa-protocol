// Iconos del protocolo y rótulo vectorial, sin fuentes de iconos ni recursos remotos.
const Art = (() => {
  const paths = {
    muted: 'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
    sound: 'M3 9h4l5-4v14l-5-4H3z M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
    voice: 'M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4',
    lock: 'M6 10h12q2 0 2 2v8H4v-8q0-2 2-2zm1 0V7a5 5 0 0 1 10 0v3m-5 4v2',
    unlock: 'M6 10h12q2 0 2 2v8H4v-8q0-2 2-2zm1 0V7a5 5 0 0 1 10 0m-5 7v2',
    calendar: 'M4 5h16v16H4zm4-3v6m8-6v6M4 11h16',
    people: 'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20a8 7 0 0 1 16 0M17 4q6 4 0 8m2 2q3 1 3 6',
    person: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
    tree: 'M12 2l6 8h-3l5 8H4l5-8H6zM12 18v4',
    scan: 'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M2 12h20M9 9l3-3 3 3M9 15l3 3 3-3',
    finger: 'M2 11Q3 3 12 3q7 0 9 6 M2 15q1 0 2-4 2-7 10-5t4 15M3 19q3-1 4-6t5-4q5 0 4 6l-2 7M7 21q4-6 4-9m0 9q2-4 2-6m9-3-1 6',
    arrow: 'm9 6 6 6-6 6', arrows: 'm5 5 7 7-7 7m8-14 7 7-7 7',
    help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01',
    folder: 'M2 19V5h7l3 3h9v11z M2 11h19',
    folderCheck: 'M2 19V5h7l3 3h9v11zm6-6 3 3 5-5',
    code: 'm7 6-5 6 5 6m10-12 5 6-5 6M14 3l-4 18',
    video: 'M2 6h13v12H2zM15 10l7-4v12l-7-4',
    link: 'M9 8l3-3a5 5 0 0 1 7 7l-3 3m-1 1-3 3a5 5 0 0 1-7-7l3-3m0 7 8-8',
    check: 'm4 12 5 5L20 6',
    error: 'M12 3 1 21h22zM12 9v5m0 3v.2',
    reset: 'M4 11a8 8 0 1 1 1 6m-2-6h6M3 5v6',
    star: 'm12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
    mail: 'M2 5h20v14H2zm0 0 10 8L22 5',
    gift: 'M4 12v9h16v-9M2 8h20v4H2zm10 0c-9 0-7-11-2-4l2 4c9 0 7-11 2-4l-2 4v13',
    pin: 'M19 10q0 5-7 12-7-7-7-12a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
    target: 'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 1v6m0 10v6M1 12h6m10 0h6M12 12h.1',
    signal: 'M3 20v-3m5 3v-8m5 8V8m5 12V3'
  };
  function icon(name, size = 20) {
    return `<svg class="icon" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  }

  // Letras recortadas en una retícula de 70 × 72.
  const glyphs = {
    S: 'M68 22H49v-3q0-3-4-3H23q-4 0-4 4v3q0 4 5 4l29 2Q69 30 69 44v12q0 16-17 16H17Q0 72 0 56v-6h20v3q0 3 4 3h22q4 0 4-4v-3q0-4-5-4l-29-2Q0 42 0 28V16Q0 0 17 0h34Q68 0 68 16Z',
    E: 'M0 0H66V17H20V28H60V43H20V55H66V72H0Z',
    C: 'M69 27H49V22Q49 17 43 17H26Q20 17 20 23V49Q20 55 26 55H43Q49 55 49 50V45H69V55Q69 72 51 72H18Q0 72 0 54V18Q0 0 18 0H51Q69 0 69 17Z',
    R: 'M0 72V0H51Q69 0 69 17V31Q69 44 58 47L72 72H49L37 49H20V72ZM20 17V33H43Q49 33 49 28V22Q49 17 43 17Z',
    T: 'M0 0H70V18H45V72H25V18H0Z',
    A: 'M0 72 25 0H53L78 72H57L53 59H25L21 72ZM30 43H48L39 15Z',
    N: 'M0 72V0H26L52 46V0H71V72H46L19 26V72Z'
  };
  function word(value) {
    let x = 0;
    const letters = [...value].map(letter => {
      const path = `<path transform="translate(${x} 0)" d="${glyphs[letter]}"/>`;
      x += ({ A: 84, E: 73, R: 79 }[letter] || 77);
      return path;
    });
    return `<svg aria-hidden="true" viewBox="0 0 ${x - 7} 72" preserveAspectRatio="none" fill="currentColor" fill-rule="evenodd">${letters.join('')}</svg>`;
  }

  const fileSymbols = {
    pdf: 'M7 20q4-2 8-12-1-3-2-2-2 6 7 11 4 0 1-2-6-1-13 3-3 3 0 2',
    mp4: 'M11 8v11l9-5.5Z',
    txt: 'M9 9h10M9 13h10M9 17h7',
    xlsx: 'M9 8l9 11m0-11L9 19'
  };
  function fileIcon(ext) {
    return `<svg aria-hidden="true" class="file-icon ${ext}" width="33" height="38" viewBox="0 0 28 34">
      <path d="M3 3q0-2 2-2h13l7 7v23q0 2-2 2H5q-2 0-2-2z" stroke="currentColor" fill="currentColor" fill-opacity=".09"/>
      <path d="M18 1v7h7" fill="none" stroke="currentColor"/>
      ${ext === 'js' ? '<text x="14" y="18" font-size="11" fill="currentColor" text-anchor="middle" font-weight="800">JS</text>' : `<path d="${fileSymbols[ext] || fileSymbols.txt}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`}
      <text x="14" y="29" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor">${ext.toUpperCase()}</text>
    </svg>`;
  }

  function portrait(id = 0) {
    const contours = [
      'M26 36Q21 13 40 14Q60 12 54 36',
      'M21 57Q24 47 23 30Q22 12 40 12Q58 12 57 30L60 57',
      'M20 53Q16 49 21 41Q17 33 22 29Q19 22 26 20Q30 9 42 13Q56 9 58 27Q65 33 60 41Q66 48 60 55',
      'M25 35L23 22 28 23 29 15 34 17 42 11 43 15 52 13 50 17Q59 16 54 36',
      'M21 55Q17 25 27 19Q28 10 40 13Q57 11 57 34Q57 49 62 56',
      'M25 52Q16 19 34 15Q29 5 40 5Q52 5 46 15Q65 17 55 53',
      'M21 55Q15 35 25 20Q37 6 51 17Q64 23 60 55',
      'M25 35Q22 29 25 24Q22 18 32 17Q35 11 42 14Q52 12 53 19Q60 24 55 35'
    ];
    return `<svg class="portrait" viewBox="0 0 80 74" aria-hidden="true" fill="currentColor">
      <path d="${contours[id % contours.length]}Z"/>
      <path d="M26 32C21 29 24 41 27 41L32 50V55Q11 61 10 64L7 74H73L70 64Q69 61 48 55V50L53 41C56 41 59 29 54 32Q55 17 40 17T26 32Z"/>
      <path d="M32 52 40 56 48 52 40 59Z" fill="#030f18" opacity=".27"/>
    </svg>`;
  }

  function scannerFace() {
    // Malla de un rostro sintético, con relieve en la nariz y las órbitas.
    const rows = [[-79,9],[-75,28],[-68,42],[-56,52],[-41,57],[-25,58],[-10,55],[1,54],[12,53],[23,50],[34,47],[44,43],[54,39],[65,31],[75,20],[79,9]];
    const rings = rows.map(([y, w]) => Array.from({length: 17}, (_, i) => {
      const u = (i - 8) / 8;
      const nose = Math.max(0, 1 - Math.abs(u) * 3.5) * Math.max(0, 1 - Math.abs(y - 20) / 35);
      const eyes = Math.exp(-((Math.abs(u) - .45) ** 2 * 50 + ((y + 6) / 12) ** 2));
      return [u * w, y + 9 * nose - 5 * eyes + (y / 7) * (1 - u * u)].map(n => n.toFixed(1)).join(',');
    }));
    const lines = rings.map(points => 'M' + points.join(' '));
    rings[0].forEach((_, i) => lines.push('M' + rings.map(row => row[i]).join(' ')));
    rings.slice(1).forEach((row, j) => row.slice(1).forEach((p,i) => lines.push('M' + rings[j][i] + 'L' + p)));
    return `<svg viewBox="-125 -116 250 232" fill="none" stroke="currentColor" aria-hidden="true">
      <circle r="108" opacity=".4" stroke-dasharray="1 6"/><circle r="100" opacity=".35"/>
      <path d="M-94-66v-23h22m144 0h22v23M-94 66v23h22m144 0h22V66" stroke-width="2"/>
      <path d="${lines.join('')}" stroke-width=".65" opacity=".77"/>
      <path d="M-35-9q10-6 22 0-10 8-22 0M35-9q-10-6-22 0 10 8 22 0M-10 24l10 4 10-4m-30 20q20-6 40 0-20 8-40 0" stroke-width="2"/>
    </svg>`;
  }

  return { icon, word, fileIcon, portrait, scannerFace };
})();
