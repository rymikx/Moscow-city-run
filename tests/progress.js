const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const records = new Map();
let readOnly = false;
const localStorage = {
  getItem(key) { return records.get(key) ?? null; },
  setItem(key, value) {
    if (readOnly) throw Error('Storage disabled');
    records.set(key, value);
  }
};
const context = vm.createContext({
  localStorage, console, clearTimeout, setTimeout, UI:{toast() {}}, placeById: new Map([['hist', {}]]),
  SKINS: Array(24).fill({}), FXN: {gd: []}, ZONES: Array(7),
  clamp: (v, min, max) => Math.min(max, Math.max(min, v))
});
const source = fs.readFileSync('../src/systems/save.js', 'utf8');
const rewards = fs.readFileSync('../src/config/progression.js', 'utf8');
const logic = fs.readFileSync('../src/systems/progression.js', 'utf8');
const save = vm.runInContext([rewards, source, logic, 'Save'].join('\n'), context);

records.set('ndcr', JSON.stringify({coins: 10, owned: [0, 1, 1, 2]}));
save.load();
assert.equal(save.d.coins, 460);
save.load();
assert.equal(save.d.coins, 460, 'Legacy refund must happen once');
records.set('ndcr', JSON.stringify({
  v: 2, coins: 950, gems: -30, sel: 99, owned: [0, 1, 99], st: {jumps: 5, zn: -1},
  fx: ['nope', 'gd'], lang: 'unknown', ach: {first: 1}
}));
save.load();
assert.equal(save.d.st.jumps, 5);
assert.equal(save.d.st.b.chain, 0);
assert.equal(save.d.st.zn, 0);
assert.equal(save.d.sel, 0);
assert.equal(save.d.gems, 0);
assert.equal(save.d.fx.join(), 'gd');
assert.equal(save.d.lang, '');
assert.equal(save.d.ach.first, 1);
assert.ok(!save.spend('coins', -1));
assert.ok(!save.spend('coins', NaN));
assert.ok(!save.spend('coins', 951));
assert.ok(!save.spend('runs', 1));
assert.ok(save.spend('coins', 400, 2));
clearTimeout(save.timer);
assert.ok(!save.spend('coins', 400, 2));
records.set('ndcr', '{broken');
save.load();
assert.equal(save.d.coins, 550);
assert.equal(save.d.sel, 2);
assert.ok(save.d.owned.includes(2));
const {Progression, GIFTS, MISSIONS} = vm.runInContext('({Progression, GIFTS, MISSIONS})', context);
const shield = {key:'shield', dur:10};
assert.ok(Progression.upgrade(shield));
assert.equal(Progression.duration(shield), 11);
assert.equal(save.d.coins,450);
Progression.recordRun({jumps:3},5);
assert.ok(Progression.claim(MISSIONS[0]));
assert.ok(!Progression.claim(MISSIONS[0]));
assert.equal(save.d.coins,525);
save.d.runs = 1;
assert.ok(Progression.claim(GIFTS[0]));
assert.ok(!Progression.claim(GIFTS[0]));
assert.equal(save.d.coins,625);
save.d.solved = ['a','b','c'];
assert.ok(Progression.claim(GIFTS[1]));
assert.ok(save.d.owned.includes(5));
assert.ok(!Progression.claim(GIFTS[1]));
clearTimeout(save.timer);
save.load();
assert.equal(Progression.duration(shield),11);
assert.ok(!Progression.claim(MISSIONS[0]));
readOnly = true;
assert.ok(!Progression.upgrade(shield));
assert.equal(Progression.duration(shield),11);
assert.ok(!save.spend('coins', 100, 3));
assert.equal(save.d.coins, 625);
assert.ok(!save.d.owned.includes(3));
readOnly = false;
records.set('ndcr', '{"v":50,"coins":1000}');
save.load();
assert.ok(!save.persist());
assert.equal(JSON.parse(records.get('ndcr')).v, 50);
console.log('Save migration, recovery, validation and rollback passed');
