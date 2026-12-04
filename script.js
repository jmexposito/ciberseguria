(() => {
  'use strict';
  const data = window.CIBERSEGURIA_CONTENT || { templates: [], chamulleando: [], caraB: [], latest: [] };
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const escapeHTML = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));

  const templateTrack = document.querySelector('#template-track');
  const templatePaperProfiles = [
    { rotation: -3.2, passed: -7.4, mark: '↳' },
    { rotation: 2.45, passed: 5.8, mark: '//' },
    { rotation: -1.65, passed: -5.1, mark: '!' },
    { rotation: 3.15, passed: 7.2, mark: '§' },
    { rotation: -2.7, passed: -6.4, mark: '→' },
    { rotation: 1.35, passed: 4.9, mark: 'LOG' },
    { rotation: -3.65, passed: -8.1, mark: 'v1' }
  ];
  if (templateTrack) {
    const templateNotes = ['definir antes de delegar', 'mapear fronteras', 'qué puede salir mal', 'datos bajo control', 'riesgo → control', 'cada decisión deja rastro', 'operar también es gobernar'];
    templateTrack.innerHTML = data.templates.map((item, index) => `
      <article class="template-card template-card-${index + 1} tilt-card" data-template-index="${index}">
        <div class="template-card-top"><span>${escapeHTML(item.number)} / ${escapeHTML(item.short)}</span><b>${escapeHTML(item.id)}</b></div>
        <div class="template-paper-mark template-paper-mark-${(index % 4) + 1}" aria-hidden="true"><i></i><span>${escapeHTML(templateNotes[index] || '')}</span><b>${escapeHTML(templatePaperProfiles[index]?.mark || '·')}</b></div>
        <h3>${escapeHTML(item.title)}</h3><small>${escapeHTML(item.description)}</small>
        <a class="template-link resource-button" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" data-resource="${escapeHTML(item.title)}" data-url="${escapeHTML(item.url)}">Abrir plantilla <span aria-hidden="true">↗</span></a>
      </article>`).join('');
  }

  const resourceItems = [...document.querySelectorAll('.resource-item')];
  const resourceToolKinds = [
    ['folder', 'DIR'], ['document', 'DOC'], ['utility', '//'], ['policy', 'POL'],
    ['checklist', 'CHK'], ['impact', 'AIA'], ['contract', '§'], ['dossier', 'IDX']
  ];
  resourceItems.forEach((item, index) => {
    const [kind, symbol] = resourceToolKinds[index % resourceToolKinds.length];
    item.classList.add(`resource-kind-${kind}`);
    item.dataset.toolSymbol = symbol;
    item.setAttribute('aria-posinset', String(index + 1));
    item.setAttribute('aria-setsize', String(resourceItems.length));
  });
  document.querySelectorAll('[data-resource-total]').forEach((total) => { total.textContent = total.closest('.resource-toolbox-status') ? String(resourceItems.length).padStart(2, '0') : String(resourceItems.length); });

  const chamulleandoGrid = document.querySelector('#chamulleando-grid');
  if (chamulleandoGrid) {
    chamulleandoGrid.innerHTML = data.chamulleando.map((post, index) => `
      <article class="cham-card cham-card-${index + 1} tilt-card">
        <a class="cham-image" href="${escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${escapeHTML(post.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a>
        <div class="cham-note"><span>Selección ${escapeHTML(post.number)}</span><time datetime="${escapeHTML(post.dateTime)}">${escapeHTML(post.date)}</time></div>
        <h3><a href="${escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(post.title)}</a></h3><p>${escapeHTML(post.description)}</p>
        <a class="cham-read" href="${escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer">Seguir la idea <span aria-hidden="true">↗</span></a>
      </article>`).join('');
  }

  const caraBStack = document.querySelector('#cara-b-stack');
  if (caraBStack) {
    const caraBProjects = data.caraB || [];
    const caraBGroup = document.querySelector('#cara-b-group');
    const caraBGroups = [...new Set(caraBProjects.map((project) => project.group).filter(Boolean))];
    if (caraBGroup && caraBGroups.length === 1) { caraBGroup.innerHTML = `${escapeHTML(caraBGroups[0])} <span aria-hidden="true">↘</span>`; caraBGroup.hidden = false; }
    caraBStack.innerHTML = caraBProjects.map((project, index) => {
      const ring = Math.floor(index / 6);
      const ringStart = ring * 6;
      const itemsInRing = Math.min(6, caraBProjects.length - ringStart);
      const slot = index - ringStart;
      const angle = (215 + slot * (360 / Math.max(1, itemsInRing)) + ring * 28) * Math.PI / 180;
      const radius = project.featured ? 250 : 295 + (slot % 2) * 25 + ring * 82;
      const single = caraBProjects.length === 1;
      const openX = single ? 0 : Math.cos(angle) * radius - (slot === 3 ? 180 : 0);
      const openY = single ? 0 : Math.sin(angle) * radius * 0.78 - (slot === 3 ? 70 : 0);
      const stackX = ((index % 3) - 1) * 13 + Math.floor(index / 3) * 7;
      const stackY = index * 9 - 10;
      const initialRotation = ((index * 19) % 23) - 11;
      const finalRotation = ((index * 29) % 19) - 9;
      const number = String(index + 1).padStart(2, '0');
      const statusClass = project.status === 'live' ? 'is-live' : project.status === 'experiment' ? 'is-experiment' : 'is-coming-soon';
      const previewImages = Array.isArray(project.images) ? project.images.slice(0, 6) : [];
      const art = previewImages.length
        ? `<div class="cara-b-preview" style="--preview-count:${previewImages.length}" aria-hidden="true">${previewImages.map((src, imageIndex) => `<img src="${escapeHTML(src)}" alt="" loading="lazy" decoding="async" style="--preview-index:${imageIndex}">`).join('')}<span class="cara-b-preview-tag">${escapeHTML(project.artLabel || 'Vista previa')}</span></div>`
        : project.featured
        ? `<div class="cara-b-live-art" aria-hidden="true"><span>${escapeHTML(project.artLabel || '90:00')}</span><div><i></i><i></i><i></i><i></i><i></i></div><b>▶</b></div>`
        : `<div class="cara-b-placeholder-art" aria-hidden="true"><span>${number}</span><i></i><i></i><b>${escapeHTML(project.type)}</b></div>`;
      if (project.format === 'disc') {
        const discId = escapeHTML(project.id);
        const discTitle = escapeHTML(project.title);
        const discPreview = previewImages.length ? `<div class="cara-b-preview" style="--preview-count:${previewImages.length}" aria-hidden="true">${previewImages.map((src, imageIndex) => `<img src="${escapeHTML(src)}" alt="" loading="lazy" decoding="async" style="--preview-index:${imageIndex}">`).join('')}<span class="cara-b-preview-tag">Vista previa</span></div>` : '';
        return `
        <div class="cara-b-positioner is-disc" data-cara-b-index="${index}" data-stack-x="${stackX}" data-stack-y="${stackY}" data-open-x="${openX.toFixed(2)}" data-open-y="${openY.toFixed(2)}" data-open-z="20" data-initial-rotation="-5" data-final-rotation="0" data-scale="1">
          <article class="cara-b-disc-object ${statusClass}" aria-labelledby="${discId}-title">
            <div class="cara-b-disc-stage">
              <button class="cara-b-disc" type="button" aria-pressed="false" aria-label="Disco de ${discTitle}. Arrástralo para girarlo y púlsalo para darle la vuelta.">
                <span class="cara-b-disc-body">
                  <span class="cara-b-disc-edge" style="--edge-z:.75" aria-hidden="true"></span><span class="cara-b-disc-edge" style="--edge-z:0" aria-hidden="true"></span><span class="cara-b-disc-edge" style="--edge-z:-.75" aria-hidden="true"></span>
                  <span class="cara-b-disc-face is-label" aria-hidden="true">
                    <img class="cara-b-disc-art" src="${escapeHTML(project.discArt)}" alt="" decoding="async" draggable="false">
                    <svg class="cara-b-disc-rim" viewBox="0 0 200 200"><defs><path id="${discId}-rim" d="M100,100 m-89,0 a89,89 0 1,1 178,0 a89,89 0 1,1 -178,0"/></defs><text><textPath href="#${discId}-rim">${escapeHTML(project.discRim || project.title)}</textPath></text></svg>
                    <span class="cara-b-disc-meta is-left">${escapeHTML(project.artLabel || '')}</span><span class="cara-b-disc-meta is-right">Disc 1</span>
                    <span class="cara-b-disc-title">${discTitle}</span>
                    <span class="cara-b-disc-hub"></span><span class="cara-b-disc-gloss"></span>
                  </span>
                  <span class="cara-b-disc-face is-data" aria-hidden="true"><span class="cara-b-disc-hub"><b>${discTitle} · Disc 1</b></span><span class="cara-b-disc-gloss"></span></span>
                </span>
              </button>
              <span class="cara-b-disc-shadow" aria-hidden="true"></span>
              <p class="cara-b-disc-hint" aria-hidden="true">Arrastra para girar · pulsa para darle la vuelta</p>
            </div>
            <div class="cara-b-disc-info">
              <p class="cara-b-disc-kicker"><span>${escapeHTML(project.type)}</span><b>Disc ${number}</b></p>
              ${discPreview}
              <h3 id="${discId}-title">${discTitle}</h3>
              <p class="cara-b-disc-copy">${escapeHTML(project.description)}</p>
              <div class="cara-b-object-actions"><span class="cara-b-state ${statusClass}">${escapeHTML(project.statusLabel)}</span><a class="cara-b-open" href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.actionLabel || 'Abrir proyecto')} <span aria-hidden="true">↗</span></a></div>
            </div>
          </article>
        </div>`;
      }
      const actionLabel = project.actionLabel ? project.actionLabel : project.featured ? 'Abrir 90 Minutos' : project.placeholder ? 'Abrir ejemplo' : 'Abrir proyecto';
      return `
        <div class="cara-b-positioner${project.featured ? ' is-featured' : ''}${previewImages.length ? ' has-preview' : ''}" data-cara-b-index="${index}" data-stack-x="${stackX}" data-stack-y="${stackY}" data-open-x="${openX.toFixed(2)}" data-open-y="${openY.toFixed(2)}" data-open-z="${20 + (index % 4) * 12}" data-initial-rotation="${initialRotation}" data-final-rotation="${finalRotation}" data-scale="${project.featured ? '1.08' : '1'}">
          <a class="cara-b-object cara-b-object-${(index % 4) + 1} ${statusClass}${project.featured ? ' is-featured' : ''}" href="${escapeHTML(project.url)}" target="_blank" rel="noopener noreferrer" aria-labelledby="${escapeHTML(project.id)}-title">
            <div class="cara-b-piece-top"><span>${escapeHTML(project.type)}</span><b>${project.placeholder ? 'PLACEHOLDER' : 'PROYECTO ACTIVO'} · ${number}</b></div>
            ${art}
            <div class="cara-b-object-copy"><h3 id="${escapeHTML(project.id)}-title">${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p><div class="cara-b-object-actions"><span class="cara-b-state ${statusClass}">${escapeHTML(project.statusLabel)}</span><span class="cara-b-open">${actionLabel} <span aria-hidden="true">↗</span></span></div></div>
          </a>
        </div>`;
    }).join('');
    caraBStack.querySelectorAll('.cara-b-disc').forEach((disc) => setupCaraBDisc(disc));
  }

  function setupCaraBDisc(disc) {
    const body = disc.querySelector('.cara-b-disc-body');
    const stage = disc.closest('.cara-b-disc-stage');
    if (!body || !stage) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const restX = -16;
    const state = { rx: restX, ry: -22, rz: 0, vx: 0, vy: 0, vz: 0, flip: 0, flipTarget: 0, dragging: false, moved: 0, hover: false, visible: false, frame: 0, last: 0, px: 0, py: 0 };
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const render = () => {
      body.style.transform = `rotateX(${state.rx.toFixed(2)}deg) rotateY(${(state.ry + state.flip).toFixed(2)}deg) rotateZ(${state.rz.toFixed(2)}deg)`;
      disc.style.setProperty('--disc-sheen', `${(state.ry * 2.4 + state.rx * 1.6 + state.rz * 0.5).toFixed(1)}deg`);
      stage.style.setProperty('--disc-shadow-scale', (0.78 + Math.abs(Math.cos(state.rx * Math.PI / 180)) * 0.22).toFixed(3));
    };
    const tick = (time) => {
      const step = state.last ? Math.min(3, (time - state.last) / 16.67) : 1;
      state.last = time;
      if (!state.dragging) {
        state.ry += state.vx * step;
        state.rx = clamp(state.rx + state.vy * step, -68, 68);
        state.vx *= Math.pow(0.93, step);
        state.vy *= Math.pow(0.93, step);
        if (Math.abs(state.vy) < 0.08) state.rx += (restX - state.rx) * 0.025 * step;
        if (!reduce.matches && !state.hover) state.rz += 0.2 * step;
      }
      state.rz += state.vz * step;
      state.vz *= Math.pow(0.95, step);
      state.flip += (state.flipTarget - state.flip) * Math.min(1, 0.13 * step);
      render();
      state.frame = state.visible ? window.requestAnimationFrame(tick) : 0;
      if (!state.frame) state.last = 0;
    };
    const wake = () => { if (!state.frame && state.visible) state.frame = window.requestAnimationFrame(tick); };
    const setGloss = (event) => {
      const rect = disc.getBoundingClientRect();
      disc.style.setProperty('--disc-gx', `${(((event.clientX - rect.left) / rect.width) * 100).toFixed(1)}%`);
      disc.style.setProperty('--disc-gy', `${(((event.clientY - rect.top) / rect.height) * 100).toFixed(1)}%`);
    };
    disc.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      state.dragging = true; state.moved = 0; state.px = event.clientX; state.py = event.clientY; state.vx = 0; state.vy = 0;
      disc.classList.add('is-dragging');
      try { disc.setPointerCapture(event.pointerId); } catch (error) { /* sin captura */ }
    });
    disc.addEventListener('pointermove', (event) => {
      setGloss(event);
      if (!state.dragging) return;
      const dx = event.clientX - state.px;
      const dy = event.clientY - state.py;
      state.px = event.clientX; state.py = event.clientY;
      state.moved += Math.abs(dx) + Math.abs(dy);
      state.ry += dx * 0.6; state.rx = clamp(state.rx - dy * 0.45, -68, 68);
      state.vx = dx * 0.6; state.vy = -dy * 0.45;
      render();
    });
    const release = () => { state.dragging = false; disc.classList.remove('is-dragging'); wake(); };
    disc.addEventListener('pointerup', release);
    disc.addEventListener('pointercancel', release);
    disc.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') state.hover = true; });
    disc.addEventListener('pointerleave', () => { state.hover = false; });
    disc.addEventListener('click', (event) => {
      if (state.moved > 6) { event.preventDefault(); state.moved = 0; return; }
      state.flipTarget += 180;
      if (!reduce.matches) state.vz = 9;
      const flipped = Math.round(state.flipTarget / 180) % 2 === 1;
      disc.classList.toggle('is-flipped', flipped);
      disc.setAttribute('aria-pressed', String(flipped));
      wake();
    });
    disc.addEventListener('keydown', (event) => {
      const moves = { ArrowLeft: [0, -18], ArrowRight: [0, 18], ArrowUp: [12, 0], ArrowDown: [-12, 0] };
      if (!moves[event.key]) return;
      event.preventDefault();
      state.rx = clamp(state.rx + moves[event.key][0], -68, 68);
      state.ry += moves[event.key][1];
      render();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => entries.forEach((entry) => { state.visible = entry.isIntersecting; wake(); }), { rootMargin: '120px' }).observe(stage);
    } else {
      state.visible = true; wake();
    }
    render();
  }

  setupDealer(data.dealer);

  function setupDealer(dealer) {
    const scene = document.querySelector('[data-dealer-scene]');
    const list = document.querySelector('#dealer-tees');
    const dialog = document.querySelector('#dealer-detail');
    if (!scene || !list || !dialog || !dealer || !Array.isArray(dealer.tees) || !dealer.tees.length) return;
    const tees = dealer.tees;
    const sizes = dealer.sizes || ['S', 'M', 'L', 'XL', 'XXL'];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchOnly = window.matchMedia('(hover: none)');
    const compactQuery = window.matchMedia('(max-width: 899px)');
    const world = scene.querySelector('.dealer-world');
    const zone = scene.querySelector('.dealer-zone');
    const pad = (value) => String(value).padStart(2, '0');
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const SIDE = 90;
    const SPACING = 80;
    const FIRST = 90;
    const STRIPS = 8;

    /* Tela: el frente es una cadena de tiras verticales que se doblan desde el centro */
    const clothHTML = (kind, tee, width, height) => {
      const tone = tee.color === 'white' ? 'white' : 'black';
      const strip = width / STRIPS;
      const half = STRIPS / 2;
      const slice = (offset) => `<span class="dealer-slice" style="left:${(1.5 - offset).toFixed(2)}px;width:${width}px;height:${height}px"><svg viewBox="0 0 300 340" aria-hidden="true"><use href="#dealer-tee-${kind}"/></svg>${kind === 'front' ? `<img class="dealer-print" src="${escapeHTML(tee.image)}" alt="" decoding="async">` : ''}<img class="dealer-light" src="dealer/tee-${kind}-${tone}.webp" alt="" decoding="async"><span class="dealer-fabric"></span></span>`;
      const panel = (offset) => `<span class="dealer-panel" style="--off:${(1.5 - offset).toFixed(2)}px">${slice(offset)}<span class="dealer-sshade"></span></span>`;
      let right = '';
      for (let j = STRIPS - 1; j >= half; j -= 1) right = `<span class="dealer-strip is-r" style="left:${j === half ? width / 2 : strip}px">${panel(j * strip)}${right}</span>`;
      let left = '';
      for (let j = 0; j < half; j += 1) left = `<span class="dealer-strip is-l" style="left:${j === half - 1 ? width / 2 - strip : -strip}px">${panel(j * strip)}${left}</span>`;
      return `<span class="dealer-cloth is-${kind}" style="--sw:${strip.toFixed(3)}px;--tw:${width}px;--th:${height}px">${left}${right}</span>`;
    };
    const chainOf = (cloth) => {
      const walk = (root) => { const out = []; let node = root; while (node) { out.push(node); node = node.querySelector(':scope > .dealer-strip'); } return out; };
      return { right: walk(cloth.querySelector(':scope > .dealer-strip.is-r')), left: walk(cloth.querySelector(':scope > .dealer-strip.is-l')) };
    };
    const shadeFor = (angle, white) => ((1 - Math.max(0, Math.cos(angle * Math.PI / 180))) * (white ? 0.55 : 0.38) + 0.03).toFixed(3);
    const bendChain = (chain, turn, bend, twist, white) => {
      let total = 0;
      chain.right.forEach((strip, j) => {
        const angle = (j === 0 ? bend * 0.5 : bend) + twist * (j + 1) * 0.32;
        total += angle;
        strip.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
        strip.style.setProperty('--sd', shadeFor(turn + total, white));
      });
      total = 0;
      chain.left.forEach((strip, j) => {
        const angle = -((j === 0 ? bend * 0.5 : bend) - twist * (j + 1) * 0.32);
        total += angle;
        strip.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
        strip.style.setProperty('--sd', shadeFor(turn + total, white));
      });
    };

    const TEE_W = 220;
    const TEE_H = 250;
    list.innerHTML = tees.map((tee, index) => `
      <li class="dealer-slot" style="--x:${FIRST + index * SPACING}px">
        <span class="dealer-mark" aria-hidden="true"></span>
        <span class="dealer-floor-shadow" aria-hidden="true"></span>
        <button type="button" class="dealer-tee${tee.color === 'white' ? ' is-white' : ''}" data-dealer-index="${index}" aria-label="Camiseta ${escapeHTML(tee.id)}: ${escapeHTML(tee.title)}. Ver detalle">
          <span class="dealer-body">
            ${clothHTML('front', tee, TEE_W, TEE_H)}
            <span class="dealer-profile"><svg viewBox="0 0 80 340" aria-hidden="true"><use href="#dealer-tee-profile"/></svg><img class="dealer-light" src="dealer/tee-side-${tee.color === 'white' ? 'white' : 'black'}.webp" alt="" decoding="async"><span class="dealer-fabric"></span></span>
          </span>
          <svg class="dealer-hanger-side" viewBox="0 0 24 76" aria-hidden="true"><use href="#dealer-hanger-profile"/></svg>
          <span class="dealer-price-tag" aria-hidden="true"><b>${escapeHTML(tee.id)}</b>Dona</span>
        </button>
      </li>`).join('');

    const buttons = [...list.querySelectorAll('.dealer-tee')];
    const marks = [...list.querySelectorAll('.dealer-mark')];
    const bodies = buttons.map((button) => button.querySelector('.dealer-body'));
    const floorShadows = [...list.querySelectorAll('.dealer-floor-shadow')];
    const chains = buttons.map((button) => chainOf(button.querySelector('.dealer-cloth')));
    const state = buttons.map((button, index) => ({
      white: button.classList.contains('is-white'),
      turn: SIDE, turnV: 0, push: 0, pushV: 0, lift: 0, liftV: 0, pz: 0, pzV: 0, zoom: 1, zoomV: 0,
      swing: 0, swingV: 0, tilt: 0, tiltV: 0, flutter: 0,
      bend: 6, bendV: 0, twist: 0, twistV: 0,
      phase: index * 1.7, side: SIDE + [-6, 3, -2, 5, -4, 2, -5, 4, -1][index % 9], x: FIRST + index * SPACING
    }));
    let hovered = -1;
    let focused = -1;
    let showcase = -1;
    let visible = false;
    let frame = 0;
    let last = 0;
    let pointer = null;
    let tiltX = 0;
    let tiltY = 0;
    let targetX = 0;
    let targetY = 0;

    const layout = () => {
      const compact = compactQuery.matches;
      scene.classList.toggle('is-compact', compact);
      const scale = Math.min(1, scene.clientWidth / (compact ? 960 : 1180));
      scene.style.setProperty('--dealer-scale', scale.toFixed(4));
      scene.style.setProperty('--dealer-height', `${Math.round((compact ? 430 : 560) * scale)}px`);
    };
    layout();
    window.addEventListener('resize', layout);
    if (compactQuery.addEventListener) compactQuery.addEventListener('change', layout);

    const spring = (item, key, target, k, damping, step) => {
      item[`${key}V`] += (k * (target - item[key]) - damping * item[`${key}V`]) * step;
      item[key] += item[`${key}V`] * step;
    };
    const currentActive = () => (hovered > -1 ? hovered : focused > -1 ? focused : showcase);
    const render = (item, index) => {
      buttons[index].style.transform = `translate3d(${item.push.toFixed(2)}px, ${item.lift.toFixed(2)}px, ${item.pz.toFixed(2)}px) scale(${item.zoom.toFixed(4)}) rotateZ(${item.swing.toFixed(2)}deg) rotateX(${item.tilt.toFixed(2)}deg) rotateY(${item.turn.toFixed(2)}deg)`;
      floorShadows[index].style.transform = `translate3d(${item.push.toFixed(2)}px, 0, ${(item.pz * 0.9).toFixed(2)}px) rotateX(90deg) scale(${(0.55 + 0.45 * Math.abs(Math.cos(item.turn * Math.PI / 180)) * item.zoom).toFixed(3)}, ${(0.9 + item.zoom * 0.1).toFixed(3)})`;
      floorShadows[index].style.opacity = (0.55 + (item.zoom - 1) * 1.2).toFixed(3);
      bodies[index].style.transform = `rotateX(${item.flutter.toFixed(2)}deg) rotateZ(${(item.flutter * -0.25).toFixed(2)}deg)`;
      const facing = Math.cos(item.turn * Math.PI / 180);
      buttons[index].style.setProperty('--face-o', clamp((facing - 0.1) / 0.3, 0, 1).toFixed(3));
      buttons[index].style.setProperty('--profile-o', clamp((0.85 - facing) / 0.3, 0, 1).toFixed(3));
      if (facing > 0.08) bendChain(chains[index], item.turn, item.bend, item.twist, item.white);
    };
    const tick = (time) => {
      const step = last ? Math.min(3, (time - last) / 16.67) : 1;
      last = time;
      const active = currentActive();
      const calm = reduce.matches;
      let busy = false;
      state.forEach((item, index) => {
        const isActive = index === active;
        const distance = active > -1 ? index - active : 0;
        const rawPush = active > -1 && distance !== 0 ? Math.sign(distance) * 108 * Math.pow(0.55, Math.abs(distance) - 1) : 0;
        const pushTarget = clamp(rawPush, 34 - item.x, 796 - item.x);
        if (calm) {
          Object.assign(item, { turn: isActive ? 0 : item.side, push: pushTarget, lift: isActive ? -10 : 0, pz: isActive ? 120 : 0, zoom: isActive ? 1.3 : 1, swing: 0, tilt: 0, flutter: 0, bend: 6, twist: 0 });
        } else {
          const before = item.push;
          spring(item, 'turn', isActive ? 0 : item.side, 0.045, 0.2, step);
          spring(item, 'push', pushTarget, 0.06, 0.26, step);
          spring(item, 'lift', isActive ? -10 : 0, 0.07, 0.3, step);
          spring(item, 'pz', isActive ? 120 : 0, 0.05, 0.26, step);
          spring(item, 'zoom', isActive ? 1.3 : 1, 0.05, 0.27, step);
          const knock = (item.push - before) * 0.05;
          const breeze = Math.sin(time / 1700 + item.phase) * 0.006 + Math.sin(time / 610 + item.phase * 2.3) * 0.003;
          item.swingV += (-0.022 * item.swing - 0.028 * item.swingV + breeze + knock) * step;
          item.swing = clamp(item.swing + item.swingV * step, -6, 6);
          if (Math.abs(item.swing) >= 6) item.swingV *= -0.4;
          item.tiltV += (-0.03 * item.tilt - 0.034 * item.tiltV + breeze * 0.8) * step;
          item.tilt = clamp(item.tilt + item.tiltV * step, -16, 16);
          spring(item, 'twist', clamp(-item.turnV * 1.9, -18, 18), 0.11, 0.16, step);
          item.bendV += (Math.abs(item.turnV) * 0.05 + Math.abs(item.swingV) * 0.04 + Math.sin(time / 900 + item.phase) * 0.004) * step;
          spring(item, 'bend', isActive ? 4.5 : 6, 0.05, 0.11, step);
          item.bend = clamp(item.bend, -4, 16);
          const flutterTarget = clamp(-(item.tiltV * 3.5 + item.swingV * 1.2 + item.turnV * 0.05), -7, 7);
          item.flutter += (flutterTarget - item.flutter) * Math.min(1, 0.12 * step);
        }
        render(item, index);
        if (Math.abs(item.turnV) + Math.abs(item.pushV) + Math.abs(item.swingV) + Math.abs(item.tiltV) + Math.abs(item.twistV) > 0.01) busy = true;
      });
      tiltX += (targetX - tiltX) * 0.06 * step;
      tiltY += (targetY - tiltY) * 0.06 * step;
      world.style.setProperty('--dealer-tilt-x', `${tiltX.toFixed(2)}deg`);
      world.style.setProperty('--dealer-tilt-y', `${tiltY.toFixed(2)}deg`);
      frame = visible && (busy || !calm) ? window.requestAnimationFrame(tick) : 0;
      if (!frame) last = 0;
    };
    const wake = () => { if (!frame && visible) frame = window.requestAnimationFrame(tick); };

    const markX = () => marks.map((mark) => { const rect = mark.getBoundingClientRect(); return rect.left + rect.width / 2; });
    const pick = (x, y) => {
      const area = zone.getBoundingClientRect();
      if (y < area.top - 10 || y > area.bottom || x < area.left - 40 || x > area.right + 40) return -1;
      const xs = markX();
      const gap = xs.length > 1 ? Math.abs(xs[1] - xs[0]) : 80;
      let best = -1;
      let bestDistance = Infinity;
      xs.forEach((value, index) => { const distance = Math.abs(value - x); if (distance < bestDistance) { bestDistance = distance; best = index; } });
      return bestDistance <= gap * 0.75 ? best : -1;
    };
    const brush = (x, y, dx, dy) => {
      if (reduce.matches) return;
      const area = zone.getBoundingClientRect();
      if (y < area.top || y > area.bottom) return;
      const xs = markX();
      const gap = xs.length > 1 ? Math.abs(xs[1] - xs[0]) : 80;
      xs.forEach((value, index) => {
        const distance = Math.abs(value - x);
        if (distance > gap * 0.9) return;
        const strength = 1 - distance / (gap * 0.9);
        state[index].swingV += clamp(dx * 0.01, -0.22, 0.22) * strength;
        state[index].tiltV += clamp(dy * 0.02 + Math.sign(dx || 1) * Math.min(Math.abs(dx), 30) * 0.018, -0.6, 0.6) * strength;
      });
    };

    scene.addEventListener('pointermove', (event) => {
      const rect = scene.getBoundingClientRect();
      if (!reduce.matches && !compactQuery.matches) {
        targetY = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
        targetX = ((event.clientY - rect.top) / rect.height - 0.5) * -4;
      }
      if (pointer) brush(event.clientX, event.clientY, event.clientX - pointer.x, event.clientY - pointer.y);
      pointer = { x: event.clientX, y: event.clientY };
      if (event.pointerType === 'mouse') {
        hovered = pick(event.clientX, event.clientY);
        scene.classList.toggle('is-pointing', hovered > -1);
      }
      wake();
    });
    scene.addEventListener('pointerleave', () => { pointer = null; targetX = 0; targetY = 0; hovered = -1; scene.classList.remove('is-pointing'); wake(); });
    scene.addEventListener('click', (event) => {
      let index = -1;
      if (event.detail === 0) {
        const own = event.target.closest && event.target.closest('.dealer-tee');
        index = own ? buttons.indexOf(own) : -1;
      } else {
        index = pick(event.clientX, event.clientY);
      }
      if (index > -1) openDetail(index, buttons[index]);
    });
    buttons.forEach((button, index) => {
      button.addEventListener('focus', () => { focused = index; wake(); });
      button.addEventListener('blur', () => { if (focused === index) focused = -1; wake(); });
    });

    let showcaseTimer = 0;
    const runShowcase = () => {
      window.clearInterval(showcaseTimer);
      if (!touchOnly.matches || !visible) { showcase = -1; return; }
      showcaseTimer = window.setInterval(() => { if (dialog.open) return; showcase = (showcase + 1) % buttons.length; wake(); }, 2800);
    };
    if ('IntersectionObserver' in window) {
      let greeted = false;
      new IntersectionObserver((entries) => entries.forEach((entry) => {
        visible = entry.isIntersecting;
        if (visible && !greeted && !reduce.matches) {
          greeted = true;
          state.forEach((item, index) => window.setTimeout(() => { item.swingV += 1.1; item.tiltV += 0.6; wake(); }, 160 + index * 110));
        }
        runShowcase();
        wake();
      }), { rootMargin: '80px' }).observe(scene);
    } else { visible = true; runShowcase(); wake(); }
    state.forEach(render);

    /* Detalle en primer plano */
    const nameField = dialog.querySelector('[data-dealer-name]');
    const numberField = dialog.querySelector('[data-dealer-number]');
    const totalField = dialog.querySelector('[data-dealer-total]');
    const sizesField = dialog.querySelector('[data-dealer-sizes]');
    const amountsField = dialog.querySelector('[data-dealer-amounts]');
    const amounts = Array.isArray(dealer.amounts) && dealer.amounts.length ? dealer.amounts : [20];
    let amount = amounts[0];
    const buy = dialog.querySelector('[data-dealer-buy]');
    const note = dialog.querySelector('[data-dealer-note]');
    const spin = dialog.querySelector('[data-dealer-spin]');
    const fly = dialog.querySelector('.dealer-detail-fly');
    const detailTee = dialog.querySelector('.dealer-detail-tee');
    const zoomBox = dialog.querySelector('[data-dealer-zoom]');
    const zoomImg = dialog.querySelector('[data-dealer-zoom-img]');
    const zoomNumber = dialog.querySelector('[data-dealer-zoom-number]');
    const zoomTitle = dialog.querySelector('[data-dealer-zoom-title]');
    const zoomOpen = () => !zoomBox.hidden;
    const fillZoom = () => {
      const tee = tees[current];
      zoomImg.src = tee.imageLarge || tee.image;
      zoomImg.alt = `Diseño de la camiseta ${tee.id}: ${tee.title}`;
      zoomNumber.textContent = tee.id;
      zoomTitle.textContent = tee.title;
    };
    const openZoom = () => {
      fillZoom();
      zoomBox.hidden = false;
      zoomBox.dataset.openedAt = String(performance.now());
      dialog.classList.add('is-zoomed');
      zoomBox.querySelector('[data-dealer-zoom-close]').focus({ preventScroll: true });
      if (!reduce.matches && zoomImg.animate) {
        const from = spin.getBoundingClientRect();
        const to = zoomImg.getBoundingClientRect();
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top + from.height * 0.36 - (to.top + to.height / 2);
        const scale = to.width ? Math.max(0.15, (from.width * 0.3) / to.width) : 0.3;
        zoomImg.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${scale.toFixed(3)})`, opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
        zoomBox.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      }
    };
    const closeZoom = () => {
      if (!zoomOpen()) return;
      zoomBox.hidden = true;
      dialog.classList.remove('is-zoomed');
      spin.focus({ preventScroll: true });
    };
    zoomBox.addEventListener('click', (event) => {
      if (performance.now() - Number(zoomBox.dataset.openedAt || 0) < 350) return;
      if (event.target.closest('[data-dealer-zoom-prev]')) { show(current - 1, -1); return; }
      if (event.target.closest('[data-dealer-zoom-next]')) { show(current + 1, 1); return; }
      closeZoom();
    });
    dialog.addEventListener('cancel', (event) => { if (zoomOpen()) { event.preventDefault(); closeZoom(); } });
    dialog.addEventListener('close', () => { zoomBox.hidden = true; dialog.classList.remove('is-zoomed'); });
    const detail = { turn: 0, turnV: 0, bend: 6, bendV: 0, twist: 0, twistV: 0, white: false, target: 0, chains: null, frame: 0, last: 0, dragging: null };
    let current = 0;
    let size = '';

    totalField.textContent = pad(tees.length);
    amountsField.innerHTML = amounts.map((value, index) => `<label class="dealer-size"><input type="radio" name="dealer-amount" value="${Number(value)}"${index === 0 ? ' checked' : ''}><span>${Number(value)} €</span></label>`).join('');
    sizesField.innerHTML = sizes.map((value) => `<label class="dealer-size"><input type="radio" name="dealer-size" value="${escapeHTML(value)}"><span>${escapeHTML(value)}</span></label>`).join('');

    const renderDetail = () => {
      detailTee.style.transform = `rotateY(${detail.turn.toFixed(2)}deg)`;
      if (!detail.chains) return;
      bendChain(detail.chains.front, detail.turn, detail.bend, detail.twist, detail.white);
      bendChain(detail.chains.back, detail.turn + 180, detail.bend, detail.twist, detail.white);
    };
    const detailTick = (time) => {
      const step = detail.last ? Math.min(3, (time - detail.last) / 16.67) : 1;
      detail.last = time;
      if (!detail.dragging) spring(detail, 'turn', detail.target, 0.05, 0.22, step);
      spring(detail, 'twist', clamp(-detail.turnV * 0.9, -9, 9), 0.1, 0.16, step);
      detail.bendV += Math.abs(detail.turnV) * 0.04 * step;
      spring(detail, 'bend', 6, 0.05, 0.11, step);
      detail.bend = clamp(detail.bend, -4, 16);
      renderDetail();
      const moving = detail.dragging || Math.abs(detail.turnV) + Math.abs(detail.twistV) + Math.abs(detail.bendV) > 0.004 || Math.abs(detail.turn - detail.target) > 0.05;
      detail.frame = dialog.open && moving && !reduce.matches ? window.requestAnimationFrame(detailTick) : 0;
      if (!detail.frame) detail.last = 0;
    };
    const wakeDetail = () => { if (!detail.frame && dialog.open && !reduce.matches) detail.frame = window.requestAnimationFrame(detailTick); };
    const buildDetail = (tee) => {
      const width = Math.round(Math.min(380, spin.clientWidth * 0.84) || 340);
      const height = Math.round(width * 340 / 300);
      detailTee.style.width = `${width}px`;
      detailTee.style.height = `${height}px`;
      detailTee.classList.toggle('is-white', tee.color === 'white');
      detailTee.innerHTML = `${clothHTML('front', tee, width, height)}<span class="dealer-detail-back">${clothHTML('back', tee, width, height)}</span>`;
      detail.chains = { front: chainOf(detailTee.querySelector('.dealer-cloth.is-front')), back: chainOf(detailTee.querySelector('.dealer-cloth.is-back')) };
      detail.white = tee.color === 'white';
      Object.assign(detail, { turn: 0, turnV: 0, target: 0, bend: 6, bendV: 0, twist: 0, twistV: 0 });
      renderDetail();
    };
    const updateBuy = () => {
      const tee = tees[current];
      if (!size) {
        buy.setAttribute('aria-disabled', 'true');
        buy.setAttribute('href', '#');
        note.textContent = 'Elige una talla para continuar. Se abrirá tu correo con la donación y la talla listas para enviar, y te responderé con cómo hacer la donación y los datos del envío.';
        return;
      }
      const subject = `Donación CibersegurIA - camiseta ${tee.id} - talla ${size}`;
      const body = `Hola:\n\nMe gustaría hacer una donación de ${amount} € para mejorar el contenido multimedia de CibersegurIA y recibir la camiseta exclusiva ${tee.id} («${tee.title}») en talla ${size}, con envío incluido.\n\n¿Me indicas cómo realizar la donación y qué datos necesitas para el envío?\n\nGracias.`;
      buy.setAttribute('href', `mailto:${dealer.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      buy.setAttribute('aria-disabled', 'false');
      note.textContent = `Donación de ${amount} € · camiseta ${tee.id} · talla ${size}. Se abrirá tu correo con todo listo para enviar; te responderé con cómo hacer la donación y los datos del envío.`;
    };
    const show = (index, swap) => {
      current = (index + tees.length) % tees.length;
      const tee = tees[current];
      nameField.textContent = tee.title;
      numberField.textContent = tee.id;
      buildDetail(tee);
      updateBuy();
      if (zoomOpen()) fillZoom();
      if (swap && !reduce.matches) { detail.turn = swap * -70; detail.turnV = swap * 4; wakeDetail(); }
    };
    const openDetail = (index, origin) => {
      if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
      show(index);
      if (!reduce.matches && origin && fly.animate) {
        const from = origin.querySelector('.dealer-body').getBoundingClientRect();
        const to = fly.getBoundingClientRect();
        const dx = from.left + from.width / 2 - (to.left + to.width / 2);
        const dy = from.top + from.height / 2 - (to.top + to.height / 2);
        fly.animate([
          { transform: `translate(${dx}px, ${dy}px) scale(${Math.max(0.2, from.height / to.height).toFixed(3)})` },
          { transform: 'translate(0, 0) scale(1.03)', offset: 0.72 },
          { transform: 'translate(0, 0) scale(1)' }
        ], { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
        detail.turn = state[index].turn; detail.turnV = -2; wakeDetail();
      }
    };

    sizesField.addEventListener('change', (event) => { size = event.target.value; updateBuy(); });
    amountsField.addEventListener('change', (event) => { amount = Number(event.target.value) || amounts[0]; updateBuy(); });
    buy.addEventListener('click', (event) => {
      if (buy.getAttribute('aria-disabled') === 'true') {
        event.preventDefault();
        note.textContent = 'Primero elige una talla.';
        sizesField.querySelector('input').focus();
      }
    });
    dialog.querySelector('[data-dealer-prev]').addEventListener('click', () => show(current - 1, -1));
    dialog.querySelector('[data-dealer-next]').addEventListener('click', () => show(current + 1, 1));
    dialog.querySelector('[data-dealer-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { if (buttons[current]) buttons[current].focus({ preventScroll: true }); });

    spin.addEventListener('pointerdown', (event) => {
      detail.dragging = { x: event.clientX, y: event.clientY, last: event.clientX, moved: 0, time: performance.now() };
      spin.classList.add('is-dragging');
      try { spin.setPointerCapture(event.pointerId); } catch (error) { /* sin captura */ }
      wakeDetail();
    });
    spin.addEventListener('pointermove', (event) => {
      if (!detail.dragging) return;
      const dx = event.clientX - detail.dragging.last;
      detail.dragging.last = event.clientX;
      detail.dragging.moved = Math.max(detail.dragging.moved, Math.abs(event.clientX - detail.dragging.x) + Math.abs(event.clientY - detail.dragging.y));
      detail.turn += dx * 0.6;
      detail.turnV = dx * 0.6;
      if (reduce.matches) renderDetail(); else wakeDetail();
    });
    const stopSpin = (event) => {
      if (!detail.dragging) return;
      const tap = event && event.type === 'pointerup' && detail.dragging.moved < 6 && performance.now() - detail.dragging.time < 600;
      detail.dragging = null;
      detail.tapped = tap;
      if (tap) { spin.classList.remove('is-dragging'); detail.turnV = 0; detail.target = Math.round(detail.turn / 180) * 180; wakeDetail(); return; }
      spin.classList.remove('is-dragging');
      detail.target = Math.round((detail.turn + detail.turnV * 6) / 180) * 180;
      if (reduce.matches) { detail.turn = detail.target; renderDetail(); } else wakeDetail();
    };
    spin.addEventListener('pointerup', stopSpin);
    spin.addEventListener('pointercancel', stopSpin);
    spin.addEventListener('click', () => { if (detail.tapped) { detail.tapped = false; openZoom(); } });
    spin.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openZoom(); }
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.target.closest('input')) return;
      if (event.key === 'ArrowRight') show(current + 1, 1);
      if (event.key === 'ArrowLeft') show(current - 1, -1);
    });
  }

  const latestGrid = document.querySelector('#latest-grid');
  if (latestGrid) {
    latestGrid.innerHTML = data.latest.map((post, index) => `
      <article class="latest-card latest-card-${index + 1} tilt-card" data-position="${String(index + 1).padStart(2, '0')}">
        <span class="latest-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        <a class="latest-image" href="${escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="${escapeHTML(post.image)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a>
        <div class="latest-copy"><time datetime="${escapeHTML(post.dateTime)}">${escapeHTML(post.date)}</time><h3><a href="${escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(post.title)}</a></h3><p>${escapeHTML(post.description)}</p><a class="latest-read" href="${escapeHTML(post.url)}" target="_blank" rel="noopener noreferrer" aria-label="Leer ${escapeHTML(post.title)} en Substack">↗</a></div>
      </article>`).join('');
  }

  document.querySelectorAll('img').forEach((image) => image.addEventListener('error', () => image.closest('.cham-image, .latest-image')?.classList.add('image-missing'), { once: true }));
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  if (menuButton && navigation) {
    const menuLabel = menuButton.querySelector('.sr-only');
    const setMenuState = (open, returnFocus = false) => {
      navigation.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
      if (menuLabel) menuLabel.textContent = open ? 'Cerrar navegación' : 'Abrir navegación';
      if (returnFocus) menuButton.focus();
    };
    menuButton.addEventListener('click', () => {
      setMenuState(!navigation.classList.contains('is-open'));
    });
    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuState(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navigation.classList.contains('is-open')) setMenuState(false, true);
    });
    window.addEventListener('resize', () => { if (window.innerWidth >= 900) setMenuState(false); });
  }

  const progress = document.createElement('div');
  progress.className = 'scroll-progress'; progress.setAttribute('aria-hidden', 'true'); document.body.prepend(progress);
  const chapters = [...document.querySelectorAll('.chapter[id]')];
  const railLinks = [...document.querySelectorAll('[data-rail-target]')];
  if ('IntersectionObserver' in window && chapters.length) {
    const chapterObserver = new IntersectionObserver((entries) => {
      const active = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      document.body.dataset.chapter = active.target.dataset.chapter || '';
      railLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.railTarget === active.target.id));
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.1, 0.5] });
    chapters.forEach((chapter) => chapterObserver.observe(chapter));
  }
  const agentsOpening = document.querySelector('.agents-opening');
  const agentsTitle = document.querySelector('.agents-title');
  const templateStory = document.querySelector('.template-story');
  const templateViewport = document.querySelector('.template-viewport');
  const templateProgress = document.querySelector('#template-progress');
  const templateCurrent = document.querySelector('#template-current');
  const templateCards = [...document.querySelectorAll('.template-card')];
  const resourceStory = document.querySelector('.resource-story');
  const resourceWorkspace = document.querySelector('.resource-workspace');
  const resourceList = document.querySelector('.resource-list');
  const resourceProgress = document.querySelector('#resource-progress');
  const resourceCurrent = document.querySelector('#resource-current');
  const resourceState = document.querySelector('#resource-state');
  const nullgenSection = document.querySelector('.nullgen');
  const nullgenContextNote = document.querySelector('.nullgen-context-note');
  const caraBStory = document.querySelector('.cara-b');
  const caraBTitle = document.querySelector('.cara-b-title');
  const caraBPositioners = [...document.querySelectorAll('.cara-b-positioner')];
  let frame = 0;
  const updateScroll = () => {
    frame = 0;
    const available = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    progress.style.setProperty('--scroll-progress', Math.min(1, Math.max(0, window.scrollY / available)).toFixed(4));
    document.documentElement.style.setProperty('--page-y', `${Math.round(window.scrollY * 0.035)}px`);
    if (agentsOpening && agentsTitle && !reducedMotionQuery.matches) {
      const agentsRect = agentsOpening.getBoundingClientRect();
      const reveal = Math.min(1, Math.max(0, (window.innerHeight - agentsRect.top) / (window.innerHeight * 0.72)));
      const firstWord = Math.min(1, reveal * 1.24);
      const secondWord = Math.min(1, Math.max(0, (reveal - 0.16) * 1.38));
      agentsTitle.style.setProperty('--agents-one-y', `${((1 - firstWord) * 48).toFixed(2)}px`);
      agentsTitle.style.setProperty('--agents-one-opacity', firstWord.toFixed(4));
      agentsTitle.style.setProperty('--agents-one-clip', `${((1 - firstWord) * 100).toFixed(2)}%`);
      agentsTitle.style.setProperty('--agents-two-y', `${((1 - secondWord) * 54).toFixed(2)}px`);
      agentsTitle.style.setProperty('--agents-two-opacity', secondWord.toFixed(4));
      agentsTitle.style.setProperty('--agents-two-clip', `${((1 - secondWord) * 100).toFixed(2)}%`);
      agentsTitle.style.setProperty('--agents-line-scale', secondWord.toFixed(4));
    }
    const desktopMotion = window.innerWidth >= 900 && !reducedMotionQuery.matches;
    if (templateStory && templateTrack && templateViewport && desktopMotion) {
      const distance = Math.max(1, templateStory.offsetHeight - window.innerHeight);
      const value = Math.min(1, Math.max(0, (window.scrollY - templateStory.offsetTop) / distance));
      const shift = Math.max(0, templateTrack.scrollWidth - templateViewport.clientWidth + 72);
      templateTrack.style.transform = `translate3d(${-value * shift}px,0,0)`;
      const phase = value * templateCards.length;
      const activeTemplate = Math.min(templateCards.length - 1, Math.floor(Math.min(0.9999, value) * templateCards.length));
      templateCards.forEach((card, index) => {
        const profile = templatePaperProfiles[index] || templatePaperProfiles[0];
        const pass = Math.min(1, Math.max(0, phase - index));
        const eased = pass * pass * (3 - 2 * pass);
        const isActive = index === activeTemplate;
        const lift = -Math.sin(pass * Math.PI) * 26;
        const rotation = isActive ? profile.rotation * .16 : profile.rotation + (profile.passed - profile.rotation) * eased;
        card.style.setProperty('--sheet-pass-x', `${(-84 * eased).toFixed(2)}px`);
        card.style.setProperty('--sheet-pass-y', `${(lift + eased * 14).toFixed(2)}px`);
        card.style.setProperty('--sheet-focus-y', isActive ? '-15px' : '0px');
        card.style.setProperty('--sheet-depth', isActive ? '48px' : index < activeTemplate ? '-22px' : `${-Math.min(18, index * 3)}px`);
        card.style.setProperty('--sheet-rotation', `${rotation.toFixed(2)}deg`);
        card.style.setProperty('--sheet-scale', isActive ? '1.035' : index < activeTemplate ? '.965' : '.988');
        card.classList.toggle('is-active', isActive);
        card.classList.toggle('is-past', index < activeTemplate);
        card.style.zIndex = String(index === activeTemplate ? 30 : templateCards.length - index);
      });
      if (templateProgress) templateProgress.style.transform = `scaleX(${value})`;
      if (templateCurrent) templateCurrent.textContent = String(Math.min(7, Math.floor(value * 7) + 1)).padStart(2, '0');
    } else if (templateTrack) {
      templateTrack.style.transform = '';
      templateCards.forEach((card) => {
        card.classList.remove('is-active', 'is-past');
        card.style.zIndex = '';
        card.style.removeProperty('--sheet-pass-x');
        card.style.removeProperty('--sheet-pass-y');
        card.style.removeProperty('--sheet-focus-y');
        card.style.removeProperty('--sheet-depth');
        card.style.removeProperty('--sheet-rotation');
        card.style.removeProperty('--sheet-scale');
      });
    }
    if (resourceStory && resourceWorkspace && resourceItems.length && desktopMotion) {
      const rect = resourceStory.getBoundingClientRect();
      const distance = Math.max(1, resourceStory.offsetHeight - window.innerHeight);
      const value = Math.min(1, Math.max(0, (window.scrollY - resourceStory.offsetTop) / distance));
      const entrance = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * .72)));
      const phase = value * Math.max(1, resourceItems.length - 1);
      const activeResource = Math.min(resourceItems.length - 1, Math.max(0, Math.round(phase)));
      const radiusX = Math.min(430, resourceWorkspace.clientWidth * .38);
      const radiusY = Math.min(170, resourceWorkspace.clientHeight * .38);
      resourceStory.style.setProperty('--toolbox-entry', entrance.toFixed(4));
      resourceStory.style.setProperty('--toolbox-progress', value.toFixed(4));
      resourceItems.forEach((item, index) => {
        const angle = (-Math.PI * .82) + index * ((Math.PI * 2) / resourceItems.length);
        const homeX = Math.cos(angle) * (radiusX + (index % 3) * 24);
        const homeY = Math.sin(angle) * (radiusY + (index % 2) * 18);
        const passedAngle = angle + (index % 2 ? -.48 : .52);
        const passedX = Math.cos(passedAngle) * (radiusX * 1.05);
        const passedY = Math.sin(passedAngle) * (radiusY * .9) + 18;
        const relative = index - phase;
        const rawFocus = Math.max(0, 1 - Math.abs(relative));
        const focus = rawFocus * rawFocus * (3 - 2 * rawFocus);
        const seen = Math.min(1, Math.max(0, phase - index));
        const baseX = homeX + (passedX - homeX) * seen;
        const baseY = homeY + (passedY - homeY) * seen;
        const deploy = .32 + entrance * .68;
        const x = baseX * (1 - focus) * deploy;
        const y = (baseY * (1 - focus) + (1 - entrance) * 42) * deploy;
        const baseRotation = ((index * 17) % 15) - 7;
        const passedRotation = (index % 2 ? -1 : 1) * (8 + index % 4);
        const rotation = (baseRotation + (passedRotation - baseRotation) * seen) * (1 - focus);
        const restingScale = .61 + (index % 3) * .025 - seen * .045;
        const scale = (restingScale + (1.035 - restingScale) * focus) * (.78 + entrance * .22);
        const restingOpacity = Math.max(.2, .44 - Math.abs(relative) * .025 - seen * .08);
        const opacity = entrance * (restingOpacity + (1 - restingOpacity) * focus);
        const depth = -Math.min(90, Math.abs(relative) * 15 + seen * 12) + focus * 135;
        item.style.setProperty('--tool-x', `${x.toFixed(2)}px`);
        item.style.setProperty('--tool-y', `${y.toFixed(2)}px`);
        item.style.setProperty('--tool-z', `${depth.toFixed(2)}px`);
        item.style.setProperty('--tool-rotation', `${rotation.toFixed(2)}deg`);
        item.style.setProperty('--tool-scale', scale.toFixed(4));
        item.style.setProperty('--tool-opacity', opacity.toFixed(4));
        item.style.zIndex = String(index === activeResource ? 60 : 20 - Math.round(Math.abs(relative)));
        item.classList.toggle('is-active', index === activeResource);
        item.classList.toggle('is-seen', index < activeResource);
      });
      if (resourceProgress) resourceProgress.style.transform = `scaleX(${value})`;
      if (resourceCurrent) resourceCurrent.textContent = String(activeResource + 1).padStart(2, '0');
      if (resourceState) resourceState.textContent = resourceItems[activeResource]?.querySelector('.tag')?.textContent || 'RECURSO DISPONIBLE';
    } else if (resourceStory) {
      resourceStory.style.removeProperty('--toolbox-entry');
      resourceStory.style.removeProperty('--toolbox-progress');
      resourceItems.forEach((item) => {
        item.classList.remove('is-active', 'is-seen');
        item.style.zIndex = '';
        ['--tool-x','--tool-y','--tool-z','--tool-rotation','--tool-scale','--tool-opacity'].forEach((property) => item.style.removeProperty(property));
      });
      if (resourceProgress) resourceProgress.style.transform = '';
      if (resourceCurrent) resourceCurrent.textContent = '01';
    }
    if (nullgenSection && nullgenContextNote && !reducedMotionQuery.matches) {
      const rect = nullgenSection.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, ((window.innerHeight * .92) - rect.top) / (window.innerHeight * .67)));
      const value = raw * raw * (3 - 2 * raw);
      const line = Math.min(1, Math.max(0, (value - .08) / .72));
      const emphasis = Math.min(1, Math.max(0, (value - .38) / .62));
      const travel = window.innerWidth < 600 ? 24 : 72;
      const rotation = window.innerWidth < 600 ? -1.1 : -2.3;
      nullgenSection.style.setProperty('--nullgen-note-x', `${((1 - value) * travel).toFixed(2)}px`);
      nullgenSection.style.setProperty('--nullgen-note-rotation', `${((1 - value) * rotation).toFixed(2)}deg`);
      nullgenSection.style.setProperty('--nullgen-note-opacity', (.12 + value * .88).toFixed(4));
      nullgenSection.style.setProperty('--nullgen-note-clip', `${((1 - value) * 18).toFixed(2)}%`);
      nullgenSection.style.setProperty('--nullgen-note-line', line.toFixed(4));
      nullgenSection.style.setProperty('--nullgen-note-emphasis', `${(emphasis * 100).toFixed(2)}%`);
      nullgenSection.style.setProperty('--nullgen-note-quote-x', `${((1 - value) * -18).toFixed(2)}px`);
    } else if (nullgenSection) {
      ['--nullgen-note-x','--nullgen-note-rotation','--nullgen-note-opacity','--nullgen-note-clip','--nullgen-note-line','--nullgen-note-emphasis','--nullgen-note-quote-x'].forEach((property) => nullgenSection.style.removeProperty(property));
    }
    if (caraBStory && caraBPositioners.length && desktopMotion) {
      const rect = caraBStory.getBoundingClientRect();
      const distance = Math.max(1, caraBStory.offsetHeight - window.innerHeight);
      const value = Math.min(1, Math.max(0, (window.scrollY - caraBStory.offsetTop) / distance));
      const entrance = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.72)));
      const rawSpread = Math.min(1, Math.max(0, (value - 0.045) / 0.57));
      const spread = rawSpread * rawSpread * (3 - 2 * rawSpread);
      const activeIndex = Math.min(caraBPositioners.length - 1, Math.floor(Math.min(0.999, value) * caraBPositioners.length));
      caraBStory.style.setProperty('--cara-b-progress', value.toFixed(4));
      caraBStory.style.setProperty('--cara-b-flip-angle', `${(entrance * 180).toFixed(2)}deg`);
      caraBTitle?.style.setProperty('--cara-b-title-y', `${((1 - entrance) * 38).toFixed(2)}px`);
      caraBPositioners.forEach((positioner, index) => {
        const stackX = Number(positioner.dataset.stackX);
        const stackY = Number(positioner.dataset.stackY);
        const openX = Number(positioner.dataset.openX);
        const openY = Number(positioner.dataset.openY);
        const openZ = Number(positioner.dataset.openZ);
        const initialRotation = Number(positioner.dataset.initialRotation);
        const finalRotation = Number(positioner.dataset.finalRotation);
        const intendedScale = Number(positioner.dataset.scale);
        const x = stackX + (openX - stackX) * spread;
        const y = stackY + (openY - stackY) * spread;
        const z = (caraBPositioners.length - index) * 18 * (1 - spread) + openZ * spread + (index === activeIndex ? 70 : 0);
        const rotation = initialRotation + (finalRotation - initialRotation) * spread;
        const rotateX = -7 * (1 - spread) + Math.cos(index * 1.7 + value * 4) * spread * 2.2;
        const rotateY = (index % 2 ? -1 : 1) * 12 * (1 - spread) + Math.sin(index + value * 3) * spread * 3.2;
        const activeBoost = index === activeIndex ? 0.055 : 0;
        const scale = 0.87 + (intendedScale - 0.87) * spread + activeBoost;
        positioner.classList.toggle('is-active', index === activeIndex);
        positioner.style.zIndex = String(index === activeIndex ? 90 : Math.round(30 + z));
        positioner.style.setProperty('--object-rotation', `${rotation.toFixed(2)}deg`);
        positioner.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px),calc(-50% + ${y.toFixed(2)}px),${z.toFixed(2)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotation.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      });
    } else if (caraBStory) {
      caraBStory.style.removeProperty('--cara-b-progress');
      caraBStory.style.removeProperty('--cara-b-flip-angle');
      caraBTitle?.style.removeProperty('--cara-b-title-y');
      caraBPositioners.forEach((positioner) => { positioner.classList.remove('is-active'); positioner.style.transform = ''; positioner.style.zIndex = ''; positioner.style.removeProperty('--object-rotation'); });
    }
  };
  const requestScrollUpdate = () => { if (!frame) frame = window.requestAnimationFrame(updateScroll); };
  window.addEventListener('scroll', requestScrollUpdate, { passive: true }); window.addEventListener('resize', requestScrollUpdate); reducedMotionQuery.addEventListener?.('change', requestScrollUpdate); updateScroll();

  const revealTargets = document.querySelectorAll('.section-heading,.template-heading,.preflight-strip,.values-heading,.area-card,.resource-heading,.nullgen-grid,.chamulleando-heading,.cham-card,.articles-heading,.latest-card,.license-grid,.ng-definition-grid,.ng-control-card,.ng-maturity-heading,.ng-matrix,.ng-level,.ng-application-grid,.ng-open-note .container,.alfa-home-card');
  document.body.classList.add('motion-ready');
  revealTargets.forEach((target, index) => { target.classList.add('reveal-target'); target.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`); });
  if (!reducedMotionQuery.matches && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return; entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target);
    }), { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach((target) => revealObserver.observe(target));
  } else revealTargets.forEach((target) => target.classList.add('is-visible'));
  if (!reducedMotionQuery.matches) {
    const hero = document.querySelector('.hero-experience');
    hero?.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--hero-x', `${((event.clientX - rect.left) / rect.width - 0.5) * 18}px`);
      hero.style.setProperty('--hero-y', `${((event.clientY - rect.top) / rect.height - 0.5) * 18}px`);
    });
    caraBStack?.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || window.innerWidth < 900) return;
      const rect = caraBStack.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      caraBStack.style.setProperty('--cara-b-rx', `${(-y * 2.6).toFixed(2)}deg`);
      caraBStack.style.setProperty('--cara-b-ry', `${(x * 3.8).toFixed(2)}deg`);
    });
    caraBStack?.addEventListener('pointerleave', () => { caraBStack.style.setProperty('--cara-b-rx', '0deg'); caraBStack.style.setProperty('--cara-b-ry', '0deg'); });
    resourceWorkspace?.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || window.innerWidth < 900) return;
      const rect = resourceWorkspace.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      resourceList?.style.setProperty('--toolbox-rx', `${(-y * 1.8).toFixed(2)}deg`);
      resourceList?.style.setProperty('--toolbox-ry', `${(x * 2.4).toFixed(2)}deg`);
    });
    resourceWorkspace?.addEventListener('pointerleave', () => { resourceList?.style.setProperty('--toolbox-rx', '0deg'); resourceList?.style.setProperty('--toolbox-ry', '0deg'); });
    document.querySelectorAll('.tilt-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect(); const x = (event.clientX - rect.left) / rect.width - 0.5; const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-x', `${(-y * 3).toFixed(2)}deg`); card.style.setProperty('--tilt-y', `${(x * 4).toFixed(2)}deg`); card.style.setProperty('--pointer-x', `${((x + 0.5) * 100).toFixed(1)}%`); card.style.setProperty('--pointer-y', `${((y + 0.5) * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => { card.style.setProperty('--tilt-x', '0deg'); card.style.setProperty('--tilt-y', '0deg'); });
    });
    document.querySelectorAll('.magnetic').forEach((element) => {
      element.addEventListener('pointermove', (event) => { const rect = element.getBoundingClientRect(); element.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * 0.08}px,${(event.clientY - rect.top - rect.height / 2) * 0.08}px)`; });
      element.addEventListener('pointerleave', () => { element.style.transform = ''; });
    });
  }

  const dialog = document.querySelector('#resource-dialog'); const dialogClose = document.querySelector('.dialog-close');
  const form = document.querySelector('#resource-form'); const formStatus = document.querySelector('#form-status'); const submitButton = document.querySelector('.submit-resource');
  const selectedResourceName = document.querySelector('#selected-resource-name'); const resourceNameInput = document.querySelector('#resource-name'); const toast = document.querySelector('#toast');
  let resourceUrl = ''; let toastTimer;
  const showToast = () => { if (!toast) return; clearTimeout(toastTimer); toast.classList.add('is-visible'); toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 4200); };
  const openResourceDialog = (trigger) => {
    if (!dialog || !form) return;
    const name = trigger.dataset.resource || 'Recurso de CibersegurIA'; resourceUrl = trigger.dataset.url || trigger.href || '';
    form.reset(); if (formStatus) formStatus.textContent = ''; if (selectedResourceName) selectedResourceName.textContent = name; if (resourceNameInput) resourceNameInput.value = name; dialog.showModal();
  };
  document.querySelectorAll('.resource-button').forEach((trigger) => trigger.addEventListener('click', (event) => { event.preventDefault(); openResourceDialog(trigger); }));
  dialogClose?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  document.querySelector('#current-year')?.replaceChildren('2024');

  form?.addEventListener('submit', async (event) => {
    event.preventDefault(); if (!form.reportValidity() || !resourceUrl) return;
    const accessWindow = window.open('', '_blank');
    if (accessWindow) { accessWindow.document.title = 'Preparando recurso | CibersegurIA'; accessWindow.document.body.innerHTML = '<p style="font:16px system-ui;padding:32px;color:#052f70">Registrando la finalidad y preparando el recurso…</p>'; }
    submitButton.disabled = true; submitButton.textContent = 'Registrando el uso…'; formStatus.textContent = '';
    const formData = new FormData(form); formData.append('_subject', `Uso de recurso CibersegurIA: ${resourceNameInput.value}`); formData.append('_template', 'table'); formData.append('_captcha', 'false');
    try {
      const response = await fetch(form.action, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('No se pudo registrar el formulario');
      dialog.close(); showToast();
      if (accessWindow) { accessWindow.opener = null; accessWindow.location.href = resourceUrl; } else window.location.assign(resourceUrl);
      form.reset();
    } catch (error) {
      if (accessWindow) accessWindow.close();
      const subject = encodeURIComponent(`Uso de recurso CibersegurIA: ${resourceNameInput.value}`);
      formStatus.innerHTML = `No hemos podido registrar el formulario. <a href="mailto:ciberseguria@gmail.com?subject=${subject}">Informa del uso por correo</a> para solicitar el acceso.`;
    } finally { submitButton.disabled = false; submitButton.textContent = 'Informar y acceder al recurso'; }
  });
})();

/* ~~dark~~ mode: transición a negro antes de entrar en /darkmode */
(() => {
  'use strict';
  const toggle = document.querySelector('.mode-toggle');
  if (!toggle) return;
  if (location.protocol === 'file:' && toggle.dataset.localHref) toggle.setAttribute('href', toggle.dataset.localHref);
  const curtain = document.querySelector('.mode-curtain');
  toggle.addEventListener('click', (event) => {
    if (!curtain || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    curtain.classList.add('is-on');
    window.setTimeout(() => { window.location.href = toggle.href; }, 460);
  });
  window.addEventListener('pageshow', () => curtain && curtain.classList.remove('is-on'));
})();
