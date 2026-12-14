const DICT={'MOSCOW':['МОСКВА','MOSKOVA'],'CITY RUN':['СИТИ РАН','ŞEHİR KOŞUSU'],'PLAY':['ИГРАТЬ','OYNA'],'SKINS':['СКИНЫ','KOSTÜMLER'],'💎 GEMS':['💎 ГЕМЫ','💎 ELMASLAR'],'RANK':['РЕЙТИНГ','SIRALAMA'],'AWARDS':['НАГРАДЫ','ÖDÜLLER'],
 'Lanes: ← → · Jump: ↑ / Space · Slide: ↓ · Swipe on mobile':['Полосы: ← → · Прыжок: ↑ / Пробел · Скольжение: ↓ · Свайпы на телефоне','Şeritler: ← → · Zıpla: ↑ / Boşluk · Kay: ↓ · Mobilde kaydır'],
 'm':['м','m'],'PAUSE':['ПАУЗА','DURAKLAT'],'RESUME':['ПРОДОЛЖИТЬ','DEVAM'],'HOME':['ГЛАВНАЯ','ANA MENÜ'],'CRASH!':['АВАРИЯ!','KAZA!'],'Distance':['Дистанция','Mesafe'],'Coins':['Монеты','Madeni para'],'Best':['Рекорд','En iyi'],'★ NEW RECORD! ★':['★ НОВЫЙ РЕКОРД! ★','★ YENİ REKOR! ★'],'RETRY':['ЕЩЁ РАЗ','TEKRAR'],
 'CHARACTER SHOP':['МАГАЗИН ПЕРСОНАЖЕЙ','KARAKTER MAĞAZASI'],'Tap a card to preview · drag the screen to rotate':['Нажмите на карточку для примерки · тяните экран, чтобы вращать','Önizlemek için karta dokunun · döndürmek için ekranı sürükleyin'],'BACK':['НАЗАД','GERİ'],
 'All Skins':['Все скины','Tüm kostümler'],'Common':['Обычные','Sıradan'],'Rare':['Редкие','Nadir'],'Epic':['Эпические','Epik'],'Legendary':['Легендарные','Efsanevi'],'Premium':['Премиум','Premium'],'Owned':['Куплено','Sahip olunan'],
 'COMMON':['ОБЫЧНЫЙ','SIRADAN'],'RARE':['РЕДКИЙ','NADIR'],'EPIC':['ЭПИЧЕСКИЙ','EPİK'],'LEGENDARY':['ЛЕГЕНДАРНЫЙ','EFSANEVİ'],'PREMIUM':['ПРЕМИУМ','PREMİUM'],'EQUIPPED':['НАДЕТО','KUŞANILDI'],'EQUIP':['НАДЕТЬ','KUŞAN'],
 'NEON GEMS':['НЕОН-ГЕМЫ','NEON ELMASLAR'],'Payments are processed by Yandex Games.':['Платежи проводит Яндекс Игры.','Ödemeleri Yandex Games işler.'],'TEST MODE: grants are NOT real purchases.':['ТЕСТОВЫЙ РЕЖИМ: это не настоящие покупки.','TEST MODU: bunlar gerçek satın alma değil.'],'Purchases are available when the game runs on Yandex Games.':['Покупки доступны, когда игра запущена на Яндекс Играх.','Satın alma, oyun Yandex Games üzerinde çalıştığında kullanılabilir.'],
 'LEADERBOARD':['РЕЙТИНГ ИГРОКОВ','LİDER TABLOSU'],'Global':['Мировой','Küresel'],'My Rank':['Моё место','Sıralamam'],'Ranked by best distance in one run. Shows up to 20 top entries (SDK limit).':['Рейтинг по лучшей дистанции за один забег. Показано до 20 лучших (ограничение SDK).','Tek koşudaki en iyi mesafeye göre sıralama. En fazla 20 kayıt gösterilir (SDK sınırı).'],
 'The global leaderboard is available when the game runs on Yandex Games.':['Глобальный рейтинг доступен, когда игра запущена на Яндекс Играх.','Küresel sıralama, oyun Yandex Games üzerinde çalıştığında kullanılabilir.'],'Sign in with Yandex to see the ranking and submit your score.':['Войдите через Яндекс, чтобы видеть рейтинг и отправлять результат.','Sıralamayı görmek ve skorunu göndermek için Yandex ile giriş yap.'],'SIGN IN':['ВОЙТИ','GİRİŞ'],'Loading…':['Загрузка…','Yükleniyor…'],'No scores yet — finish a run!':['Результатов пока нет — завершите забег!','Henüz skor yok — bir koşu bitirin!'],'The leaderboard is temporarily unavailable.':['Рейтинг временно недоступен.','Sıralama geçici olarak kullanılamıyor.'],
 'ACHIEVEMENTS':['ДОСТИЖЕНИЯ','BAŞARIMLAR'],'✔ DONE':['✔ ГОТОВО','✔ TAMAM'],'First Run':['Первый забег','İlk Koşu'],'First 1000 Meters':['Первые 1000 метров','İlk 1000 Metre'],'Coin Collector':['Коллекционер монет','Madeni Para Koleksiyoncusu'],'Neon Master':['Мастер неона','Neon Ustası'],'Legendary Runner':['Легендарный бегун','Efsanevi Koşucu'],'No Collision':['Без столкновений','Çarpışmasız'],'Millionaire':['Миллионер','Milyoner'],'Skin Collector':['Коллекционер скинов','Kostüm Koleksiyoncusu'],
 'Finish your first run':['Завершите первый забег','İlk koşunu bitir'],'Run 1000 m in one run':['Пробегите 1000 м за один забег','Tek koşuda 1000 m koş'],'Collect 500 coins in total':['Соберите 500 монет всего','Toplam 500 madeni para topla'],'Pick up 30 bonuses':['Подберите 30 бонусов','30 bonus topla'],'Run 5000 m in one run':['Пробегите 5000 м за один забег','Tek koşuda 5000 m koş'],'Run 800 m without a single hit':['Пробегите 800 м без единого столкновения','Tek bir çarpışma olmadan 800 m koş'],'Own 8 skins':['Владейте 8 скинами','8 kostüme sahip ol'],
 'OUCH!':['ОЙ!','AH!'],'REVIVE':['ВОЗРОДИТЬСЯ','CANLAN'],'GET NEON GEMS':['ПОЛУЧИТЬ ГЕМЫ','ELMAS AL'],'END RUN':['ЗАВЕРШИТЬ','KOŞUYU BİTİR'],'▶ REVIVE — watch ad (free)':['▶ ВОЗРОДИТЬСЯ — реклама (бесплатно)','▶ CANLAN — reklam izle (ücretsiz)'],'Watch a short video to continue this run.':['Посмотрите короткое видео, чтобы продолжить забег.','Koşuya devam etmek için kısa bir video izle.'],'Video ads are unavailable right now.':['Видеореклама сейчас недоступна.','Video reklam şu anda kullanılamıyor.'],'Gems are spent only after you confirm.':['Гемы списываются только после подтверждения.','Elmaslar yalnızca onayladıktan sonra harcanır.'],'Not enough NEON GEMS.':['Недостаточно гемов.','Yeterli elmas yok.'],
 'Not enough coins':['Недостаточно монет','Yeterli madeni para yok'],'Not enough NEON GEMS — open the GEMS shop':['Не хватает гемов — откройте магазин гемов','Elmas yetersiz — elmas mağazasını açın'],'Not enough NEON GEMS':['Недостаточно гемов','Yeterli elmas yok'],'Ad not completed — no revive':['Реклама не досмотрена — возрождения нет','Reklam bitmedi — canlanma yok'],'Purchase cancelled or failed':['Покупка отменена или не удалась','Satın alma iptal edildi veya başarısız'],'Purchases are unavailable here':['Здесь покупки недоступны','Burada satın alma kullanılamıyor'],
 'SETTINGS':['НАСТРОЙКИ','AYARLAR'],'Music':['Музыка','Müzik'],'Sound FX':['Звуки','Ses efektleri'],'Mute all':['Выключить всё','Hepsini sustur'],'Language':['Язык','Dil'],'UNLOCKED!':['ОТКРЫТО!','AÇILDI!'],
 'City courier in a blue windbreaker with an orange bag.':['Городской курьер в синей ветровке с оранжевой сумкой.','Mavi rüzgârlıklı, turuncu çantalı şehir kuryesi.'],'Baggy hoodie, beanie, board on his back.':['Мешковатая толстовка, шапка и скейт за спиной.','Bol kapüşonlu, bere takan, sırtında kaykay olan çocuk.'],'Neon jacket and a flowing pink ponytail.':['Неоновая куртка и розовый хвост.','Neon ceket ve uçuşan pembe at kuyruğu.'],'Techwear teen with HUD visor and jetpack.':['Подросток в техно-одежде с визором и джетпаком.','Vizörlü ve jetpackli teknoloji giyimli genç.'],'Pro athlete in a striped kit.':['Профи-спортсмен в полосатой форме.','Çizgili formalı profesyonel sporcu.'],'Steel body, blinking antenna.':['Стальное тело и мигающая антенна.','Çelik gövde, yanıp sönen anten.'],'Futuristic ninja with an energy blade.':['Футуристический ниндзя с энергетическим клинком.','Enerji bıçaklı fütüristik ninja.'],'Space suit with a glass helmet.':['Скафандр со стеклянным шлемом.','Cam kasklı uzay giysisi.'],'Hooded silhouette with a flowing cape.':['Силуэт в капюшоне с развевающимся плащом.','Kapüşonlu siluet ve dalgalanan pelerin.'],'Frozen crown and an orbiting frost shard.':['Ледяная корона и вращающийся осколок льда.','Buzdan taç ve yörüngedeki buz parçası.'],'Neon armor and a glowing katana.':['Неоновая броня и светящаяся катана.','Neon zırh ve parlayan katana.'],'A translucent ghost runner.':['Полупрозрачный призрак-бегун.','Yarı saydam hayalet koşucu.'],'Solid gold racing gear.':['Гоночная экипировка из чистого золота.','Saf altından yarış ekipmanı.'],'Horns, scales and fiery wings.':['Рога, чешуя и огненные крылья.','Boynuzlar, pullar ve ateşli kanatlar.'],'Starlit suit, orbiting planet.':['Звёздный костюм и планета на орбите.','Yıldızlı kostüm ve yörüngedeki gezegen.'],'Plasma hair and a crackling energy sphere.':['Плазменные волосы и потрескивающая сфера энергии.','Plazma saçlar ve çatırdayan enerji küresi.'],'Glitches in and out of reality.':['Мерцает на грани реальности.','Gerçeğin içinde ve dışında titreşir.'],'Crowned ruler of the city lights.':['Коронованный владыка городских огней.','Şehir ışıklarının taçlı hükümdarı.'],'Halo and living energy wings.':['Нимб и живые энергетические крылья.','Hale ve canlı enerji kanatları.'],'Void suit bending space around it.':['Костюм пустоты, искривляющий пространство.','Uzayı bükeren boşluk kostümü.']};
const TPAT=[[/^BUY (.+)$/,(i,a)=>['КУПИТЬ ','AL '][i]+a],[/^(.+) · OWNED$/,(i,a)=>tr(a)+' · '+['КУПЛЕНО','SAHİP'][i]],[/^([0-9]+) m$/,(i,a)=>a+[' м',' m'][i]],[/^✦ (.+) ✦$/,(i,a)=>'✦ '+tr(a)+' ✦'],
 [/^💎 REVIVE — ([0-9]+) NEON GEMS$/,(i,a)=>['💎 ВОЗРОДИТЬСЯ — '+a+' ГЕМОВ','💎 CANLAN — '+a+' ELMAS'][i]],[/^CONFIRM: spend ([0-9]+) 💎$/,(i,a)=>['ПОДТВЕРДИТЬ: потратить '+a+' 💎','ONAYLA: '+a+' 💎 harca'][i]],
 [/^Daily reward day ([0-9]+): (.*)$/,(i,a,b)=>['Ежедневная награда, день '+a+': '+b,'Günlük ödül, gün '+a+': '+b][i]],[/^🏆 (.+?) [+]([0-9]+)🪙(.*)$/,(i,t,c,r)=>'🏆 '+tr(t)+' +'+c+'🪙'+r],[/^Earn ([0-9]+) coins in total$/,(i,a)=>['Заработайте '+a+' монет за всё время','Toplamda '+a+' madeni para kazanın'][i]]];
Object.assign(DICT, {
  'Progress could not be saved on this device.': ['Не удалось сохранить прогресс на устройстве.', 'İlerleme bu cihaza kaydedilemedi.'],
  'Cloud save unavailable': ['Облачное сохранение недоступно', 'Bulut kaydı kullanılamıyor']
});

Object.assign(DICT, {
  'Explore Moscow': ['Исследуй Москву', 'Moskova’yı keşfet'],
  'My collection': ['Моя коллекция', 'Koleksiyonum'],
  'New landmark': ['Новая достопримечательность', 'Yeni keşif'],
  'Fact of the day': ['Факт дня', 'Günün bilgisi'],
  'Did you know?': ['Знаешь ли ты?', 'Biliyor muydun?'],
  'Run past a landmark to collect its card.': ['Пробеги мимо достопримечательности, чтобы получить карточку.', 'Kart almak için bir simge yapının yanından geç.'],
  'Source': ['Источник', 'Kaynak'],
  'Reward collected': ['Награда получена', 'Ödül alındı'],
  'First correct answer': ['За первый верный ответ', 'İlk doğru cevap'],
  'Correct!': ['Верно!', 'Doğru!'],
  'Try again': ['Попробуй ещё раз', 'Tekrar dene']
});

Object.assign(DICT, {
  'Missions': ['Задания','Görevler'],
  'Daily streak': ['Серия входов','Giriş serisi'],
  'Today': ['Сегодня','Bugün'],
  'Boxes': ['Боксы','Kutular'],
  'Upgrades': ['Улучшения','Yükseltmeler'],
  'Upgraded': ['Улучшено','Yükseltildi'],
  'sec': ['сек.','sn.'],
  'Runs': ['Забеги','Koşular'],
  'Quizzes': ['Викторины','Testler'],
  'Landmarks': ['Места','Yerler'],
  'Guaranteed': ['Гарантировано','Garantili'],
  'Claim': ['Забрать','Al'],
  'Open': ['Открыть','Aç']
});

Object.assign(DICT, {
  'Graphics': ['Графика','Grafik'],
  'Adaptive': ['Авто','Otomatik'],
  'Battery saver': ['Экономия','Tasarruf'],
  'High': ['Высокая','Yüksek']
});
