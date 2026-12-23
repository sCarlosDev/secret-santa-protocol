(() => {
  'use strict';
  const cfg = MISSION;
  const { ui, tests, timing } = cfg;
  const { icon } = Art;
  const $ = selector => document.querySelector(selector);
  const scene = $('#scene');
  const pad = number => String(number).padStart(2, '0');
  const pause = ms => new Promise(resolve => setTimeout(resolve, FX.reduced.matches ? 0 : ms));
  const escape = value => String(value).replace(/[&<>"']/g, c =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const rich = text => escape(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const paragraphs = texts => texts.map(text => `<p>${rich(text)}</p>`).join('');
  const readLabel = () => `<div class="read-label meta">${icon('voice',18)}${ui.read}</div>`;
  const cta = (action, label, symbol) => `<button type="button" class="primary" data-action="${action}">
    ${icon(symbol,24)}<span>${label}</span>${icon('arrows',23)}</button>`;
  const corners = '<i class="bracket tl"></i><i class="bracket tr"></i><i class="bracket bl"></i><i class="bracket br"></i>';
  const badge = '<img class="shield" alt="" width="42" height="46" src="./favicon.svg">';
  const initialState = () => ({
    screen:'boot', completed:0, evidence:[], hints:new Set(), errors:0,
    sound:false, busy:false, guardUntil:0
  });
  let state = initialState();
  const play = name => { if (state.sound) FX.play(name); };

  function show(screen, html) {
    state.screen = screen;
    document.body.dataset.screen = screen;
    scene.innerHTML = html;
    scene.focus({preventScroll:true});
    window.scrollTo(0,0);
    state.guardUntil = performance.now() + timing.guard;
  }

  function frame() {
    $('#masthead').innerHTML = `
      <div class="brand">${badge}<b>SCIA</b><span class="agency meta">${ui.agency}</span>
        <span class="protocol meta">${ui.protocol} <i>//</i> ${ui.subtitle}</span>
      </div>
      <div class="status meta"><i class="pulse"></i>${ui.secure}</div>
      <button id="sound" type="button"></button>`;
    $('#footer').innerHTML = `
      <span>${icon('pin',15)} NORTH POLE <i>//</i> 90°00′00″ N</span>
      <div class="barcode" aria-hidden="true"></div>
      <span>${icon('calendar',15)} ${cfg.date}</span>`;
    const sound = $('#sound');
    const sync = () => {
      sound.innerHTML = icon(state.sound ? 'sound' : 'muted',21);
      sound.setAttribute('aria-pressed',String(state.sound));
      const label = sound.disabled ? ui.noSound : state.sound ? ui.soundOff : ui.soundOn;
      sound.setAttribute('aria-label',label);
      sound.title = label;
    };
    sync();
    sound.addEventListener('click', () => {
      if (state.sound) {
        FX.silence();
        state.sound = false;
      } else {
        state.sound = FX.enableAudio();
        if (!state.sound) sound.disabled = true;
        else play('start');
      }
      sync();
    });
  }

  async function boot() {
    frame();
    show('boot', `<section class="boot" style="--boot:${timing.boot}ms">
      ${badge}<b>SCIA</b><div class="load-track"></div>
      <div class="boot-lines">${cfg.boot.map((line,i)=>`<div style="--delay:${timing.boot*i/(cfg.boot.length+1)}ms"><i>›</i> ${line}</div>`).join('')}</div>
    </section>`);
    await pause(timing.boot);
    welcome();
  }

  function welcome() {
    const {greeting,briefing,rule,remark} = cfg.welcome;
    show('welcome', `
      <section class="welcome enter">
        <div class="mast-title">
          <div class="case meta"><i class="slashes"></i>${ui.file} <b>${cfg.caseId}</b></div>
          <h1 class="wordmark" aria-label="${ui.protocol}">
            ${Art.word('SECRET')}${Art.word('SANTA')}
          </h1>
          <div class="subtitle">${ui.subtitle}</div>
        </div>
        <div class="instrument">
          <div class="radar" aria-hidden="true">
            <div class="sweep"></div>
            <canvas class="dial"></canvas>
            <div class="floating"><canvas class="parcel"></canvas></div>
            <div class="scan-target">${corners}<div class="beam"></div></div>
            <span class="readout left">SCN <i>//</i> 01</span>
            <span class="readout right">XMAS.26</span>
          </div>
          <dl class="telemetry">
            <div><dt>${ui.suspects}</dt><dd>${icon('people')}${pad(cfg.suspects.length)}</dd></div>
            <div><dt>${ui.identity}</dt><dd>${icon('lock',17)}${ui.classified}</dd></div>
            <div><dt>${ui.level}</dt><dd>${icon('tree',19)}${ui.threat}</dd></div>
          </dl>
        </div>
        <div class="briefing">
          ${readLabel()}
          <h2>${greeting} <em>${escape(cfg.agent)}</em>.</h2>
          <p>${briefing.map(rich).join(' ')}</p>
          <p>${rich(rule)}</p>
          <p class="remark">${rich(remark)}</p>
          ${cta('start',ui.start,'finger')}
        </div>
      </section>`);
    FX.radar($('.dial'));
    FX.hologram($('.parcel'));
  }

  function progress() {
    const n = Math.min(tests.length,state.completed + Number(state.screen !== 'solved'));
    const pct = Math.round(100 * state.completed / tests.length);
    return `<div class="progress meta">
      <div class="phase"><strong>${ui.test} ${pad(n)}</strong><span> / ${pad(tests.length)}</span></div>
      <div class="track" role="progressbar" aria-label="${ui.progress}" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
        <div style="--pct:${pct}%;--from:${state.screen === 'solved' || state.screen === 'final' ? pct-25 : pct}%"></div>
      </div>
      <b class="pct">${pct}%</b><span class="collected">${icon('folderCheck',17)}${ui.evidence} <b>${state.evidence.length}/3</b></span>
    </div>`;
  }

  function panelHeader(symbol, label, end) {
    return `<div class="panel-top meta">${icon(symbol,18)}${label}<span>${end}</span></div>`;
  }
  function options(test, render) {
    return `<div class="options">${test.choices.map((choice,i) => `
      <button class="choice" type="button" data-choice="${i}" aria-label="${escape(choice)}">
        ${render(escape(choice),i)}
      </button>`).join('')}</div>`;
  }
  function reference(test) {
    return [...test.answer.toUpperCase()].map(letter => ({
      letter, value:pad(test.alphabet.indexOf(letter)+1)
    }));
  }
  function waveform() {
    const bars = Array.from({length:95}, (_,i)=>{
      const h = Math.round(3+30*Math.abs(Math.sin(i*.25)*Math.sin(i*3.73)*Math.cos(i*.079)));
      return `<path style="--i:${i}" d="M${i*4} ${-h}v${2*h}"/>`;
    });
    return `<svg class="wave" viewBox="-1 -34 378 68" preserveAspectRatio="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${bars.join('')}</svg>`;
  }

  const puzzles = {
    files: test => `<div class="explorer panel">
      ${panelHeader('folder',ui.folder,'05')}
      <div class="path">SCIA:&#92; <i>›</i> ${cfg.caseId} <i>›</i> FILES <span>${icon('lock',15)}</span></div>
      ${options(test, name => `${Art.fileIcon(name.split('.').pop())}<span>${name.replaceAll('_','_<wbr>')}</span>${icon('arrow',18)}`)}
      <div class="command" aria-hidden="true"><i>&gt;_</i> <span>AWAITING INPUT</span><b></b></div>
    </div>`,
    signal: test => {
      const reversed = [...test.answer].reverse();
      return `<div class="receiver panel">
        ${panelHeader('signal',ui.signal,'RX / 02')}
        <div class="scope">${waveform()}
          <div class="letters" aria-label="${reversed.join(' ')}">${reversed.map((l,i) => `<span aria-hidden="true" style="--i:${i}">${l}</span>`).join('')}</div>
          <div class="link-status"><i class="pulse"></i><span>RX · 24.12 MHz</span></div>
        </div>
      </div>${options(test,(name,i)=>`<small>0${i+1}</small>${name}${icon('arrow')}`)}`;
    },
    links: test => `<div class="network panel">
      <div class="nodes" aria-hidden="true"><div>${Art.portrait(0)}</div><i></i>${icon('link',27)}<i></i><div>${Art.portrait(1)}</div></div>
      <div class="cipher">${reference(test).map(({value})=>`<b>${value}</b>`).join('<i>—</i>')}</div>
      <div class="alphabet-label meta">${ui.alphabet}</div>
      <div class="alphabet">${[...test.alphabet].map((l,i)=>`<span>${l}<small>${i+1}</small></span>`).join('')}</div>
    </div>${options(test,name => `${icon('person',18)}${name}`)}`,
    suspects: test => `<div class="database">
      ${panelHeader('scan',ui.database,pad(test.choices.length))}
      ${options(test,(name,i) => `<div class="mug" aria-hidden="true"><small>${pad(i+1)}</small>${Art.portrait(i)}<div class="beam"></div></div>
      <span>${name}</span>`)}
    </div>`
  };

  function testScreen() {
    const test = tests[state.completed];
    state.screen = 'test';
    const facts = test.type === 'suspects' ? `<ul class="facts">${state.evidence.map(item =>
      `<li>${icon(item.icon)}${escape(item.summary)}</li>`).join('')}</ul>` : '';
    show('test', `<section class="investigation ${test.type} enter">
      ${progress()}
      <div class="mission-grid">
        <div class="instructions">
          <h1>${escape(test.title)}</h1>${readLabel()}
          ${paragraphs(test.prompt)}
          ${facts}
        </div>
        <div class="puzzle">${puzzles[test.type](test)}</div>
        <div class="assistance">
          <button type="button" class="secondary hint" data-action="hint">${icon('help',19)}${ui.hint}</button>
          <div id="feedback" aria-live="polite" aria-atomic="true"></div>
        </div>
      </div>
    </section>`);
  }

  function feedback(kind, content) {
    const box = $('#feedback');
    box.className = kind;
    box.innerHTML = `<div class="feedback-body">${readLabel()}${content}</div>`;
    // Desplaza sólo lo necesario para que el mensaje quede legible y permanezca visible.
    requestAnimationFrame(()=>{
      if(!box.isConnected) return;
      const rect = box.getBoundingClientRect();
      if (rect.bottom > innerHeight || rect.top < 0) {
        box.scrollIntoView({block:'nearest',behavior:FX.reduced.matches?'auto':'smooth'});
      }
    });
  }

  function requestHint(test) {
    state.hints.add(state.completed);
    play('hint');
    $('.choice.suggested')?.classList.remove('suggested');
    const correct = test.choices.indexOf(test.answer);
    $(`[data-choice="${correct}"]`).classList.add('suggested');
    let body;
    if (test.type === 'links') {
      const translation = reference(test).map(({value,letter},i)=>
        `<b style="--i:${i}">${value} = ${letter}</b>`).join('');
      body = `${paragraphs([test.help[0]])}<div class="decode">${translation}</div>
        <div class="decoded">${escape(test.answer.toUpperCase())}</div>${paragraphs(test.help.slice(1))}`;
    } else body = paragraphs(test.help);
    feedback('help',body);
  }

  async function choose(button,test) {
    const index = Number(button.dataset.choice);
    const choice = test.choices[index];
    $('.rejected')?.classList.remove('rejected');
    if (choice !== test.answer) {
      if (test.type === 'suspects') {
        button.classList.add('analyzing');
        play('scan');
        await pause(timing.errorScan);
        button.classList.remove('analyzing');
      }
      state.errors++;
      button.classList.add('rejected');
      play('error');
      feedback('error', `<p>${rich(test.errors[choice])}</p><small>${icon('reset',14)} ${ui.retry}</small>`);
      return;
    }
    button.classList.add('accepted');
    if (test.type === 'suspects') return reveal();
    play('success');
    const puzzle = $('.puzzle');
    puzzle.classList.add('success');
    if (test.type === 'files') {
      $('.command span').textContent = 'RUN ' + choice;
      await pause(timing.execute);
    }
    if (test.type === 'signal') {
      await pause(timing.reverse*.53);
      $('.link-status span').textContent = 'REMOTE CONNECTION: ACTIVE';
      await pause(timing.reverse*.47);
    }
    if (test.type === 'links') await pause(timing.link);
    state.completed++;
    state.evidence.push(test);
    solved(test);
  }

  function solved(test) {
    state.screen = 'solved';
    const finalTest = state.completed === tests.length-1;
    show('solved',`<section class="investigation enter">
      ${progress()}
      <div class="evidence">
        <div class="unlock-round">${icon('unlock',50)}</div>
        <h1>${ui.clue} ${pad(state.completed)} <em>${ui.unlocked}</em></h1>
        <div class="evidence-card panel">
          ${corners}${readLabel()}<p>${rich(test.finding)}</p>
          ${test.extra ? `<p class="extra">${rich(test.extra)}</p>` : ''}
        </div>
        <div class="logs">${test.logs.map(log=>`<span>${icon('check',15)}${log}</span>`).join('')}</div>
        ${cta('next',finalTest ? ui.identify : ui.next, finalTest ? 'scan' : 'target')}
      </div>
    </section>`);
  }

  async function reveal() {
    play('scan');
    show('scan', `<section class="verification">
      <div class="biometric">${Art.scannerFace()}<div class="beam"></div></div>
      <div class="match meta">${ui.comparison}<b>0%</b></div>
      <div class="track"><div></div></div>
      <div class="logs">${cfg.scan.map(log=>`<span>${icon('check',15)}${log}</span>`).join('')}</div>
    </section>`);
    const value = $('.match b'), bar = $('.track div');
    const logs = [...scene.querySelectorAll('.logs span')];
    const start = performance.now();
    const duration = FX.reduced.matches ? 0 : timing.reveal;
    await new Promise(resolve => {
      function tick(now) {
        const t = duration ? Math.min(1,Math.max(0,(now-start)/duration)) : 1;
        const percent = Math.min(100, Math.floor(100*t/.67));
        value.textContent = percent+'%';
        bar.style.width = percent+'%';
        logs.forEach((row,i)=>row.classList.toggle('on', t >= [0,.23,.67,.74,.81,.89][i]));
        if(t < 1) requestAnimationFrame(tick);
        else resolve();
      }
      requestAnimationFrame(tick);
    });
    state.completed++;
    finalScreen();
  }

  function finalScreen() {
    const {profile,report,letter} = cfg;
    const [rank,review] = report.ranks[state.hints.size];
    state.screen = 'final';
    show('final',`<section class="investigation finale enter">
      ${progress()}
      <div class="confirmed meta">${icon('check',20)}${profile.confirmed}</div>
      <h1>${escape(cfg.friend)}</h1>
      <div class="final-grid">
        <div class="dossier panel">
          ${panelHeader('unlock',profile.stamp,cfg.caseId)}
          <div class="profile">
            <div class="photo">${Art.portrait(0)}${corners}</div>
            <dl>${profile.fields.map(([label,field])=>`<div><dt>${escape(label)}</dt><dd>${escape(field)}</dd></div>`).join('')}</dl>
          </div>
          <div class="file-end meta"><i class="barcode"></i>${icon('gift',16)}${ui.completed}</div>
        </div>
        <section class="report panel">
          ${panelHeader('star',report.title,icon('check',17))}
          <dl>
            <div><dt>${report.tests}</dt><dd>${state.completed}/${tests.length}</dd></div>
            <div><dt>${report.hints}</dt><dd id="total-hints">${state.hints.size}</dd></div>
            <div><dt>${report.errors}</dt><dd id="total-errors">${state.errors}</dd></div>
          </dl>
          ${readLabel()}<h2>${escape(rank)}</h2><p>${escape(review)}</p>
        </section>
        <section class="letter panel">
          ${panelHeader('mail',letter.title,cfg.date)}
          ${readLabel()}${paragraphs(letter.paragraphs)}
          <span class="signature">${escape(cfg.friend)}</span>
        </section>
      </div>
      <div class="look">${icon('video',34)}<h2>${escape(letter.instruction)}</h2><p>${escape(letter.reaction)}</p></div>
      <div class="complete">${icon('gift',29)}<div><strong>${ui.completed}</strong><span>${ui.gift}</span></div></div>
      <button type="button" data-action="reset" class="secondary reset">${icon('reset',17)}${ui.replay}</button>
    </section>`);
    if (cfg.photo) {
      const target = $('.photo');
      const img = new Image();
      img.alt = cfg.friend;
      img.style.objectPosition = cfg.photoPosition;
      img.onload = () => target.querySelector('.portrait').replaceWith(img);
      img.src = cfg.photo;
    }
    play('reveal');
    FX.celebrate(timing.confetti);
  }

  // El bloqueo se mantiene durante la animación y protege también la pantalla
  // que aparece bajo el dedo al terminar. No limita los intentos del jugador.
  scene.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || state.busy || performance.now() < state.guardUntil) return;
    state.busy = true;
    scene.setAttribute('aria-busy','true');
    try {
      if (button.dataset.choice !== undefined) {
        await choose(button,tests[state.completed]);
      } else switch (button.dataset.action) {
        case 'start': play('start'); testScreen(); break;
        case 'hint': requestHint(tests[state.completed]); break;
        case 'next': play('start'); testScreen(); break;
        case 'reset':
          FX.silence();
          $('.confetti')?.remove();
          state = initialState();
          await boot();
          break;
      }
    } finally {
      state.busy = false;
      state.guardUntil = performance.now()+timing.guard;
      scene.removeAttribute('aria-busy');
    }
  });

  FX.space();
  boot();
})();
