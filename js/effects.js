const FX = (() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tau = Math.PI * 2;
  const green = '#33ffb6';

  // Semilla fija para que el campo de puntos sea estable al reiniciar.
  function randomSource(seed) {
    return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  }
  function space() {
    const rand = randomSource(2426);
    document.querySelector('.atmosphere').innerHTML = Array.from({length: 68}, (_, i) =>
      `<i style="left:${rand()*100}%;top:${rand()*100}%;--s:${1+rand()*1.8}px;--d:-${rand()*8}s;--a:${.15+rand()*.65}" class="${i%11 === 0 ? 'spark' : ''}"></i>`).join('');
  }

  function drawing(canvas, w, h) {
    const scale = Math.min(2.5, Math.max(1.5, window.devicePixelRatio || 1));
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    const ctx = canvas.getContext('2d');
    ctx.scale(scale, scale);
    return ctx;
  }
  function glow(ctx, x, y, radius, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,255,170,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x-radius, y-radius, radius*2, radius*2);
  }

  function radar(canvas) {
    const c = drawing(canvas, 640, 570);
    c.translate(320, 277);
    const rand = randomSource(1806);
    const point = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
    const arc = (r, start, end, opacity, width = 1, dash = []) => {
      c.beginPath();
      c.setLineDash(dash);
      c.arc(0, 0, r, (start-90)*tau/360, (end-90)*tau/360);
      c.strokeStyle = `rgba(51,255,182,${opacity})`;
      c.lineWidth = width;
      c.stroke();
      c.setLineDash([]);
    };
    function line(a,b,opacity,width=1) {
      c.beginPath();
      c.moveTo(...a);
      c.lineTo(...b);
      c.lineWidth = width;
      c.strokeStyle = `rgba(78,255,200,${opacity})`;
      c.stroke();
    }
    glow(c, 0, 8, 290, '#00e89d2b');
    for (let i=0; i<270; i++) {
      const [x,y] = point(65 + rand()*244, rand()*tau);
      c.fillStyle = `rgba(114,255,217,${rand()*.8})`;
      const r = rand()*2.2;
      c.fillRect(x, y, r, r);
    }
    for (let i=0;i<8;i++) {
      c.setLineDash([3,5]);
      line(point(129,i*tau/8),point(i%2 ? 288 : 272,i*tau/8),.32);
      c.setLineDash([]);
    }
    [113,158,195,222,244,263].forEach((radius,i) => arc(radius,0,360,[.16,.22,.33,.23,.47,.3][i],1, i === 3 || i === 0 ? [4,6] : []));
    for (let i=0;i<240;i++) {
      const a = i*tau/240;
      const len = i%20 === 0 ? 14 : i%5 === 0 ? 8 : 3.5;
      line(point(248,a),point(248+len,a), i%5 ? .47 : .95,i%5 ? 1 : 1.65);
      if (i%2 === 0) line(point(188,a),point(i%10 === 0 ? 179 : 184,a),.4);
    }
    for (let i=0;i<4;i++) {
      const a = i*90;
      arc(240, a+10,a+34,.75,2);
      arc(240, a+34,a+41,.5,2,[2,3]);
      arc(240, a+52,a+75,.24,5);
      arc(268, a+56,a+74,.76,1.8);
      arc(209, a+17,a+44,.6,1);
      arc(209, a+60,a+72,.8,4,[1.5,3]);
      arc(216, a+47,a+76,.35,1);
      c.rotate(tau/4);
      line([-26,-273],[26,-273],.32);
      c.fillStyle = green;
      c.fill(new Path2D('M-6-274 H6 L0-266Z'));
      c.font = '10px monospace';
      c.textAlign = 'center';
      c.fillStyle = '#7ce9cd';
      c.fillText(String((a+90)%360).padStart(3, '0') + '°', 0, -227);
    }
    for (const [radius, angle] of [[244,46],[222,302],[195,246],[208,117],[244,220],[264,334],[158,64],[194,27]]) {
      const [x,y] = point(radius, angle*tau/360);
      glow(c,x,y,16,'#00ff9ec7');
      c.beginPath(); c.arc(x,y,3.7,0,tau); c.fillStyle = '#9bffe0'; c.fill();
      if (radius === 244) {
        c.beginPath(); c.arc(x,y,7.5,0,tau); c.strokeStyle=green; c.stroke();
      }
    }
    c.save();
    c.scale(1,.17);
    c.translate(0,1100);
    glow(c,0,0,165,'#10ffb564');
    for (let i=0;i<5;i++) arc(82+i*16,0,360,.7-i*.1,1+i*.7,i%2 ? [3,5] : []);
    c.restore();
  }

  // Proyección ortográfica de la caja. Cada superficie se dibuja en
  // coordenadas locales, incluida la retícula que se pliega sobre la tapa.
  function hologram(canvas) {
    const c = drawing(canvas, 440, 440);
    c.translate(220,256);
    const rand = randomSource(777);
    const cos = .835, sin = .55;
    const project = ([x,y,z]) => [cos*x-sin*z, .34*(sin*x+cos*z)-.94*y];
    const blend = (a,b,t) => a.map((v,i)=>v+(b[i]-v)*t);
    function poly(points, fill, stroke, weight=1) {
      c.beginPath();
      points.forEach(([x,y])=>c.lineTo(x,y));
      if (points.length>2 && points.length<=4) c.closePath();
      if (fill) { c.fillStyle = fill; c.fill(); }
      if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke(); }
    }
    function surface(corners, type, cols, rows, light) {
      const [a,b,d,e] = corners.map(project);
      const uv = (u,v) => blend(blend(a,b,u),blend(e,d,u),v);
      const rect = (u,v,x,y) => [uv(u,v),uv(x,v),uv(x,y),uv(u,y)];
      const grad = c.createLinearGradient(...a,...d);
      grad.addColorStop(0, light ? '#067e61' : '#04564d');
      grad.addColorStop(.22, light ? '#034f46' : '#022c30');
      grad.addColorStop(.7, light ? '#063932' : '#013635');
      grad.addColorStop(1,'#099065');
      poly([a,b,d,e], grad);
      for (let i=1;i<cols;i++) {
        const u = i/cols;
        poly([uv(u,0),uv(u,1)],null,i%4 ? '#20ffb149' : '#40ffbd84',.72);
      }
      for (let j=1;j<rows;j++) {
        const v = j/rows;
        poly([uv(0,v),uv(1,v)],null,j%4 ? '#47ffba57' : '#28ffb985',.78);
      }
      for (let i=0;i<cols*rows*2;i++) {
        const u = rand(), v = rand();
        const [x,y] = uv(u,v);
        c.fillStyle = `rgba(94,255,206,${rand()*.66})`;
        const size = rand()*1.65;
        c.fillRect(x,y,size,size);
        if(i%34 === 0) poly(rect(u,v,Math.min(1,u+.04),Math.min(1,v+.035)), '#30ffb92a');
      }
      const bands = [false];
      if(type === 'top') bands.push(true);
      for (const rotate of bands) {
        const band = (u,v)=>rotate ? uv(v,u) : uv(u,v);
        const ribbon = c.createLinearGradient(...band(.388,0), ...band(.612,0));
        ribbon.addColorStop(0,'#52ffbfce');
        ribbon.addColorStop(.2,'#0af798b0');
        ribbon.addColorStop(.7,'#05de8f70');
        ribbon.addColorStop(1,'#31ffc1cb');
        poly([band(.39,0),band(.61,0),band(.61,1),band(.39,1)],ribbon,'#9bffdf',1.9);
        for(let i=1;i<17;i++) {
          const u = .39 + i*.22/17;
          poly([band(u,0), band(u,1)],null,i%3 ? '#9dffe882' : '#06a779ad',.68);
        }
      }
      poly([a,b,d,e],null,'#81ffdb',2.1);
      poly(rect(.018,.021,.982,.979),null,'#29ffb6cc',1);
      if(type === 'lid') poly(rect(0,.82,1,1),'#0a5349c4','#51ffc8',1.1);
    }
    const box = (r,top,bottom,type,rows) => {
      surface([[-r,top,r],[r,top,r],[r,bottom,r],[-r,bottom,r]],type,24,rows,true);
      surface([[r,top,r],[r,top,-r],[r,bottom,-r],[r,bottom,r]],type,24,rows,false);
    };
    c.lineJoin = 'round';
    box(104,63,-82,'box',18);
    box(112,100,62,'lid',5);
    surface([[-112,100,-112],[112,100,-112],[112,100,112],[-112,100,112]],'top',24,24,true);

    // Dos bandas curvadas por cada lazada, trazadas entre curvas de Bézier.
    const curve = (p,t) => {
      const q = 1-t;
      return [0,1].map(i=>q*q*q*p[0][i]+3*q*q*t*p[1][i]+3*q*t*t*p[2][i]+t*t*t*p[3][i]);
    };
    function silk(a, b, dark=false) {
      const uv = (u,v) => blend(curve(a,u),curve(b,u),v);
      for (let j=0;j<52;j++) {
        const u = j/52, v = (j+1)/52;
        const alpha = dark ? .19 : .38+.24*Math.cos((u-.61)*8);
        const points=[uv(u,0),uv(v,0),uv(v,1),uv(u,1)];
        poly(points,'#02493f','#02493f',1);
        poly(points,`rgba(17,255,158,${alpha})`,'#6dffcc58',.55);
      }
      for (let i=0;i<=12;i++) {
        const edge = i === 0 || i === 12;
        poly(Array.from({length:53},(_,k)=>uv(k/52,i/12)),null,edge ? '#a3ffdd' : '#62ffc68f',edge ? 2 : .8);
      }
    }
    // Extremos sueltos.
    silk([[-5,-102],[-55,-130],[-103,-136],[-124,-69]],[[6,-95],[-28,-101],[-78,-109],[-90,-58]]);
    silk([[5,-102],[57,-141],[86,-96],[113,-101]],[[0,-91],[49,-119],[81,-66],[104,-77]]);
    // Interior y exterior de las dos lazadas.
    silk([[-86,-154],[-117,-99],[-46,-82],[0,-98]],[[-60,-171],[-88,-110],[-32,-116],[0,-115]],true);
    silk([[88,-139],[118,-90],[41,-85],[0,-100]],[[62,-160],[85,-111],[28,-112],[0,-116]],true);
    silk([[-7,-100],[-22,-134],[-72,-193],[-92,-144]],[[13,-111],[-5,-162],[-46,-205],[-70,-161]]);
    silk([[9,-96],[38,-129],[80,-168],[96,-126]],[[-4,-107],[22,-152],[61,-190],[78,-149]]);
    silk([[-18,-106],[-17,-124],[8,-126],[16,-112]],[[-17,-92],[-15,-106],[12,-110],[15,-96]]);
    glow(c,0,-103,29,'#80ffe47a');
    c.globalCompositeOperation = 'lighter';
    for (const p of [[-112,100,112],[112,100,112],[112,100,-112],[104,-82,104],[-104,-82,104],[104,-82,-104],[112,62,112]]) {
      const [x,y] = project(p);
      glow(c,x,y,16,'#1affbcba');
      poly([[x-12,y],[x+12,y]],null,'#ceffdaac',.7);
      poly([[x,y-9],[x,y+9]],null,'#ceffdaac',.7);
    }
    c.resetTransform();
    c.globalAlpha = .38;
    c.filter = 'blur(6px)';
    c.drawImage(canvas,0,0);
  }

  function celebrate(duration) {
    if (reduced.matches) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.append(canvas);
    const w=innerWidth, h=innerHeight;
    const ctx = drawing(canvas,w,h);
    const colors = ['#52ffc0','#fbce68','#e8f6ff','#04d590','#6adffa'];
    const particles = Array.from({length: Math.min(145, Math.ceil(w/4))}, (_,i) => {
      const side = i%2 ? 1 : -1;
      return { x:side>0 ? -.01*w : w*1.01, y:h*.56, speed:(.12+Math.random()*.54)*w*side,
        vy:-(.6+Math.random()*.95)*h, color:colors[i%5], r:Math.random()*6+3, phase:Math.random()*tau };
    });
    let last = performance.now();
    const start = last;
    function frame(now) {
      if(!canvas.isConnected) return;
      if(now-start>=duration || reduced.matches) { canvas.remove(); return; }
      const dt = Math.min(.055, (now-last)/1000);
      last = now;
      ctx.clearRect(0,0,w,h);
      for(const p of particles) {
        p.x += (p.speed+Math.sin(now*.004+p.phase)*35)*dt;
        p.y += p.vy*dt;
        p.speed *= Math.exp(-.72*dt);
        p.vy = Math.min(h*.42,p.vy+h*.98*dt);
        ctx.save();
        ctx.translate(p.x,p.y);
        ctx.rotate(now*.005+p.phase);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r/2,0,p.r,p.r*.64*Math.cos(p.phase+now*.009));
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  let audio;
  function enableAudio() {
    try {
      if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state !== 'running') audio.resume().catch(()=>{});
      return true;
    } catch { return false; }
  }
  const sounds = {
    start:[440,660], hint:[590,490], error:[230,165], scan:[480,560,630],
    success:[523,784,1046], reveal:[523,659,784,1046,1318,1568]
  };
  function play(name) {
    if (!audio || audio.state !== 'running') return;
    sounds[name].forEach((frequency,i)=>{
      const osc = audio.createOscillator(), gain = audio.createGain();
      const when = audio.currentTime+.095*i;
      osc.type = name === 'error' ? 'triangle' : 'sine';
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0,when);
      gain.gain.linearRampToValueAtTime(.052,when+.012);
      gain.gain.exponentialRampToValueAtTime(.0001,when+.23);
      osc.connect(gain).connect(audio.destination);
      osc.start(when);
      osc.stop(when+.25);
    });
  }
  function silence() {
    if (audio) audio.suspend().catch(()=>{});
  }
  return { reduced, space, radar, hologram, celebrate, enableAudio, play, silence };
})();
