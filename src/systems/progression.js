const Progression = {
  duration(bonus) {
    return bonus.dur + Save.d.upgrades[bonus.key];
  },
  recordRun(run, coins) {
    const day = new Date().toDateString();
    if (Save.d.today.day !== day) Save.d.today = newDay(day);
    const today = Save.d.today;
    today.coins += coins;
    today.jumps += run.jumps;
    today.runs++;
  },
  upgrade(bonus) {
    const data = Save.d;
    const level = data.upgrades[bonus.key];
    const price = BOOST_PRICES[level];
    if (!price || data.coins < price) return false;
    const upgrades = {...data.upgrades, [bonus.key]: level + 1};
    return Save.commit({...data, upgrades, coins: data.coins - price});
  },
  claim(mission) {
    const data = Save.d;
    if (mission.daily && data.today.day !== new Date().toDateString()) return false;
    const claimed = mission.daily ? data.today.claimed : data.claimed;
    if (claimed.includes(mission.id) || mission.value(data) < mission.target) return false;
    const next = {...data};
    const updated = [...claimed, mission.id];
    if (mission.daily) next.today = {...data.today, claimed: updated};
    else next.claimed = updated;
    if (mission.skin !== undefined) {
      if (data.owned.includes(mission.skin)) next.coins += mission.refund;
      else next.owned = [...data.owned, mission.skin];
    } else {
      next.coins += mission.coins || 0;
      next.gems += mission.gems || 0;
    }
    return Save.commit(next);
  }
};

const RewardsUI = {
  show(mode) {
    Game.daily();
    if (Save.d.today.day !== Save.d.daily) Save.d.today = newDay(Save.d.daily);
    this.mode = mode;
    const container = $('rewardsList');
    container.replaceChildren();
    $('rewardBalance').textContent = Save.d.coins + ' 🪙  ·  ' + Save.d.gems + ' 💎';
    $('rewardDay').textContent = tr('Daily streak') + ' · ' + Save.d.streak + ' / 7';
    for (const button of document.querySelectorAll('[data-rewards]')) {
      button.classList.toggle('on', button.dataset.rewards === mode);
    }
    if (mode === 'upgrades') {
      for (const bonus of BONUS) this.upgradeRow(bonus);
    } else if (mode === 'gifts') {
      for (const gift of GIFTS) this.missionRow(gift);
    } else {
      for (const mission of MISSIONS) this.missionRow(mission);
    }
    UI.show('rewards');
  },
  row(title, details, action, enabled, callback) {
    const row = document.createElement('div');
    row.className = 'rewardRow';
    const copy = document.createElement('div');
    const heading = document.createElement('b');
    heading.textContent = title;
    const info = document.createElement('small');
    info.textContent = details;
    copy.append(heading, info);
    const button = document.createElement('button');
    button.className = 'btn s';
    button.disabled = !enabled;
    button.textContent = action;
    button.onclick = () => {
      button.disabled = true;
      const result = callback();
      this.show(this.mode);
      UI.refresh();
      if (result) UI.toast(result);
    };
    row.append(copy, button);
    $('rewardsList').append(row);
  },
  upgradeRow(bonus) {
    const level = Save.d.upgrades[bonus.key];
    const price = BOOST_PRICES[level];
    const seconds = Progression.duration(bonus);
    const effect = price ? seconds + ' → ' + (seconds + 1) : seconds;
    const details = level + ' / ' + BOOST_PRICES.length + ' · ' + effect + ' ' + tr('sec');
    this.row(BOOST_INFO[bonus.key][LI()], details, price ? price + ' 🪙' : 'MAX',
      price && Save.d.coins >= price, () => Progression.upgrade(bonus) && tr('Upgraded'));
  },
  missionRow(mission) {
    const data = Save.d;
    const claimed = (mission.daily ? data.today.claimed : data.claimed).includes(mission.id);
    const progress = Math.min(mission.value(data), mission.target);
    let title = mission.title[LI()];
    if (mission.daily) title = tr('Today') + ' · ' + title;
    const skin = SKINS[mission.skin];
    let reward = mission.coins ? mission.coins + ' 🪙' : mission.gems + ' 💎';
    let details = progress + ' / ' + mission.target;
    if (skin) {
      const goals = {starter:'Runs', visitor:'Quizzes', local:'Landmarks', marathon:'Distance'};
      details = tr(goals[mission.id]) + ' · ' + details;
      reward = data.owned.includes(mission.skin) ? mission.refund + ' 🪙' : skin.n;
      if (!claimed) details += ' · ' + tr('Guaranteed') + ' ' + reward;
    } else details += ' · ' + reward;
    const action = claimed ? '✓' : tr(skin ? 'Open' : 'Claim');
    this.row(title, details, action, !claimed && progress >= mission.target, () => {
      if (!Progression.claim(mission)) return;
      if (skin && !data.owned.includes(mission.skin)) UI.unlock(skin);
      else return tr('Reward collected') + ' · ' + reward;
    });
  },
  init() {
    $('bTasks').onclick = () => this.show('missions');
    for (const button of document.querySelectorAll('[data-rewards]')) {
      button.onclick = () => this.show(button.dataset.rewards);
    }
  }
};
