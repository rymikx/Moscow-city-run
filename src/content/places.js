// The zone index refers to the game route. Real locations are described in the cards.
const PLACES = [
  {
    id: 'hist', zone: 0, source: 'Государственный исторический музей',
    name: ['State Historical Museum', 'Исторический музей', 'Devlet Tarih Müzesi'],
    story: [
      'The museum began in 1872. Its first visitors had to wait until 1883. Archaeology was at the heart of that first display.',
      'Музей на Красной площади родился в 1872 году. До открытия дверей прошло одиннадцать лет. Представь, каково было войти в первые залы в 1883 году и увидеть предметы, которые археологи вернули из земли.',
      'Müze 1872’de kuruldu. İlk ziyaretçiler 1883’e kadar bekledi. İlk sergide arkeolojik buluntular önemli bir yer tutuyordu.'
    ],
    fact: ['The museum stands at 1 Red Square.', 'У музея адрес, который легко запомнить, — Красная площадь, дом 1.', 'Müzenin adresi Kızıl Meydan, 1.'],
    question: ['When did visitors first enter?', 'В каком году открылась первая экспозиция?', 'İlk sergi hangi yıl açıldı?'],
    options: ['1872','1883','1912'], answer: 1
  },
  {
    id: 'manege', zone: 1, source: 'МВО «Манеж»',
    name: ['Central Manege', 'Центральный Манеж', 'Merkez Manej'],
    story: [
      'The Manege was built in 1817 for military exercises. The wooden roof spanned the hall without a row of columns blocking the way. Today the building hosts exhibitions.',
      'Манеж построили в 1817 году для военных упражнений. Колонны посреди зала помешали бы строю, и инженеры придумали, как перекрыть всё пространство деревянными конструкциями. Сегодня под этой крышей проходят выставки.',
      'Manej 1817’de askerî talimler için yapıldı. Ahşap çatı salonun ortasında sütun gerektirmiyordu. Bugün burada sergiler düzenleniyor.'
    ],
    fact: ['Construction took eight months.', 'Стройка заняла всего восемь месяцев.', 'İnşaat sekiz ay sürdü.'],
    question: ['How many months did construction take?', 'За сколько месяцев построили Манеж?', 'İnşaat kaç ay sürdü?'],
    options: ['8','18','36'], answer: 0
  },
  {
    id: 'bolshoi', zone: 2, source: 'Музей Большого театра · Культура.РФ',
    name: ['Bolshoi Theatre','Большой театр','Bolşoy Tiyatrosu'],
    story: [
      'The company traces its history to 1776, when Prince Urusov received permission to stage performances. Its early venues included a theatre on the Yauza. Today the historic stage faces Theatre Square.',
      'Историю Большого отсчитывают с 1776 года. Тогда князь Урусов получил разрешение устраивать представления. Среди первых площадок труппы был театр на Яузе. А знаменитая историческая сцена сегодня выходит на Театральную площадь.',
      'Tiyatronun tarihi 1776’da Prens Urusov’a gösteri düzenleme izni verilmesiyle başlar. İlk sahnelerden biri Yauza kıyısındaydı. Bugün tarihî sahne Tiyatro Meydanı’na bakıyor.'
    ],
    fact: ['The original permit lasted ten years.', 'Первое разрешение выдали на десять лет.', 'İlk izin on yıllıktı.'],
    question: ['When did the company begin?', 'С какого года театр ведёт свою историю?', 'Tiyatronun tarihi hangi yılda başlar?'],
    options: ['1817','1880','1776'], answer: 2
  },
  {
    id: 'pushkin', zone: 3, source: 'Правительство Москвы · «Московская скульптура»',
    name: ['Pushkin monument','Памятник Пушкину','Puşkin Anıtı'],
    story: [
      'The bronze poet has changed his view. The monument opened in 1880 by Tverskoy Boulevard. In 1950 it moved to the centre of Pushkin Square.',
      'У бронзового поэта менялся вид на город. В 1880 году памятник открыли в начале Тверского бульвара. В 1950-м фигуру перенесли в центр Пушкинской площади.',
      'Bronz şairin manzarası değişti. Anıt 1880’de Tverskoy Bulvarı başında açıldı. 1950’de Puşkin Meydanı’nın merkezine taşındı.'
    ],
    fact: ['The statue was cast in St Petersburg.', 'Бронзовую фигуру для Москвы отлили в Петербурге.', 'Heykel Sankt Petersburg’da döküldü.'],
    question: ['When was the monument moved?', 'Когда памятник переехал?', 'Anıt ne zaman taşındı?'],
    options: ['1880','1950','2000'], answer: 1
  },
  {
    id: 'turandot', zone: 4, source: 'Театр Вахтангова · «Московская скульптура»',
    name: ['Princess Turandot fountain','Фонтан «Принцесса Турандот»','Prenses Turandot Çeşmesi'],
    story: [
      'A stage character came out onto the Arbat. In 1922 Yevgeny Vakhtangov staged Princess Turandot. The fountain outside the theatre celebrates that production.',
      'На Арбате героиня спектакля вышла прямо на улицу. В 1922 году Евгений Вахтангов поставил «Принцессу Турандот». В память об этой постановке у театра появилась принцесса в центре фонтана.',
      'Bir sahne kahramanı Arbat’a çıktı. Yevgeni Vahtangov 1922’de Prenses Turandot’u sahneledi. Tiyatronun önündeki çeşme bu oyunu anıyor.'
    ],
    fact: ['The fountain honours the production’s 75th anniversary.', 'Открытие фонтана приурочили к 75-летию спектакля.', 'Çeşme oyunun 75. yılına adandı.'],
    question: ['Which anniversary did the fountain mark?', 'Какой юбилей спектакля отметили фонтаном?', 'Çeşme oyunun kaçıncı yılını kutladı?'],
    options: ['75','50','100'], answer: 0
  },
  {
    id: 'cathedral', zone: 5, source: 'Храм Христа Спасителя · История и воссоздание',
    name: ['Cathedral of Christ the Saviour','Храм Христа Спасителя','Kurtarıcı İsa Katedrali'],
    story: [
      'There are two chapters behind the familiar domes. The original cathedral was consecrated in 1883. The cathedral you see today was rebuilt on the same site.',
      'У знакомого силуэта над рекой две главы истории. Первый храм освятили в 1883 году. Здание, которое сегодня видно с набережной, воссоздали на прежнем месте.',
      'Nehir üzerindeki bu siluetin iki hikâyesi var. İlk katedral 1883’te kutsandı. Bugünkü yapı aynı yerde yeniden inşa edildi.'
    ],
    fact: ['The main and lower churches were consecrated separately.', 'В нижней части комплекса есть ещё один храм — Преображенский.', 'Komplekste ayrıca alt katta bir kilise var.'],
    question: ['When was the first cathedral consecrated?', 'В каком году освятили первый храм?', 'İlk katedral hangi yıl kutsandı?'],
    options: ['1776','1817','1883'], answer: 2
  },
  {
    id: 'ostankino', zone: 6, source: 'Останкинская телебашня · РТРС',
    name: ['Ostankino TV Tower','Останкинская телебашня','Ostankino TV Kulesi'],
    story: [
      'The tower was built as television switched from black and white to colour. In the game it appears on the final skyline. In Moscow it stands in Ostankino.',
      'Башню строили, когда телевидение переходило от чёрно-белой картинки к цветной. На игровом маршруте её видно в финальной зоне. В самой Москве башня стоит в Останкине.',
      'Kule siyah beyaz televizyondan renkli yayına geçilirken inşa edildi. Oyunda son bölgede görünür. Gerçekte Ostankino’dadır.'
    ],
    fact: ['A stair race finished on the observation deck at 337 metres.', 'Здесь устраивали забег по лестнице с финишем на смотровой площадке на высоте 337 метров.', 'Merdiven yarışının bitişi 337 metre yükseklikteki seyir katıydı.'],
    question: ['How high was the finish in metres?', 'На какой высоте был финиш забега в метрах?', 'Yarış kaç metre yükseklikte bitti?'],
    options: ['100','337','540'], answer: 1
  }
];
