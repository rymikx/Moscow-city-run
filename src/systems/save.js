// Keep the original key so upgrades also work with existing installations.
function newDay(day) {
  return {day, runs: 0, jumps: 0, coins: 0, claimed: []};
}

function defaultProgress() {
  return {
    quality: 'auto', today: newDay(''), claimed: [], upgrades: {mag:0, boost:0, shield:0, dbl:0},
    v: 2, places: [], solved: [], coins: 0, gems: 0, best: 0, owned: [0], sel: 0, ach: {},
    tc: 0, tb: 0, runs: 0, mv: .5, sv: .8, mute: false, lang: '',
    tok: [], daily: '', streak: 0, fx: [], fxSel: '',
    st: {
      dist: 0, jumps: 0, dodged: 0, lands: 0, roof: 0, slides: 0, zn: 0, rs: 0,
      b: {roof: 0, lands: 0, chain: 0, coins: 0, nohit: 0}
    }
  };
}

function normalizeProgress(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  if (!Object.hasOwn(raw, 'coins') && !Array.isArray(raw.owned) && !raw.v) return null;
  const data = defaultProgress();
  const validCount = n => Number.isSafeInteger(n) && n >= 0;
  for (const key of ['coins', 'gems', 'best', 'tc', 'tb', 'runs', 'streak']) {
    if (validCount(raw[key])) data[key] = raw[key];
  }
  data.streak = Math.min(7, data.streak);
  if (typeof raw.daily === 'string') data.daily = raw.daily;
  for (const key of ['mv', 'sv']) {
    if (Number.isFinite(raw[key])) data[key] = clamp(raw[key], 0, 1);
  }
  data.mute = raw.mute === true;
  if (['auto', 'low', 'high'].includes(raw.quality)) data.quality = raw.quality;
  if (['en', 'ru', 'tr'].includes(raw.lang)) data.lang = raw.lang;
  for (const [target, source] of [[data.st, raw.st], [data.st.b, raw.st?.b]]) {
    for (const key of Object.keys(target)) {
      const n = source?.[key];
      if (key !== 'b' && Number.isFinite(n) && n >= 0) target[key] = n;
    }
  }
  data.st.zn &= (1 << ZONES.length) - 1;
  const unique = values => Array.isArray(values) ? [...new Set(values)] : [];
  for (const key of Object.keys(data.upgrades)) {
    const level = raw.upgrades?.[key];
    if (validCount(level)) data.upgrades[key] = Math.min(BOOST_PRICES.length, level);
  }
  data.claimed = unique(raw.claimed).filter(id => typeof id === 'string');
  if (typeof raw.today?.day === 'string') {
    data.today = newDay(raw.today.day);
    for (const key of ['runs','jumps','coins']) {
      if (validCount(raw.today[key])) data.today[key] = raw.today[key];
    }
    data.today.claimed = unique(raw.today.claimed).filter(id => typeof id === 'string');
  }
  data.places = unique(raw.places).filter(id => placeById.has(id));
  data.solved = unique(raw.solved).filter(id => placeById.has(id));
  data.tok = unique(raw.tok).filter(token => typeof token === 'string' && token.length);
  data.fx = unique(raw.fx).filter(key => typeof key === 'string' && Object.hasOwn(FXN, key));
  if (data.fx.includes(raw.fxSel)) data.fxSel = raw.fxSel;
  for (const [id, value] of Object.entries(raw.ach || {})) {
    if (/^[a-z0-9_-]+$/i.test(id) && (value === true || value === 1)) data.ach[id] = 1;
  }
  const owned = unique(raw.owned).filter(i => validCount(i) && i < SKINS.length);
  if (!raw.v && Array.isArray(raw.owned)) {
    const prices = [0, 150, 300, 500, 800];
    for (const i of owned) data.coins += prices[i] || 0;
  } else {
    data.owned.push(...owned.filter(i => i !== 0));
    if (data.owned.includes(raw.sel)) data.sel = raw.sel;
  }
  return data;
}

const Save = {
  d: defaultProgress(),
  load() {
    this.readOnly = false;
    this.d = defaultProgress();
    for (const key of ['ndcr', 'ndcr.backup']) {
      try {
        const raw = JSON.parse(localStorage.getItem(key));
        if (raw?.v > 2) {
          this.readOnly = true;
          return;
        }
        const data = normalizeProgress(raw);
        if (!data) continue;
        this.d = data;
        if (key === 'ndcr.backup' || !raw.v) this.persist();
        return;
      } catch {
        // A malformed primary record must not prevent recovery from the second copy.
      }
    }
  },
  persist() {
    if (this.readOnly) return false;
    const json = JSON.stringify(this.d);
    try {
      localStorage.setItem('ndcr', json);
    } catch {
      return false;
    }
    try {
      localStorage.setItem('ndcr.backup', json);
    } catch {
      console.warn('Backup storage unavailable');
    }
    return true;
  },
  save() {
    const saved = this.persist();
    if (!saved) UI.toast('Progress could not be saved on this device.');
    clearTimeout(this.timer);
    if (!this.readOnly) this.timer = setTimeout(() => Platform.cloud(), 1500);
    return saved;
  },
  spend(currency, amount, skin) {
    if (!['coins', 'gems'].includes(currency) || !Number.isSafeInteger(amount) || amount < 0) return false;
    if (this.d[currency] < amount) return false;
    if (skin !== undefined && (!Number.isInteger(skin) || !SKINS[skin] || this.d.owned.includes(skin))) return false;
    const next = {...this.d, [currency]: this.d[currency] - amount};
    if (skin !== undefined) {
      next.owned = [...this.d.owned, skin];
      next.sel = skin;
    }
    return this.commit(next);
  },
  commit(next) {
    const previous = this.d;
    this.d = next;
    if (this.persist()) {
      clearTimeout(this.timer);
      this.timer = setTimeout(() => Platform.cloud(), 1500);
      return true;
    }
    this.d = previous;
    UI.toast('Progress could not be saved on this device.');
    return false;
  }
};
