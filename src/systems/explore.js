const placeById = new Map(PLACES.map(place => [place.id, place]));
const Explore = {
  passed(id) {
    const place = placeById.get(id);
    if (!place || Game.state !== 'play' || Save.d.places.includes(id)) return;
    Save.d.places.push(id);
    this.found.push(id);
    if (Save.save()) UI.toast(tr('New landmark') + ' · ' + place.name[LI()]);
  },
  answer(place, choice) {
    if (choice !== place.answer) return false;
    if (!Save.d.solved.includes(place.id)) {
      Save.d.solved.push(place.id);
      Save.d.gems++;
      Save.save();
      UI.refresh();
    }
    return true;
  },
  found: []
};

// Preview an independent copy. The live route keeps its own transforms and lights.
const LandmarkView = {
  cache: new Map(),
  scene: new THREE.Scene(),
  camera: new THREE.PerspectiveCamera(36, 1, .1, 2000),
  init() {
    const key = new THREE.DirectionalLight(0xffefd0, 1.65);
    key.position.set(6, 8, 5);
    this.scene.background = new THREE.Color(0x9dcbee);
    this.scene.add(key, new THREE.HemisphereLight(0xfffaff, 0x8798ba, 1.12));
  },
  show(id) {
    if (!this.cache.size) this.init();
    if (this.model) this.scene.remove(this.model);
    if (!this.cache.has(id)) this.cache.set(id, LM[id]());
    this.model = this.cache.get(id);
    this.scene.add(this.model);
    const bounds = new THREE.Box3().setFromObject(this.model);
    this.target = bounds.getCenter(new THREE.Vector3());
    this.radius = bounds.getBoundingSphere(new THREE.Sphere()).radius;
    this.draw();
  },
  draw() {
    const surface = $('landmarkView');
    if (!this.model || !surface.clientWidth || !surface.clientHeight) return;
    const camera = this.camera;
    camera.aspect = surface.clientWidth / surface.clientHeight;
    const distance = this.radius * 3.35 / Math.min(1, camera.aspect);
    camera.position.set(.32, .24, 1).setLength(distance).add(this.target);
    camera.lookAt(this.target);
    camera.updateProjectionMatrix();
    // Use the existing WebGL context once per selection, then keep a static canvas.
    const size = renderer.getSize(new THREE.Vector2());
    const ratio = renderer.getPixelRatio();
    renderer.setSize(surface.clientWidth, surface.clientHeight, false);
    try {
      renderer.render(this.scene, camera);
      surface.width = Math.round(surface.clientWidth * ratio);
      surface.height = Math.round(surface.clientHeight * ratio);
      surface.getContext('2d').drawImage(renderer.domElement, 0, 0, surface.width, surface.height);
    } finally {
      renderer.setSize(size.x, size.y, false);
    }
  }
};

const Guide = {
  open(collection = false) {
    this.collection = collection;
    this.origin = UI.cur;
    UI.show('guide');
    this.list();
  },
  list() {
    $('placeDetail').hidden = true;
    $('placeIndex').hidden = false;
    $('guideTitle').textContent = tr(this.collection ? 'My collection' : 'Explore Moscow');
    $('guideMode').textContent = tr(this.collection ? 'Explore Moscow' : 'My collection');
    $('guideProgress').textContent = Save.d.places.length + ' / ' + PLACES.length;
    const day = Math.floor(Date.now() / 86400000);
    const daily = PLACES[day % PLACES.length];
    $('dailyFact').textContent = tr('Fact of the day') + ' · ' + daily.name[LI()] + '. ' + daily.fact[LI()];
    const list = $('placeList');
    list.replaceChildren();
    for (const place of PLACES) {
      const owned = Save.d.places.includes(place.id);
      if (this.collection && !owned) continue;
      const button = document.createElement('button');
      const subtitle = document.createElement('small');
      subtitle.textContent = zoneName(place.zone) + (owned ? '  ✓' : '');
      const title = document.createElement('b');
      title.textContent = place.name[LI()];
      button.append(subtitle, title);
      button.onclick = () => this.detail(place);
      list.append(button);
    }
    if (!list.childElementCount) list.textContent = tr('Run past a landmark to collect its card.');
    $('guidePanel').scrollTop = 0;
  },
  detail(place) {
    $('placeIndex').hidden = true;
    $('placeDetail').hidden = false;
    $('placeTitle').textContent = place.name[LI()];
    $('placeText').textContent = place.story[LI()];
    $('placeFact').textContent = place.fact[LI()];
    $('placeSource').textContent = tr('Source') + ' · ' + place.source;
    $('question').textContent = place.question[LI()];
    const solved = Save.d.solved.includes(place.id);
    const result = $('answerResult');
    result.textContent = solved ? tr('Reward collected') : tr('First correct answer') + ' · +1 💎';
    const choices = $('answers');
    choices.replaceChildren();
    place.options.forEach((value, index) => {
      const answer = document.createElement('button');
      answer.className = 'tab';
      answer.textContent = value;
      if (solved && index === place.answer) answer.classList.add('on');
      answer.disabled = solved;
      answer.onclick = () => {
        if (!Explore.answer(place, index)) {
          answer.disabled = true;
          result.textContent = tr('Try again');
          return;
        }
        answer.classList.add('on');
        for (const b of choices.children) b.disabled = true;
        result.textContent = tr('Correct!') + ' +1 💎';
      };
      choices.append(answer);
    });
    $('guidePanel').scrollTop = 0;
    LandmarkView.show(place.id);
  },
  init() {
    $('bGuide').onclick = () => this.open();
    $('bFound').onclick = () => this.open(true);
    $('guideMode').onclick = () => { this.collection = !this.collection; this.list(); };
    $('guideBack').onclick = () => {
      if (!$('placeDetail').hidden) this.list();
      else UI.show(this.origin);
    };
    addEventListener('resize', () => {
      if (UI.cur === 'guide' && !$('placeDetail').hidden) LandmarkView.draw();
    });
  }
};
