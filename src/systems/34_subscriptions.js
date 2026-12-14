/* ================= SUBSCRIPTIONS (единая точка подписки систем на события) ================= */
Bus.on('jump',()=>Game.noteJump());Bus.on('slide',()=>Game.noteSlide());Bus.on('land',o=>Game.noteLand(o));Bus.on('ground',()=>Game.noteGround());Bus.on('dodge',()=>Game.noteDodge());Bus.on('achievement',a=>UI.achPop(a));
Bus.on('landmark', id => Explore.passed(id));
