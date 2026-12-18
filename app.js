'use strict';

(() => {
  /* ══ 1. HERO REAL PHOTO SCENES ══ */
  const HERO_SCENES = [
    {
      tag: '01 / СКАТНАЯ КРОВЛЯ МКД',
      loc: 'Миасс · оцинкованный лист',
      src: 'img/vk/pitched-ridge.jpg',
      alt: 'Капитальный ремонт скатной оцинкованной кровли МКД в Миассе',
      pos: 'center 32%'
    },
    {
      tag: '02 / НАПЛАВЛЯЕМАЯ КРОВЛЯ',
      loc: 'Миасс · Технониколь + горелка',
      src: 'img/vk/torch-master.jpg',
      alt: 'Кровельщик наплавляет рулонный материал Технониколь газовой горелкой в Миассе',
      pos: 'center 28%'
    },
    {
      tag: '03 / РЕМОНТ РИЗОЛИНОМ',
      loc: 'Миасс · фольгированный слой',
      src: 'img/vk/rizolin-miass.jpg',
      alt: 'Ремонт кровли МКД самоклеящимся фольгированным Ризолином в Миассе',
      pos: 'center 30%'
    }
  ];

  const heroImg = document.getElementById('heroSceneImg');
  const heroTag = document.getElementById('heroSceneTag');
  const heroLoc = document.getElementById('heroSceneLoc');
  const heroTabs = document.querySelectorAll('[data-hero-scene]');

  heroTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.heroScene);
      const scene = HERO_SCENES[idx];
      if (!scene) return;

      heroTabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      heroImg.classList.add('is-swapping');
      window.setTimeout(() => {
        heroImg.src = scene.src;
        heroImg.alt = scene.alt;
        heroImg.style.objectPosition = scene.pos;
        heroTag.textContent = scene.tag;
        heroLoc.textContent = scene.loc;
        heroImg.classList.remove('is-swapping');
      }, 110);
    });
  });

  /* ══ 2. SIGNATURE FEATURE #1: INTERACTIVE BEFORE / AFTER CURTAIN ══ */
  const COMPARE_CASES = [
    {
      place: 'МИАСС · МКД',
      year: 'ОКТЯБРЬ 2022',
      title: 'Восстановление кирпичной вентшахты и колпака',
      beforeImg: 'img/vk/vent-before.jpg',
      afterImg: 'img/vk/vent-after.jpg',
      beforeAlt: 'Разрушенная кирпичная вентшахта на крыше МКД до ремонта',
      afterAlt: 'Отремонтированная вентшахта с новым оцинкованным колпаком после ремонта',
      beforeText: 'Выкрошенная кирпичная кладка шахты, старый ржавый погнутый козырёк и разрушенные примыкания у основания — осадки заливали вентканалы и плиты перекрытия.',
      afterText: 'Демонтировали старое железо, восстановили и оштукатурили кладку, сварили силовой каркас из профильной трубы, собрали двускатный оцинкованный колпак и завели новый рулонный ковёр.',
      tags: ['Сварной каркас', 'Оцинкованная сталь', 'Примыкания МКД'],
      briefPreset: {
        objectType: 'Плоская кровля МКД',
        problem: 'Ремонт вентшахт, парапетов или примыканий',
        area: 120
      }
    },
    {
      place: 'МИАСС · ПЛОСКАЯ КРОВЛЯ МКД',
      year: 'ОКТЯБРЬ 2022',
      title: 'От цементной стяжки до готового ковра МКД',
      beforeImg: 'img/vk/mkd-before.jpg',
      afterImg: 'img/vk/mkd-after.jpg',
      beforeAlt: 'Подготовленная цементно-песчаная стяжка на кровле МКД перед наплавлением',
      afterAlt: 'Готовая плоская наплавляемая кровля МКД с новыми козырьками вентшахт',
      beforeText: 'После снятия старого промокшего покрытия восстановили уклонообразующую цементно-песчаную стяжку и подготовили основание под гидроизоляцию.',
      afterText: 'Провели праймирование, наплавили сплошной битумно-полимерный ковёр с герметичными нахлёстами, проклеили примыкания и закрыли вентшахты новыми оцинкованными навесами.',
      tags: ['Стяжка основания', 'Наплавляемая кровля', 'Капремонт МКД'],
      briefPreset: {
        objectType: 'Плоская кровля МКД',
        problem: 'Капитальный ремонт покрытия',
        area: 450
      }
    },
    {
      place: 'ЧЕЛЯБИНСКАЯ ОБЛ. · ПРОМОБЪЕКТ',
      year: 'АРХИВ КРОВЛИ74',
      title: 'Промышленный объект «Галерея 1200»',
      beforeImg: 'img/vk/gallery-before.jpg',
      afterImg: 'img/vk/gallery-after.jpg',
      beforeAlt: 'Наклонная промышленная галерея перед заменой кровельного покрытия и обшивки',
      afterAlt: 'Промышленная галерея с новым профлистом и обшивкой, монтаж с автокраном',
      beforeText: 'Высотная наклонная транспортная галерея на действующем предприятии: изношенное покрытие и необходимость замены листов в зимних условиях.',
      afterText: 'Организовали подачу металла краном, выполнили замену кровельного и стенового профлиста по обновлённой обрешётке с соблюдением допусков по высотным работам.',
      tags: ['Профлист', 'Автокран', 'Зимний монтаж'],
      briefPreset: {
        objectType: 'Промздание, склад или гараж',
        problem: 'Замена шифера на профлист / монтаж водостока',
        area: 600
      }
    }
  ];

  let activeCompareIdx = 0;
  const curtainStage = document.getElementById('curtainStage');
  const curtainRange = document.getElementById('curtainRange');
  const curtainBeforeImg = document.getElementById('curtainBeforeImg');
  const curtainAfterImg = document.getElementById('curtainAfterImg');
  const curtainReadout = document.getElementById('curtainReadout');
  const presetBtns = document.querySelectorAll('[data-split-set]');
  const dossierTabs = document.querySelectorAll('[data-compare-idx]');

  const dossierPlace = document.getElementById('dossierPlace');
  const dossierYear = document.getElementById('dossierYear');
  const dossierTitle = document.getElementById('dossierTitle');
  const dossierBeforeText = document.getElementById('dossierBeforeText');
  const dossierAfterText = document.getElementById('dossierAfterText');
  const dossierTags = document.getElementById('dossierTags');
  const dossierApplyBtn = document.getElementById('dossierApplyBtn');

  function setSplit(val) {
    const clamped = Math.max(0, Math.min(100, Math.round(Number(val))));
    curtainStage.style.setProperty('--split', `${clamped}%`);
    curtainRange.value = String(clamped);
    curtainReadout.textContent = `РАЗДЕЛИТЕЛЬ: ${clamped}%`;
    presetBtns.forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.splitSet) === clamped);
    });
  }

  curtainRange.addEventListener('input', (e) => {
    setSplit(e.target.value);
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setSplit(btn.dataset.splitSet);
    });
  });

  function renderCompareCase(idx) {
    const item = COMPARE_CASES[idx];
    if (!item) return;
    activeCompareIdx = idx;

    dossierTabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    curtainBeforeImg.src = item.beforeImg;
    curtainBeforeImg.alt = item.beforeAlt;
    curtainAfterImg.src = item.afterImg;
    curtainAfterImg.alt = item.afterAlt;

    dossierPlace.textContent = item.place;
    dossierYear.textContent = item.year;
    dossierTitle.textContent = item.title;
    dossierBeforeText.textContent = item.beforeText;
    dossierAfterText.textContent = item.afterText;
    dossierTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
    setSplit(50);
  }

  dossierTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderCompareCase(Number(btn.dataset.compareIdx)));
  });

  /* ══ 3. SIGNATURE FEATURE #2: INTERACTIVE ROOF CROSS-SECTION EXPLORER ══ */
  const ROOF_SYSTEMS = [
    {
      code: 'СИСТЕМА 01 · ПЛОСКАЯ КРОВЛЯ МКД',
      title: 'Наплавляемая кровля Технониколь / Унифлекс ТПП',
      desc: 'Основной способ капитального и текущего ремонта плоских крыш жилых домов и коммерческих зданий. Держит стоячую талую воду и перепады температур Урала.',
      photo: 'img/vk/torch-master.jpg',
      photoAlt: 'Наплавление рулонного материала Технониколь газовой горелкой',
      photoBadge: 'МИАСС · ТЕХНОНИКОЛЬ',
      bullets: [
        'Подготовка основания, ремонт стяжки и промазка праймером',
        'Наплавление пропановой горелкой с проваркой каждого нахлёста',
        'Установка кровельных аэраторов для отвода влаги из пирога',
        'Подача паллет материалов автокраном прямо на крышу МКД'
      ],
      briefPreset: {
        objectType: 'Плоская кровля МКД',
        problem: 'Капитальный ремонт покрытия',
        area: 450
      },
      layers: [
        {
          idx: '04',
          label: 'СЛОЙ 04 · ЗАЩИТНЫЙ ВЕРХНИЙ',
          name: 'Верхний ковёр с каменной посыпкой + аэраторы',
          sub: 'Защита битума от ультрафиолета и выход пара из пирога',
          thick: '4.5 мм',
          swatch: '#5B6166',
          risk: 'Без кровельных аэраторов запертая под ковром влага закипает на солнце, образует пузыри и рвёт швы при первом морозе.',
          fix: 'Ставим кровельные аэраторы, прокатываем валиком каждый продольный и торцевой шов с выходом битума по кромке.'
        },
        {
          idx: '03',
          label: 'СЛОЙ 03 · БАЗОВАЯ ГИДРОИЗОЛЯЦИЯ',
          name: 'Нижний наплавляемый слой (Унифлекс ТПП)',
          sub: 'Битумно-полимерная мембрана на прочной стеклоткани',
          thick: '4.0 мм',
          swatch: '#232220',
          risk: 'Дешёвый рубероид на картоне трескается через 2–3 зимы, особенно на стыках плит и в зоне водосточных воронок.',
          fix: 'Используем битумно-полимерные рулоны Технониколь / Унифлекс ТПП — они сохраняют эластичность в мороз и не гниют.'
        },
        {
          idx: '02',
          label: 'СЛОЙ 02 · ПРИМЫКАНИЯ И ПРАЙМЕР',
          name: 'Битумный праймер + завод на парапет и трубы',
          sub: 'Обеспыливание стяжки и герметизация вертикальных стыков',
          thick: '0.3 мм',
          swatch: '#C4491D',
          risk: '8 из 10 протечек на крышах МКД начинаются именно в местах примыкания к парапетам, вентшахтам и выходам на крышу.',
          fix: 'Грунтуем основание праймером, заводим материал на вертикаль с галтелью и закрываем верх оцинкованным фартуком.'
        },
        {
          idx: '01',
          label: 'СЛОЙ 01 · НЕСУЩЕЕ ОСНОВАНИЕ',
          name: 'Цементно-песчаная стяжка и разуклонка',
          sub: 'Ровный уклон к воронкам без застойных луж',
          thick: '40–60 мм',
          swatch: '#A7A196',
          risk: 'Крошащаяся стяжка и провалы собирают лужи — вода находит микротрещины и уходит в квартиры верхних этажей.',
          fix: 'Вырубаем мокрые участки, заливаем свежую стяжку с правильным уклоном и сушим основание до наплавления.'
        }
      ]
    },
    {
      code: 'СИСТЕМА 02 · БЕЗОГНЕВАЯ ГИДРОИЗОЛЯЦИЯ',
      title: 'Ремонт фольгированным Ризолином и кровли балконов',
      desc: 'Когда на крыше много ступенчатых рёбер, деревянных узлов или нельзя работать открытым пламенем — применяем самоклеящийся фольгированный Ризолин и точечную гидроизоляцию балконов.',
      photo: 'img/vk/rizolin-miass.jpg',
      photoAlt: 'Укладка фольгированного Ризолина на крыше МКД в Миассе',
      photoBadge: 'МИАСС · РИЗОЛИН',
      bullets: [
        'Монтаж без открытого огня на сложных ступенчатых крышах',
        'Алюминиевая фольга отражает солнце и защищает битум от перегрева',
        'Ремонт козырьков и верхних плит балконов с заводом на стену фасада',
        'Быстрое локальное устранение течей в стыках панелей'
      ],
      briefPreset: {
        objectType: 'Балкон или козырёк',
        problem: 'Устранить протечку и вздутия',
        area: 20
      },
      layers: [
        {
          idx: '04',
          label: 'СЛОЙ 04 · ФОЛЬГИРОВАННАЯ ЗАЩИТА',
          name: 'Алюминиевое покрытие Ризолина',
          sub: 'Отражает УФ-лучи и снижает нагрев кровли летом',
          thick: 'фольга',
          swatch: '#B9C0C5',
          risk: 'Обычная мастика на балконах и козырьках быстро высыхает на солнце и трескается по краю плиты.',
          fix: 'Фольгированный слой Ризолина не боится ультрафиолета и плотно облегает сложный рельеф ребристых плит.'
        },
        {
          idx: '03',
          label: 'СЛОЙ 03 · САМОКЛЕЯЩИЙСЯ БИТУМ',
          name: 'Модифицированный клейкий битумный состав',
          sub: 'Приклеивается намертво без газовой горелки',
          thick: '2.5 мм',
          swatch: '#262422',
          risk: 'На узких балконах и возле пластиковых окон открытое пламя горелки может повредить отделку или утеплитель.',
          fix: 'Раскатываем и прикатываем самоклеящийся Ризолин без огня либо аккуратно наплавляем узкий участок балконной плиты.'
        },
        {
          idx: '02',
          label: 'СЛОЙ 02 · ПРИМЫКАНИЕ К СТЕНЕ ФАСАДА',
          name: 'Завод полотна на фасадную стену + герметизация',
          sub: 'Перекрывает щель между плитой балкона и панелью дома',
          thick: '150 мм',
          swatch: '#C4491D',
          risk: 'Вода стекает прямо по фасаду дома за край балконной плиты и капает внутри остекления.',
          fix: 'Вычищаем примыкание, заводим гидроизоляцию вверх по стене и герметизируем верхнюю кромку.'
        },
        {
          idx: '01',
          label: 'СЛОЙ 01 · ОЧИЩЕННАЯ ПЛИТА / СТАРЫЙ КОВЁР',
          name: 'Подготовка и сушка поверхности',
          sub: 'Снятие отслоений, пыли и мха перед укладкой',
          thick: 'база',
          swatch: '#8F8A80',
          risk: 'Укладка материала поверх грязи или сырой крошки приводит к отрыву полотна при первом сильном ветре.',
          fix: 'Тщательно зачищаем основание и стыки, просушиваем и только после этого прикатываем рулон.'
        }
      ]
    },
    {
      code: 'СИСТЕМА 03 · СКАТНАЯ КРОВЛЯ И МЕТАЛЛ',
      title: 'Замена шифера на профлист С-44 и ремонт оцинковки',
      desc: 'Полная или частичная замена изношенного шифера и ржавых металлических скатов на оцинкованный лист и профлист С-44 — для жилых домов, частного сектора и промзданий.',
      photo: 'img/vk/proflist-c44.jpg',
      photoAlt: 'Замена старого шифера на новый профлист С-44 в Миассе',
      photoBadge: 'МИАСС · ПРОФЛИСТ С-44',
      bullets: [
        'Демонтаж старого шифера и замена сгнивших досок обрешётки',
        'Укладка жёсткого профлиста С-44 и оцинкованного покрытия',
        'Локальный ремонт ендов, коньков и обходов кирпичных труб',
        'Наращивание карнизных свесов (до 500 мм) и установка ограждений'
      ],
      briefPreset: {
        objectType: 'Скатная крыша (шифер / металл)',
        problem: 'Замена шифера на профлист / монтаж водостока',
        area: 180
      },
      layers: [
        {
          idx: '04',
          label: 'СЛОЙ 04 · ДОБОРНЫЕ УЗЛЫ И КОНЁК',
          name: 'Коньки, фартуки труб и кровельное ограждение',
          sub: 'Защита от задувания снега и герметичный обход шахт',
          thick: '0.5–0.7 мм',
          swatch: '#8E99A2',
          risk: 'При боковом ветре снег набивается под плохо подогнанный конёк и в зазоры вокруг кирпичных дымоходов.',
          fix: 'Обшиваем трубы и вентшахты оцинкованными коробами, ставим плотные фартуки примыкания и коньковые планки.'
        },
        {
          idx: '03',
          label: 'СЛОЙ 03 · ОСНОВНОЕ ПОКРЫТИЕ',
          name: 'Профлист С-44 или оцинкованный профильный лист',
          sub: 'Высокая волна держит уральскую снеговую нагрузку',
          thick: '44 мм волна',
          swatch: '#CBD1D6',
          risk: 'Тонкий стеновой лист прогибается под мокрым снегом, а старый шифер трескается при чистке и ходьбе.',
          fix: 'Ставим несущий профлист С-44 с правильным нахлёстом волн и кровельными саморезами с EPDM-шайбой.'
        },
        {
          idx: '02',
          label: 'СЛОЙ 02 · ЕНДОВЫ И ОБРЕШЁТКА',
          name: 'Новая сухая обрешётка + усиленная ендова',
          sub: 'Жёсткая геометрия ската без провалов',
          thick: '25–40 мм',
          swatch: '#C48A47',
          risk: 'Ендова собирает максимум воды и льда со смежных скатов — при неверном нахлёсте она течёт первой.',
          fix: 'Меняем гнилую обрешётку (реальный кейс — ремонт ендовы на ул. Калинина) и заводим широкую металлическую ендову.'
        },
        {
          idx: '01',
          label: 'СЛОЙ 01 · СТРОПИЛЬНАЯ СИСТЕМА',
          name: 'Ревизия стропил и наращивание карнизов',
          sub: 'Усиление несущих узлов и защита фасада от капель',
          thick: 'каркас',
          swatch: '#6B5642',
          risk: 'Короткий карнизный свес оставляет стены и отмостку под постоянным потоком воды с крыши.',
          fix: 'Усиливаем ослабленные стропила и при необходимости наращиваем карнизный вылет до 500 мм.'
        }
      ]
    },
    {
      code: 'СИСТЕМА 04 · КРОВЕЛЬНЫЕ УЗЛЫ И ВЫСОТКА',
      title: 'Вентшахты, парапеты, водостоки и межпанельные швы',
      desc: 'Берём в работу самые проблемные места зданий: разрушенные вентшахты, парапетные фартуки, наружные водосточные трубы МКД и герметизацию межпанельных швов.',
      photo: 'img/vk/parapet-seam.jpg',
      photoAlt: 'Оцинкованный парапетный фартук и примыкание на крыше МКД в Миассе',
      photoBadge: 'МИАСС · ПАРАПЕТЫ И УЗЛЫ',
      bullets: [
        'Сварка каркасов и монтаж оцинкованных колпаков на вентшахты',
        'Устройство оцинкованных парапетных фартуков вдоль края МКД',
        'Монтаж наружных оцинкованных водосточных труб и отводов',
        'Ремонт межпанельных швов (промальп) и работы с автовышки 45 м'
      ],
      briefPreset: {
        objectType: 'Плоская кровля МКД',
        problem: 'Ремонт вентшахт, парапетов или примыканий',
        area: 100
      },
      layers: [
        {
          idx: '04',
          label: 'УЗЕЛ 04 · КОЛПАКИ ВЕНТШАХТ',
          name: 'Двускатный оцинкованный колпак на сварной раме',
          sub: 'Перекрывает попадание дождя и снега в каналы вентиляции',
          thick: 'оцинковка',
          swatch: '#9AA4AC',
          risk: 'Проржавевшие плоские листы срывает ветром, а разрушенный кирпич падает прямо на новый кровельный ковёр.',
          fix: 'Восстанавливаем кладку, варим раму из профильной трубы и крепим жёсткий двускатный оцинкованный колпак.'
        },
        {
          idx: '03',
          label: 'УЗЕЛ 03 · ПАРАПЕТНЫЕ ФАРТУКИ',
          name: 'Оцинкованное накрытие парапета с капельником',
          sub: 'Отводит воду от торца стены и защищает край ковра',
          thick: '0.55 мм',
          swatch: '#7B858C',
          risk: 'Без металлического фартука верх парапета намокает, промерзает и отрывает гидроизоляцию от стены.',
          fix: 'Собираем ровный оцинкованный фартук с фальцевым стыком и герметизацией примыканий.'
        },
        {
          idx: '02',
          label: 'УЗЕЛ 02 · ВОДОСТОЧНАЯ СИСТЕМА',
          name: 'Наружные оцинкованные трубы, колена и воронки',
          sub: 'Организованный сброс воды без разрушения фасада',
          thick: 'Ø 150 мм',
          swatch: '#555E65',
          risk: 'Оторванный отвод или забитая воронка превращают край крыши в ледяную глыбу и замачивают стены.',
          fix: 'Монтируем новые оцинкованные водосточные трубы и колена на надёжных стеновых ухватах.'
        },
        {
          idx: '01',
          label: 'УЗЕЛ 01 · МЕЖПАНЕЛЬНЫЕ ШВЫ И ФАСАД',
          name: 'Промышленный альпинизм и автовышка до 45 м',
          sub: 'Когда течь идёт не с крыши, а через верхний стык панелей',
          thick: 'до 45 м',
          swatch: '#C4491D',
          risk: 'Часто жильцы верхнего этажа думают на крышу, а вода заходит через рассохшийся межпанельный шов под парапетом.',
          fix: 'Проверяем стык снаружи и герметизируем швы промальпом или с автовышки без привлечения сторонних подрядчиков.'
        }
      ]
    }
  ];

  let activeSysIdx = 0;
  let activeLayerIdx = 0;

  const sysTabs = document.querySelectorAll('[data-sys-idx]');
  const sysCode = document.getElementById('sysCode');
  const strataStack = document.getElementById('strataStack');
  const inspLayerNum = document.getElementById('inspLayerNum');
  const inspLayerTitle = document.getElementById('inspLayerTitle');
  const inspLayerRisk = document.getElementById('inspLayerRisk');
  const inspLayerFix = document.getElementById('inspLayerFix');
  const sysPhoto = document.getElementById('sysPhoto');
  const sysPhotoBadge = document.getElementById('sysPhotoBadge');
  const sysTitle = document.getElementById('sysTitle');
  const sysDesc = document.getElementById('sysDesc');
  const sysBullets = document.getElementById('sysBullets');
  const sysSelectBtn = document.getElementById('sysSelectBtn');

  function renderLayerDetail(sys, layerIdx) {
    activeLayerIdx = layerIdx;
    const layer = sys.layers[layerIdx];
    if (!layer) return;

    strataStack.querySelectorAll('.stratum-btn').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === layerIdx);
      btn.setAttribute('aria-pressed', String(i === layerIdx));
    });

    inspLayerNum.textContent = layer.label;
    inspLayerTitle.textContent = layer.name;
    inspLayerRisk.textContent = layer.risk;
    inspLayerFix.textContent = layer.fix;
  }

  function renderSystem(idx) {
    const sys = ROOF_SYSTEMS[idx];
    if (!sys) return;
    activeSysIdx = idx;

    sysTabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });

    sysCode.textContent = sys.code;
    sysPhoto.src = sys.photo;
    sysPhoto.alt = sys.photoAlt;
    sysPhotoBadge.textContent = sys.photoBadge;
    sysTitle.textContent = sys.title;
    sysDesc.textContent = sys.desc;
    sysBullets.innerHTML = sys.bullets.map((b) => `<li>${b}</li>`).join('');

    strataStack.innerHTML = sys.layers.map((layer, i) => `
      <button class="stratum-btn ${i === 0 ? 'is-active' : ''}" type="button" data-layer-idx="${i}" aria-pressed="${i === 0}">
        <span class="stratum-idx">${layer.idx}</span>
        <span class="stratum-swatch" style="background:${layer.swatch};" aria-hidden="true"></span>
        <span class="stratum-meta">
          <span class="stratum-name">${layer.name}</span>
          <span class="stratum-sub">${layer.sub}</span>
        </span>
        <span class="stratum-thick">${layer.thick}</span>
      </button>
    `).join('');

    strataStack.querySelectorAll('.stratum-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        renderLayerDetail(sys, Number(btn.dataset.layerIdx));
      });
    });

    renderLayerDetail(sys, 0);
  }

  sysTabs.forEach((btn) => {
    btn.addEventListener('click', () => renderSystem(Number(btn.dataset.sysIdx)));
  });

  /* ══ 4. OBJECT ARCHIVE (12 REAL VK PHOTOS + FILTER + LIGHTBOX) ══ */
  const OBJECTS = [
    {
      id: '01',
      cat: 'pitched',
      catLabel: 'СКАТНАЯ И ПРОМ',
      wide: true,
      title: 'Замена старого шифера на профлист С-44',
      loc: 'Миасс · архив',
      mat: 'Профлист С-44 + новая обрешётка',
      src: 'img/vk/proflist-c44.jpg',
      desc: 'Поэтапный демонтаж старого треснувшего шифера, переборка обрешётки и монтаж нового жёсткого профлиста С-44.',
      briefPreset: { objectType: 'Скатная крыша (шифер / металл)', problem: 'Замена шифера на профлист / монтаж водостока', area: 240 }
    },
    {
      id: '02',
      cat: 'flat',
      catLabel: 'ПЛОСКАЯ МКД',
      wide: false,
      title: 'Наплавление «Технониколь» газовой горелкой',
      loc: 'Миасс · 2023',
      mat: 'Технониколь / Унифлекс',
      src: 'img/vk/torch-master.jpg',
      desc: 'Укладка рулонной битумно-полимерной кровли на праймированное основание с прогревом швов пропановой горелкой.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Капитальный ремонт покрытия', area: 350 }
    },
    {
      id: '03',
      cat: 'pitched',
      catLabel: 'СКАТНАЯ И ПРОМ',
      wide: false,
      title: 'Капитальный ремонт скатной оцинкованной кровли МКД',
      loc: 'Миасс · 2026',
      mat: 'Оцинкованный профлист и конёк',
      src: 'img/vk/pitched-ridge.jpg',
      desc: 'Полная замена кровельного покрытия многоквартирного дома с обшивкой вентиляционных шахт и устройством ровного конька вдоль всего здания.',
      briefPreset: { objectType: 'Скатная крыша (шифер / металл)', problem: 'Капитальный ремонт покрытия', area: 500 }
    },
    {
      id: '04',
      cat: 'nodes',
      catLabel: 'УЗЛЫ И ВЫСОТКА',
      wide: false,
      title: 'Оцинкованный парапетный фартук на МКД',
      loc: 'Миасс · 2023',
      mat: 'Оцинковка + рулонное примыкание',
      src: 'img/vk/parapet-seam.jpg',
      desc: 'Монтаж нового металлического парапета и герметичное заведение битумного ковра на вертикальный борт крыши.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Ремонт вентшахт, парапетов или примыканий', area: 140 }
    },
    {
      id: '05',
      cat: 'nodes',
      catLabel: 'УЗЛЫ И ВЫСОТКА',
      wide: false,
      title: 'Ремонт крыши МКД фольгированным Ризолином',
      loc: 'Миасс · 2022',
      mat: 'Самоклеящийся Ризолин',
      src: 'img/vk/rizolin-miass.jpg',
      desc: 'Безогневая укладка фольгированного Ризолина на ступенчатых участках и козырьках многоквартирного дома.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Устранить протечку и вздутия', area: 120 }
    },
    {
      id: '06',
      cat: 'flat',
      catLabel: 'ПЛОСКАЯ МКД',
      wide: true,
      title: 'Ребристая кровля МКД и узел внутренней воронки',
      loc: 'Миасс · 2026',
      mat: 'Наплавляемый ковёр с посыпкой',
      src: 'img/vk/pitched-wide.jpg',
      desc: 'Перекрытие сложной ребристой крыши жилого дома с тщательной проклейкой лотка и узла внутреннего водостока.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Капитальный ремонт покрытия', area: 480 }
    },
    {
      id: '07',
      cat: 'pitched',
      catLabel: 'СКАТНАЯ И ПРОМ',
      wide: false,
      title: 'Оцинкованный фартук примыкания к трубе',
      loc: 'Миасс · 2026',
      mat: 'Оцинкованная сталь + гидроизоляция',
      src: 'img/vk/pitched-chimney.jpg',
      desc: 'Изготовление и подгонка плотного металлического фартука вокруг бетонной шахты на ребристой кровле МКД.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Ремонт вентшахт, парапетов или примыканий', area: 100 }
    },
    {
      id: '08',
      cat: 'flat',
      catLabel: 'ПЛОСКАЯ МКД',
      wide: false,
      title: 'Кровля МКД с кровельным аэратором',
      loc: 'Миасс · 2022',
      mat: 'Битумный ковёр + аэраторы',
      src: 'img/vk/mkd-aerator.jpg',
      desc: 'Завершённая плоская крыша с установленным аэратором для просушки кровельного пирога и новыми навесами на вентшахтах.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Капитальный ремонт покрытия', area: 420 }
    },
    {
      id: '09',
      cat: 'nodes',
      catLabel: 'УЗЛЫ И ВЫСОТКА',
      wide: false,
      title: 'Подъём паллет «Технониколь» автокраном на МКД',
      loc: 'Челябинская обл. · 2024',
      mat: 'Автокран АК-25 + Технониколь',
      src: 'img/vk/crane-mkd.jpg',
      desc: 'Организуем собственную логистику на объекте: подаём поддоны с рулонными материалами прямо на крышу 5-этажного дома.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Капитальный ремонт покрытия', area: 550 }
    },
    {
      id: '10',
      cat: 'flat',
      catLabel: 'ПЛОСКАЯ МКД',
      wide: false,
      title: 'Гидроизоляция кровли и козырька балкона МКД',
      loc: 'Миасс · 2023',
      mat: 'Наплавляемый битумный материал',
      src: 'img/vk/balcony-roof.jpg',
      desc: 'Сплошная гидроизоляция верхней плиты балкона с герметичным заводом материала на стену фасада.',
      briefPreset: { objectType: 'Балкон или козырёк', problem: 'Устранить протечку и вздутия', area: 15 }
    },
    {
      id: '11',
      cat: 'nodes',
      catLabel: 'УЗЛЫ И ВЫСОТКА',
      wide: false,
      title: 'Монтаж оцинкованной водосточной трубы МКД',
      loc: 'Миасс · 2022',
      mat: 'Оцинкованные трубы и колена',
      src: 'img/vk/drain-pipe.jpg',
      desc: 'Установка новой наружной водосточной системы вдоль фасада жилого дома с жёстким креплением отводов.',
      briefPreset: { objectType: 'Плоская кровля МКД', problem: 'Замена шифера на профлист / монтаж водостока', area: 80 }
    },
    {
      id: '12',
      cat: 'pitched',
      catLabel: 'СКАТНАЯ И ПРОМ',
      wide: true,
      title: 'Промышленный объект «Галерея 1200»',
      loc: '74 регион · промзона',
      mat: 'Профлист и высотный монтаж',
      src: 'img/vk/gallery-after.jpg',
      desc: 'Замена кровельного и стенового профлиста наклонной промышленной галереи с использованием автокрана в зимний период.',
      briefPreset: { objectType: 'Промздание, склад или гараж', problem: 'Замена шифера на профлист / монтаж водостока', area: 700 }
    }
  ];

  let currentFilter = 'all';
  let visibleObjects = [...OBJECTS];
  let lbIndex = 0;

  const objectsGrid = document.getElementById('objectsGrid');
  const filterBtns = document.querySelectorAll('[data-filter]');

  function renderObjects(filter) {
    currentFilter = filter;
    visibleObjects = filter === 'all' ? OBJECTS : OBJECTS.filter((o) => o.cat === filter);

    objectsGrid.innerHTML = visibleObjects.map((obj, idx) => {
      const wideClass = filter === 'all' && obj.wide ? ' is-wide' : '';
      return `
        <button class="obj-card${wideClass}" type="button" data-obj-idx="${idx}">
          <div class="obj-media">
            <img src="${obj.src}" alt="${obj.title}" loading="lazy">
            <span class="obj-index">#${obj.id}</span>
          </div>
          <div class="obj-meta">
            <h3 class="obj-title">${obj.title}</h3>
            <span class="obj-loc">${obj.loc}</span>
          </div>
        </button>
      `;
    }).join('');

    objectsGrid.querySelectorAll('.obj-card').forEach((card) => {
      card.addEventListener('click', () => openLightbox(Number(card.dataset.objIdx)));
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderObjects(btn.dataset.filter);
    });
  });

  /* ── Lightbox ── */
  const lightbox = document.getElementById('lightbox');
  const lbCounter = document.getElementById('lbCounter');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbLoc = document.getElementById('lbLoc');
  const lbMat = document.getElementById('lbMat');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbOrderBtn = document.getElementById('lbOrderBtn');

  function updateLightbox(idx) {
    const total = visibleObjects.length;
    lbIndex = (idx + total) % total;
    const item = visibleObjects[lbIndex];
    if (!item) return;

    lbCounter.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCat.textContent = item.catLabel;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbLoc.textContent = item.loc;
    lbMat.textContent = item.mat;
  }

  function openLightbox(idx) {
    updateLightbox(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lbPrev.addEventListener('click', () => updateLightbox(lbIndex - 1));
  lbNext.addEventListener('click', () => updateLightbox(lbIndex + 1));
  document.querySelectorAll('[data-lb-close]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightbox(lbIndex - 1);
    if (e.key === 'ArrowRight') updateLightbox(lbIndex + 1);
  });

  /* ══ 5. INTERACTIVE REPAIR BRIEF BUILDER → VK ══ */
  const briefState = {
    objectType: 'Плоская кровля МКД',
    problem: 'Устранить протечку и вздутия',
    area: 120,
    city: 'г. Миасс',
    comment: ''
  };

  const areaSlider = document.getElementById('areaSlider');
  const areaReadout = document.getElementById('areaReadout');
  const areaPills = document.querySelectorAll('[data-area]');
  const briefComment = document.getElementById('briefComment');
  const ticketApproach = document.getElementById('ticketApproach');
  const ticketPreview = document.getElementById('ticketPreview');
  const sendVkBtn = document.getElementById('sendVkBtn');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const copyBriefText = document.getElementById('copyBriefText');

  function getRecommendedApproach() {
    const obj = briefState.objectType;
    const prob = briefState.problem;
    if (obj.includes('Балкон')) {
      return 'Безогневой фольгированный Ризолин или наплавление с заводом на стену';
    }
    if (obj.includes('Скатная') || prob.includes('шифера')) {
      return 'Профлист С-44 / оцинкованный лист + ревизия обрешётки и ендов';
    }
    if (prob.includes('вентшахт')) {
      return 'Сварной каркас + оцинкованные колпаки, парапетные фартуки и примыкания';
    }
    return 'Наплавляемая кровля Технониколь / Унифлекс ТПП + кровельные аэраторы';
  }

  function buildBriefMessage() {
    const areaLabel = briefState.area >= 1200 ? 'более 1 200 м²' : `~${briefState.area} м²`;
    const lines = [
      'Здравствуйте! Нужен расчёт по ремонту кровли:',
      `• Объект: ${briefState.objectType}`,
      `• Задача: ${briefState.problem}`,
      `• Площадь: ${areaLabel}`,
      `• Город: ${briefState.city}`
    ];
    if (briefState.comment.trim()) {
      lines.push(`• Комментарий: ${briefState.comment.trim()}`);
    }
    lines.push('Подскажите, когда сможете посмотреть крышу или оценить по фото?');
    return lines.join('\n');
  }

  function syncBriefUI() {
    document.querySelectorAll('.chip-grid').forEach((grid) => {
      const group = grid.dataset.group;
      const val = briefState[group];
      grid.querySelectorAll('.chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.val === val);
      });
    });

    areaSlider.value = String(briefState.area);
    areaReadout.textContent = briefState.area >= 1200 ? '1 200+ м²' : `${briefState.area} м²`;
    areaPills.forEach((pill) => {
      pill.classList.toggle('is-active', Number(pill.dataset.area) === briefState.area);
    });

    ticketApproach.textContent = getRecommendedApproach();
    ticketPreview.textContent = buildBriefMessage();
  }

  function applyBriefPreset(preset) {
    if (!preset) return;
    if (preset.objectType) briefState.objectType = preset.objectType;
    if (preset.problem) briefState.problem = preset.problem;
    if (preset.area) briefState.area = preset.area;
    syncBriefUI();
    document.getElementById('brief').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('.chip-grid').forEach((grid) => {
    const group = grid.dataset.group;
    grid.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        briefState[group] = chip.dataset.val;
        syncBriefUI();
      });
    });
  });

  areaSlider.addEventListener('input', (e) => {
    briefState.area = Number(e.target.value);
    syncBriefUI();
  });

  areaPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      briefState.area = Number(pill.dataset.area);
      syncBriefUI();
    });
  });

  briefComment.addEventListener('input', (e) => {
    briefState.comment = e.target.value;
    syncBriefUI();
  });

  async function copyMessage() {
    const text = buildBriefMessage();
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      return true;
    }
  }

  copyBriefBtn.addEventListener('click', async () => {
    await copyMessage();
    copyBriefText.textContent = 'Текст скопирован ✓';
    window.setTimeout(() => {
      copyBriefText.textContent = 'Скопировать текст заявки';
    }, 2200);
  });

  sendVkBtn.addEventListener('click', () => {
    copyMessage();
  });

  /* Cross-links from Dossier, Layers, and Lightbox to Brief */
  dossierApplyBtn.addEventListener('click', () => {
    applyBriefPreset(COMPARE_CASES[activeCompareIdx].briefPreset);
  });

  sysSelectBtn.addEventListener('click', () => {
    applyBriefPreset(ROOF_SYSTEMS[activeSysIdx].briefPreset);
  });

  lbOrderBtn.addEventListener('click', () => {
    const item = visibleObjects[lbIndex];
    closeLightbox();
    if (item && item.briefPreset) {
      applyBriefPreset(item.briefPreset);
    }
  });

  /* ══ 6. MOBILE DRAWER ══ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function toggleDrawer(open) {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burgerBtn.addEventListener('click', () => toggleDrawer(true));
  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => toggleDrawer(false));
  });

  /* ══ INIT ══ */
  renderCompareCase(0);
  renderSystem(0);
  renderObjects('all');
  syncBriefUI();
})();
