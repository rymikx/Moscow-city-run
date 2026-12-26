// Loaded only in the offline APK. Keep controls and storage in the game.
(() => {
  const swipeHint = 'Swipe left or right to change lanes, up to jump and down to slide.';
  Object.assign(DICT, {
    [swipeHint]: ['Свайп вбок — смена полосы, вверх — прыжок, вниз — подкат.',
                  'Şerit için yana, zıplamak için yukarı, kaymak için aşağı kaydır.'],
    'STATS': ['ИТОГИ', 'İSTATİSTİK'],
    'On this device': ['На этом устройстве', 'Bu cihazda'],
    'Finished runs': ['Завершено забегов', 'Tamamlanan koşular'],
    'Collected coins': ['Собрано монет', 'Toplanan altın'],
    'Not enough NEON GEMS': ['Не хватает кристаллов', 'Yeterli kristal yok']
  });
  document.querySelector('#menu .hint').textContent = swipeHint;
  $('bGems').querySelector('span').remove();
  $('bGems').onclick = () => RewardsUI.show('missions');
  $('bRank').textContent = 'STATS';
  $('bRank').onclick = () => {
    const board = $('board');
    board.querySelector('h2').textContent = 'On this device';
    board.querySelector('.row').style.display = 'none';
    board.querySelector('.hint').hidden = true;
    const {best, runs, tc} = Save.d;
    $('lbBox').replaceChildren();
    for (const [label, value] of [['Best', best + ' m'], ['Finished runs', runs], ['Collected coins', tc]]) {
      const row = document.createElement('div');
      row.className = 'stat';
      const name = document.createElement('span');
      const number = document.createElement('b');
      name.textContent = label;
      number.textContent = value;
      row.append(name, number);
      $('lbBox').append(row);
    }
    UI.show('board');
  };
  applyLang();

  function background() {
    if (Game.state === 'play') Game.togglePause();
    Input.q.length = 0;
    if (AudioManager.ctx) AudioManager.ctx.suspend();
    Save.save();
  }

  function back() {
    switch (UI.cur) {
      case 'menu': return false;
      case 'hud':
      case 'pause':
        if (Game.state === 'play' || Game.state === 'pause') Game.togglePause();
        break;
      case 'guide': $('guideBack').click(); break;
      case 'over': Game.home(); break;
      default: document.querySelector('.scr.on [data-back]')?.click();
    }
    return true;
  }

  // Called by the Activity. No Java objects are exposed to the page.
  window.MoscowAndroid = Object.freeze({background, back});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) background();
  });
})();
