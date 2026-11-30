/**
 * TALOSI COURSE DATA
 * Полная программа обучения: 12 модулей + бесконечная практика
 */

const COURSE_DATA = [
    // ================================================================
    // МОДУЛЬ 1: ПЕРВЫЕ ШАГИ, ПРИВЕТСТВИЯ И СВЯЗКА «SE»
    // ================================================================
    {
        id: 1,
        title: "Первые шаги",
        icon: "fa-shoe-prints",
        theory: "В Talosi нет склонений и спряжений. Местоимения: ai (я), eo (ты), sewa (он/она/оно). Если в настоящем времени нет глагола действия, между подлежащим и сказуемым ставится связка «se» (есть/является): «Ai se kanoa» (Я друг).",
        lessons: [
            {
                id: "1.1",
                title: "Приветствия и прощания",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «Tawelo»?",
                        options: ["Привет / Мир", "Спасибо", "Пока", "Извини"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Что сказать утром при встрече?",
                        options: ["Tawelo selano", "Tawelo nuako", "Mūko nōlo", "Kawina"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Привет, друг!»",
                        tiles: ["Tawelo,", "kanoa!", "aiwa", "se"],
                        correct: "Tawelo, kanoa!"
                    },
                    {
                        type: "dialogue",
                        speaker: "Kālo",
                        text: "Tawelo selano, kanoa!",
                        translation: "Доброе утро, друг!",
                        question: "Как ответить?",
                        options: ["Tawelo selano, Kālo!", "Mūko nōlo!", "Miseta!", "Kumo!"],
                        correct: 0
                    }
                ]
            },
            {
                id: "1.2",
                title: "Вежливость и базовые реакции",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «Спасибо»?",
                        options: ["aiwa", "lōta", "miseta", "ya"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Что ответить, когда тебе сказали «Aiwa» (Спасибо)?",
                        options: ["aonoha", "lōta", "kumo", "ao"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Извини, друг.»",
                        tiles: ["Miseta,", "kanoa.", "aiwa", "ya"],
                        correct: "Miseta, kanoa."
                    },
                    {
                        type: "dialogue",
                        speaker: "Nalia",
                        text: "Aiwa to honami!",
                        translation: "Спасибо за подарок!",
                        question: "Твой ответ:",
                        options: ["Aonoha, Nalia!", "Miseta!", "Tawelo nuako!", "Ao!"],
                        correct: 0
                    }
                ]
            },
            {
                id: "1.3",
                title: "Я, ты, он и связка «se»",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «Я друг»?",
                        options: ["Ai se kanoa.", "Ai kanoa se.", "Se ai kanoa.", "Eo se kanoa."],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Ты хороший человек.»",
                        tiles: ["Eo", "se", "lina", "kanoa."],
                        correct: "Eo se lina kanoa."
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Sewa se māna.»",
                        correct: "Она мать.",
                        alternatives: ["Она мама", "Он мать"]
                    },
                    {
                        type: "dialogue",
                        speaker: "Sēlo",
                        text: "¿Haka eo se?",
                        translation: "Кто ты?",
                        question: "Как представиться?",
                        options: ["Ai se Taweno.", "Ya, aiwa.", "Tawelo nuako.", "Sewa se toki."],
                        correct: 0
                    }
                ]
            },
            {
                id: "1.4",
                title: "Экзамен Модуля 1",
                questions: [
                    {
                        type: "dialogue",
                        speaker: "Nalia",
                        text: "Tawelo! Ai se Nalia.",
                        translation: "Привет! Я Налия.",
                        question: "Твой ответ:",
                        options: ["Tawelo, Nalia! Ai se kanoa.", "Mūko nōlo!", "Aonoha!", "Kumo!"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери: «Добро пожаловать!»",
                        tiles: ["Lina", "siho!", "yono!", "sami!"],
                        correct: "Lina siho!"
                    },
                    {
                        type: "choice",
                        question: "Как пожелать спокойной ночи?",
                        options: ["Mūko nōlo!", "Lina yono!", "Malu mahi!", "Sena tāyu!"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери: «До встречи, друг!»",
                        tiles: ["Kawina,", "kanoa!", "Tawelo,", "aiwa"],
                        correct: "Kawina, kanoa!"
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 2: ОСТРОВ, ПРИРОДА И ПРЕДЛОГИ «NA, KO, TO»
    // ================================================================
    {
        id: 2,
        title: "Остров и природа",
        icon: "fa-leaf",
        theory: "Прилагательные всегда ставятся ПЕРЕД существительным: «lina lomasuwa» (красивый остров). Предлоги ставятся перед существительным: «na» (в, на, к), «ko» (с, вместе с), «to» (для, ради).",
        lessons: [
            {
                id: "2.1",
                title: "Море, солнце и остров",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «lomasuwa»?",
                        options: ["Остров", "Океан", "Волна", "Лодка"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Солнце и море»",
                        tiles: ["sela", "ta", "suwa", "ma"],
                        correct: "sela ta suwa"
                    },
                    {
                        type: "choice",
                        question: "Выбери правильный порядок слов для «красивое море»:",
                        options: ["lina suwa", "suwa lina", "se lina suwa", "suwa se"],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Noha suwanoa»",
                        correct: "Большой океан"
                    }
                ]
            },
            {
                id: "2.2",
                title: "Предлоги места и направления",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «на острове»?",
                        options: ["na lomasuwa", "ko lomasuwa", "to lomasuwa", "ti lomasuwa"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Я на острове с другом.»",
                        tiles: ["Ai", "na", "lomasuwa", "ko", "kanoa."],
                        correct: "Ai na lomasuwa ko kanoa."
                    },
                    {
                        type: "choice",
                        question: "Что означает «to kanoa»?",
                        options: ["для друга", "с другом", "от друга", "друг"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Kālo",
                        text: "¿Halo eo se?",
                        translation: "Где ты?",
                        question: "Ответь, что ты на пляже (kelatini):",
                        options: ["Ai na kelatini.", "Ai ko kiso.", "To sela.", "Ya, suwa."],
                        correct: 0
                    }
                ]
            },
            {
                id: "2.3",
                title: "Стихии и погода",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «kisosela»?",
                        options: ["Радуга", "Шторм", "Водопад", "Туман"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Звезда в небе красивая.»",
                        tiles: ["Neka", "na", "loya", "se", "lina."],
                        correct: "Neka na loya se lina."
                    },
                    {
                        type: "choice",
                        question: "Что такое «tayu»?",
                        options: ["Огонь", "Сердце", "Ветер", "Лёд"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Lōya",
                        text: "Weno se waka, ta kiso na loya!",
                        translation: "Ветер сильный, и дождь в небе!",
                        question: "Твоя реакция:",
                        options: ["Kumo! Wenota na suwa!", "Malu mahi!", "Mūko nōlo!", "Aonoha!"],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 3: СЕМЬЯ, ПРИНАДЛЕЖНОСТЬ «TI» И МНОЖЕСТВЕННОЕ ЧИСЛО «-KA»
    // ================================================================
    {
        id: 3,
        title: "Семья и принадлежность",
        icon: "fa-users",
        theory: "Принадлежность передаётся частицей «ti» между владельцем и предметом: «Ai ti maku» (мой дом), «Toki ti suwalo» (лодка отца). Множественное число — суффикс «-ka» (makuka — дома), но после чисел и слова «noha» (много) «-ka» не ставится!",
        lessons: [
            {
                id: "3.1",
                title: "Семья (Koloa)",
                questions: [
                    {
                        type: "choice",
                        question: "Как будет «мать» и «отец» на Talosi?",
                        options: ["māna ta toki", "meli ta tano", "sawe ta lōna", "nilini ta kanoa"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Моя семья большая.»",
                        tiles: ["Ai", "ti", "koloa", "se", "noha."],
                        correct: "Ai ti koloa se noha."
                    },
                    {
                        type: "choice",
                        question: "Кто такой «nilini»?",
                        options: ["Ребёнок", "Брат", "Предок", "Гость"],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на Talosi: «Твой брат»",
                        correct: "Eo ti sawe"
                    }
                ]
            },
            {
                id: "3.2",
                title: "Частица принадлежности «ti»",
                questions: [
                    {
                        type: "choice",
                        question: "Как правильно сказать «лодка отца»?",
                        options: ["toki ti suwalo", "suwalo ti toki", "toki suwalo", "ti toki suwalo"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Имя моего друга — Мано.»",
                        tiles: ["Ai", "ti", "kanoa", "ti", "hina", "se", "Māno."],
                        correct: "Ai ti kanoa ti hina se Māno."
                    },
                    {
                        type: "choice",
                        question: "Как сказать «наш дом»?",
                        options: ["aika ti maku", "ai ti maku", "luowa ti maku", "sewaka ti maku"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Sāmi",
                        text: "¿Haka ti suwalo koe se?",
                        translation: "Чья это лодка?",
                        question: "Ответь «Это моя лодка»:",
                        options: ["Koe se ai ti suwalo.", "Koe se toki.", "Ya, suwalo.", "Ai na maku."],
                        correct: 0
                    }
                ]
            },
            {
                id: "3.3",
                title: "Множественное число (-ka)",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «острова» (много, без числа)?",
                        options: ["lomasuwaka", "lomasuwake", "lomasuwano", "kawi lomasuwaka"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Как правильно сказать «три птицы» (помни правило про числа!)?",
                        options: ["melo lewi", "melo lewika", "lewika melo", "melo se lewi"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Они хорошие друзья.»",
                        tiles: ["Sewaka", "se", "lina", "kanoaka."],
                        correct: "Sewaka se lina kanoaka."
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Noha neka na loya.»",
                        correct: "Много звёзд в небе."
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 4: ЕДА, НАПИТКИ И ПОХОД В КАФЕ
    // ================================================================
    {
        id: 4,
        title: "Еда и напитки",
        icon: "fa-utensils",
        theory: "В кафе пригодится слово «lōta» (пожалуйста, при просьбе) и пожелание «Malu mahi!» (Приятного аппетита!). Место для еды по конструктору -loma называется «mahiloma» (кафе/столовая).",
        lessons: [
            {
                id: "4.1",
                title: "Фрукты, еда и напитки",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «tōko»?",
                        options: ["Орех / Кокос", "Яблоко", "Хлеб", "Суп"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Хлеб и молоко вкусные.»",
                        tiles: ["Kiniwa", "ta", "lumawa", "se", "malu."],
                        correct: "Kiniwa ta lumawa se malu."
                    },
                    {
                        type: "choice",
                        question: "Что такое «luhama»?",
                        options: ["Мёд / Сахар", "Соль", "Мясо", "Вода"],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Ai se mahita.»",
                        correct: "Я голодный."
                    }
                ]
            },
            {
                id: "4.2",
                title: "В островном кафе (Mahiloma)",
                questions: [
                    {
                        type: "dialogue",
                        speaker: "Tayumano",
                        text: "Tawelo! Lina siho na mahiloma!",
                        translation: "Привет! Добро пожаловать в кафе!",
                        question: "Что попросить?",
                        options: ["Tawelo! Suwama ta kiniwa, lōta.", "Mūko nōlo!", "Ai se suwalo.", "Kawina!"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Кофе с молоком, пожалуйста.»",
                        tiles: ["Kōpi", "ko", "lumawa,", "lōta."],
                        correct: "Kōpi ko lumawa, lōta."
                    },
                    {
                        type: "dialogue",
                        speaker: "Tayumano",
                        text: "Malu mahi!",
                        translation: "Приятного аппетита!",
                        question: "Твой ответ:",
                        options: ["Aiwa! Mahi se nohawo malu!", "Miseta!", "Kumo!", "Ao!"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Как сказать «Я сыт»?",
                        options: ["Ai se mahina.", "Ai se mahita.", "Ai se malu.", "Ai se suwa."],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 5: ГЛАГОЛЫ ДЕЙСТВИЯ И ПРИКАЗ «TU»
    // ================================================================
    {
        id: 5,
        title: "Глаголы действия",
        icon: "fa-running",
        theory: "Словарная форма глагола оканчивается на «-ke» (telake — идти, mahike — есть). В предложении при подлежащем «-ke» ОТБРАСЫВАЕТСЯ: «Ai tela» (Я иду). Если глагола два подряд, второй остаётся с «-ke»: «Ai maloa mahike» (Я хочу есть). Приказ/просьба строится частицей «tu» в начале: «Tu tela!» (Иди!).",
        lessons: [
            {
                id: "5.1",
                title: "Правило отбрасывания -ke",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «Я иду домой» (от глагола telake)?",
                        options: ["Ai tela na maku.", "Ai telake na maku.", "Tela ai na maku.", "Ai se tela na maku."],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Мы пьём вкусный сок.»",
                        tiles: ["Aika", "suwa", "malu", "hano."],
                        correct: "Aika suwa malu hano."
                    },
                    {
                        type: "choice",
                        question: "Как переводится «Sewa wēno lina wēnota»?",
                        options: ["Он поёт красивую песню.", "Он спит в доме.", "Он ищет лодку.", "Он пишет книгу."],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на Talosi: «Ты видишь звезду.» (видеть = inake)",
                        correct: "Eo ina neka."
                    }
                ]
            },
            {
                id: "5.2",
                title: "Два глагола подряд (Хочу / Могу / Люблю)",
                questions: [
                    {
                        type: "choice",
                        question: "Как правильно: «Я хочу спать» (maloake + noloke)?",
                        options: ["Ai maloa noloke.", "Ai maloake nolo.", "Ai maloa nolo.", "Ai maloake noloke."],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Я люблю плавать в океане.»",
                        tiles: ["Ai", "maloa", "suwake", "na", "suwanoa."],
                        correct: "Ai maloa suwake na suwanoa."
                    },
                    {
                        type: "choice",
                        question: "Переведи: «Aika waka kemake noha suwalo.»",
                        options: ["Мы умеем строить большую лодку.", "Мы ищем большую лодку.", "Мы любим лодку.", "Мы плывём на лодке."],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Taweno",
                        text: "¿Hama eo maloa kemake nowa?",
                        translation: "Что ты хочешь делать сейчас?",
                        question: "Ответь «Я хочу играть и петь»:",
                        options: ["Ai maloa tawetake ta wēnoke!", "Ai se kanoa.", "Mūko nōlo.", "Na lomasuwa."],
                        correct: 0
                    }
                ]
            },
            {
                id: "5.3",
                title: "Повелительное наклонение (частица «tu»)",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «Помоги мне!» (помогать = kanoake)?",
                        options: ["Tu kanoa ai!", "Tu kanoake ai!", "Ai tu kanoa!", "Kanoa tu ai!"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Погнали на море!»",
                        tiles: ["Tu", "wesa", "na", "suwa!"],
                        correct: "Tu wesa na suwa!"
                    },
                    {
                        type: "choice",
                        question: "Что значит «Tu loko, kanoa!»?",
                        options: ["Полегче / расслабься, друг!", "Беги быстрее, друг!", "Закрой дверь, друг!", "Дай еду, друг!"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Kālo",
                        text: "Tu tela ko ai na suwa!",
                        translation: "Пойдём со мной на море!",
                        question: "Как согласиться?",
                        options: ["Sena tāyu! Tu wesa!", "Mūko nōlo!", "Miseta, aiwa.", "Tawelo nuako!"],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 6: ВРЕМЕНА (MO / WA), ОТРИЦАНИЕ (AO) И ВОПРОСЫ
    // ================================================================
    {
        id: 6,
        title: "Времена и вопросы",
        icon: "fa-clock",
        theory: "Прошедшее время: частица «mo» перед глаголом («Ai mo tela» — я шёл). Будущее время: частица «wa» перед глаголом («Ai wa tela» — я пойду). Отрицание: «ao» перед глаголом («Ai ao tela»). Общий вопрос (да/нет): знак «¿» в начале и частица «we» в конце. Специальный вопрос: слово на «ha-» без «we» в конце.",
        lessons: [
            {
                id: "6.1",
                title: "Прошлое (mo) и Будущее (wa)",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «Вчера я читал книгу» (читать = seiwoke)?",
                        options: ["Motawe ai mo seiwo seiwose.", "Motawe ai wa seiwo seiwose.", "Motawe ai seiwoke seiwose.", "Motawe ai se seiwose."],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Завтра мы поплывём на остров.»",
                        tiles: ["Watawe", "aika", "wa", "suwalo", "na", "lomasuwa."],
                        correct: "Watawe aika wa suwalo na lomasuwa."
                    },
                    {
                        type: "choice",
                        question: "Как сказать «Завтра будет солнечно» (в будущем вместо se ставится wa)?",
                        options: ["Watawe wa sela.", "Watawe se sela.", "Watawe mo sela.", "Watawe sela we."],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Sewa mo kema malu mahi.»",
                        correct: "Он приготовил вкусную еду.",
                        alternatives: ["Она сделала вкусную еду"]
                    }
                ]
            },
            {
                id: "6.2",
                title: "Отрицание «ao»",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «Я не боюсь ночи» (бояться = huunoke)?",
                        options: ["Ai ao huuno nua.", "Ao ai huuno nua.", "Ai huuno ao nua.", "Ai ao se nua."],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Он не придёт завтра.»",
                        tiles: ["Sewa", "ao", "wa", "tela", "watawe."],
                        correct: "Sewa ao wa tela watawe."
                    },
                    {
                        type: "choice",
                        question: "Переведи: «Koe suwama ao se tayuno.»",
                        options: ["Этот суп не острый.", "Этот суп очень вкусный.", "Эта вода холодная.", "Этот хлеб сладкий."],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Māno",
                        text: "¿Eo mahita we?",
                        translation: "Ты голоден?",
                        question: "Ответь «Нет, я не голоден»:",
                        options: ["Ao, ai ao se mahita.", "Ya, ai mahita.", "Aiwa, lōta.", "Mūko nōlo."],
                        correct: 0
                    }
                ]
            },
            {
                id: "6.3",
                title: "Общие вопросы (¿ ... we?) и специальные (ha-)",
                questions: [
                    {
                        type: "choice",
                        question: "Какой вопрос построен правильно?",
                        options: ["¿Eo maloa kōpi we?", "¿Eo maloa kōpi?", "¿We eo maloa kōpi?", "¿Hama eo maloa kōpi we?"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери вопрос: «Куда ты идёшь?»",
                        tiles: ["¿Halo", "eo", "tela?", "we?", "haka"],
                        correct: "¿Halo eo tela?"
                    },
                    {
                        type: "choice",
                        question: "Что означает вопрос «¿Hana eo kīso?»?",
                        options: ["Почему ты грустишь?", "Когда ты спишь?", "Где ты живёшь?", "Кто ты?"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Wēli",
                        text: "¿Hata eo wa tela na makuno?",
                        translation: "Когда ты поедешь в город?",
                        question: "Твой ответ:",
                        options: ["Ai wa tela watawe selano.", "Ya, ai tela.", "Na makuno.", "Sewa se kanoa."],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 7: ЦВЕТА, КАЧЕСТВА И СРАВНЕНИЯ «SŌ»
    // ================================================================
    {
        id: 7,
        title: "Цвета и сравнения",
        icon: "fa-palette",
        theory: "Цвета и прилагательные стоят ПЕРЕД существительным: «saha nalia» (красный цветок). Сравнительная степень («более / -ее») образуется частицей «sō» перед прилагательным: «sō lina» (лучше/красивее), «sō wesa» (быстрее). Превосходная степень («самый»): «sō linali» или «sō lina na lomano» (лучший в мире).",
        lessons: [
            {
                id: "7.1",
                title: "Цвета острова",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «weli suwanoa»?",
                        options: ["Синий океан", "Красный закат", "Зелёный лес", "Чёрная ночь"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Белый песок и зелёное дерево»",
                        tiles: ["luma", "kelatini", "ta", "nato", "natu"],
                        correct: "luma kelatini ta nato natu"
                    },
                    {
                        type: "choice",
                        question: "Какой цвет означает слово «seya»?",
                        options: ["Жёлтый", "Фиолетовый", "Белый", "Красный"],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на Talosi: «Чёрный кот»",
                        correct: "kuno mēlo"
                    }
                ]
            },
            {
                id: "7.2",
                title: "Сравнение «sō» и усиление",
                questions: [
                    {
                        type: "choice",
                        question: "Как сказать «быстрее» (от wesa)?",
                        options: ["sō wesa", "wesa sō", "wesaka", "wesake"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Моя лодка быстрее, чем твоя лодка.»",
                        tiles: ["Ai", "ti", "suwalo", "se", "sō", "wesa", "eo", "ti", "suwalo."],
                        correct: "Ai ti suwalo se sō wesa eo ti suwalo."
                    },
                    {
                        type: "choice",
                        question: "Что означает «sō linali»?",
                        options: ["Самый лучший / наикрутейший", "Немного хуже", "Очень медленный", "Совсем маленький"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Kālo",
                        text: "Koe suwama se sō malu!",
                        translation: "Этот суп вкуснее!",
                        question: "Как ответить?",
                        options: ["Aiwa, kanoa! Ai mo tayuma sewa to eo.", "Miseta, kumo.", "Mūko nōlo.", "Ao, suwate."],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 8: ЧИСЛА, СЧЁТ И ВРЕМЯ
    // ================================================================
    {
        id: 8,
        title: "Числа и время",
        icon: "fa-calculator",
        theory: "Числа от 1 до 10: sena, kawi, melo, tuya, hani, welo, simo, nala, kote, yasa. Десятки и сотни пишутся слитно (yasakawi = 20, sowamelo = 300), единицы раздельно (yasa hani = 15).",
        lessons: [
            {
                id: "8.1",
                title: "Счёт от 0 до 1000",
                questions: [
                    {
                        type: "choice",
                        question: "Сколько будет «simo» + «melo»?",
                        options: ["yasa (10)", "nala (8)", "kote (9)", "hani (5)"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Как записать число 24 на Talosi?",
                        options: ["yasakawi tuya", "kawi yasa tuya", "tuyayasakawi", "yasatuya kawi"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Семь дней недели»",
                        tiles: ["simo", "sela", "ti", "simosela", "kawi"],
                        correct: "simo sela ti simosela"
                    },
                    {
                        type: "input",
                        question: "Переведи число: «sowakawi yasahani»",
                        correct: "215"
                    }
                ]
            },
            {
                id: "8.2",
                title: "Часы, сезоны и календарь",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «selatika» и «mukotika»?",
                        options: ["Лето и зима", "Весна и осень", "Утро и вечер", "Полдень и полночь"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Сегодня мой день рождения!»",
                        tiles: ["Nowa", "se", "ai", "ti", "waiosela!"],
                        correct: "Nowa se ai ti waiosela!"
                    },
                    {
                        type: "dialogue",
                        speaker: "Nalia",
                        text: "Nowa se ai ti waiosela!",
                        translation: "Сегодня мой день рождения!",
                        question: "Поздравь её:",
                        options: ["Yehata to eo, Nalia! Saiko yehawai!", "Mūko nōlo!", "Miseta!", "Laito se!"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Что означает «saiko» и «aotawe»?",
                        options: ["Всегда и никогда", "Вчера и завтра", "Быстро и медленно", "Здесь и там"],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 9: КОНСТРУКТОР СЛОВ (-NO, -LOMA, -KĀTE) И ПРОФЕССИИ
    // ================================================================
    {
        id: 9,
        title: "Конструктор слов",
        icon: "fa-cogs",
        theory: "В Talosi работают 3 главных суффикса-конструктора:\n-no = человек дела / профессия (wēnono — певец, hinano — художник);\n-loma = место действия (mahiloma — кафе, seiwoloma — библиотека);\n-kāte = инструмент / прибор (tikakāte — часы, inakāte — камера).",
        lessons: [
            {
                id: "9.1",
                title: "Люди дела (-no)",
                questions: [
                    {
                        type: "choice",
                        question: "Кто такой «wakasino» (от wakasi — здоровье)?",
                        options: ["Врач / целитель", "Повар", "Капитан", "Строитель"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Как сказать «капитан / мореплаватель»?",
                        options: ["suwalono", "suwaloma", "suwakāte", "suwano"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Мой отец — строитель, а мать — учитель.»",
                        tiles: ["Ai", "ti", "toki", "se", "makukeno,", "ta", "māna", "se", "seiwono."],
                        correct: "Ai ti toki se makukeno, ta māna se seiwono."
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «kemakāno»",
                        correct: "Программист",
                        alternatives: ["Инженер", "Программист / инженер"]
                    }
                ]
            },
            {
                id: "9.2",
                title: "Места (-loma) и приборы (-kāte)",
                questions: [
                    {
                        type: "choice",
                        question: "Что такое «tayumaloma» (от tayumake — готовить еду)?",
                        options: ["Кухня", "Плита", "Повар", "Огонь"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Что такое «nekakāte» (от neka — звезда)?",
                        options: ["Телескоп", "Космос", "Космонавт", "Планета"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «В библиотеке много книг.»",
                        tiles: ["Na", "seiwoloma", "se", "noha", "seiwose."],
                        correct: "Na seiwoloma se noha seiwose."
                    },
                    {
                        type: "dialogue",
                        speaker: "Sēlo",
                        text: "¿Hama eo maloa seiwoke?",
                        translation: "Что ты хочешь изучать?",
                        question: "Ответь «Я хочу стать (быть) пилотом»:",
                        options: ["Ai maloa se lewino!", "Ai na lewiloma.", "Lewikāte se lina.", "Mūko nōlo."],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 10: ПУТЕШЕСТВИЯ, СПОРТ И ИСКУССТВО
    // ================================================================
    {
        id: 10,
        title: "Путешествия и спорт",
        icon: "fa-plane",
        theory: "В путешествиях и играх пригодятся слова: telano (путешествие), lewisuwano (самолёт), tawelano (соревнование), wēnota (песня), mohaweno (танец).",
        lessons: [
            {
                id: "10.1",
                title: "В дороге и в небе",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «lewisuwano»?",
                        options: ["Самолёт", "Корабль", "Поезд", "Велосипед"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Счастливого пути, путешественник!»",
                        tiles: ["Lina", "yono,", "telanono!", "siho,"],
                        correct: "Lina yono, telanono!"
                    },
                    {
                        type: "choice",
                        question: "Где останавливаются корабли?",
                        options: ["na suwanoloma", "na lewiloma", "na wesaloloma", "na natuloma"],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Aika wa telano na nowala lomaneka.»",
                        correct: "Мы будем путешествовать на новую планету."
                    }
                ]
            },
            {
                id: "10.2",
                title: "Спорт, музыка и творчество",
                questions: [
                    {
                        type: "choice",
                        question: "Как будет «танец» (буквально «музыка тела»)?",
                        options: ["mohaweno", "wēnota", "tākaweno", "hinata"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Наша команда победит в соревновании!»",
                        tiles: ["Aika", "ti", "kanokawi", "wa", "wakata", "na", "tawelano!"],
                        correct: "Aika ti kanokawi wa wakata na tawelano!"
                    },
                    {
                        type: "dialogue",
                        speaker: "Nalia",
                        text: "Tu mohaweno ta wēnoke ko aika!",
                        translation: "Танцуй и пой с нами!",
                        question: "Твой ответ:",
                        options: ["Hoya, linali! Tu wesa!", "Mūko nōlo.", "Ai se mahita.", "Miseta, ao."],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Что такое «kemalina»?",
                        options: ["Шедевр / прекрасное творение", "Ошибка", "Наказание", "Граница"],
                        correct: 0
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 11: ЭМОЦИИ, КОСМОС И ФИЛОСОФИЯ
    // ================================================================
    {
        id: 11,
        title: "Эмоции и космос",
        icon: "fa-face-smile",
        theory: "Глубокая лексика Talosi строится из образов: yehawai (счастье = радость жизни), yonokawi (выбор = два пути), nekasuwa (галактика = звёздный океан), hoyano (чудо).",
        lessons: [
            {
                id: "11.1",
                title: "Чувства и внутренний мир",
                questions: [
                    {
                        type: "choice",
                        question: "Как переводится «yehawai»?",
                        options: ["Счастье", "Грусть", "Страх", "Усталость"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери признание: «Я люблю тебя всей душой!»",
                        tiles: ["Ai", "tāyumaloa", "eo!", "kīso", "ao"],
                        correct: "Ai tāyumaloa eo!"
                    },
                    {
                        type: "choice",
                        question: "Что означает слово «yonokawi»?",
                        options: ["Выбор / решение", "Свадьба", "Поцелуй", "Доверие"],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Kālo",
                        text: "Ai kīso nowa...",
                        translation: "Мне грустно сейчас...",
                        question: "Поддержи его:",
                        options: ["Tu loko, kanoa! Ai ko eo, ta watawe wa sela!", "Aohana!", "Malu mahi!", "Kawina!"],
                        correct: 0
                    }
                ]
            },
            {
                id: "11.2",
                title: "Космос и тайны вселенной",
                questions: [
                    {
                        type: "choice",
                        question: "Что такое «nekasuwa»?",
                        options: ["Галактика", "Комета", "Затмение", "Атмосфера"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери фразу: «Звёзды сияют в тёмном космосе.»",
                        tiles: ["Nekaka", "selake", "na", "nuakuno", "nekaloma."],
                        correct: "Nekaka selake na nuakuno nekaloma."
                    },
                    {
                        type: "choice",
                        question: "Как переводится «nuasela»?",
                        options: ["Затмение", "Полнолуние", "Рассвет", "Северное сияние"],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на русский: «Hoyano waiola na tāyu.»",
                        correct: "Чудо живёт в сердце.",
                        alternatives: ["Волшебство живёт в душе"]
                    }
                ]
            }
        ]
    },

    // ================================================================
    // МОДУЛЬ 12: ЖИВОЙ СЛЕНГ, ПОСЛОВИЦЫ И ФИНАЛЬНЫЙ ЭКЗАМЕН
    // ================================================================
    {
        id: 12,
        title: "Мастер Talosi",
        icon: "fa-crown",
        theory: "Настоящий носитель Talosi свободно использует сленг (Linali! — круто/имба, Talose! — база/точно, Aohana! — пофиг, ¿Talo we? — да ладно?!) и мудрые островные пословицы.",
        lessons: [
            {
                id: "12.1",
                title: "Живой сленг острова",
                questions: [
                    {
                        type: "choice",
                        question: "Что крикнет житель острова, если увидит что-то невероятно крутое?",
                        options: ["Hoya, linali!", "Kumo!", "Miseta!", "Mūko nōlo!"],
                        correct: 0
                    },
                    {
                        type: "choice",
                        question: "Как переводится реакция «¿Talo we?»?",
                        options: ["Да ладно?! / Серьёзно?!", "Который час?", "Где мой дом?", "Ты голоден?"],
                        correct: 0
                    },
                    {
                        type: "tiles",
                        question: "Собери сленговую фразу: «Точно! Пофиг на плохое, погнали!»",
                        tiles: ["Talose!", "Aohana", "kumo,", "tu", "wesa!"],
                        correct: "Talose! Aohana kumo, tu wesa!"
                    },
                    {
                        type: "dialogue",
                        speaker: "Kālo",
                        text: "Ai mo ina nohasu na mūkosuwa!",
                        translation: "Я видел кита в бухте!",
                        question: "Ответь сленгом «Да ладно?! Круто!»:",
                        options: ["¿Talo we? Hoya, linali!", "Malu mahi!", "Aonoha, kawina.", "Ai se mahita."],
                        correct: 0
                    }
                ]
            },
            {
                id: "12.2",
                title: "Пословицы и Финальный Экзамен",
                questions: [
                    {
                        type: "tiles",
                        question: "Собери главную пословицу: «Маленький дождь создаёт большое море.»",
                        tiles: ["Tini", "kiso", "kema", "noha", "suwa."],
                        correct: "Tini kiso kema noha suwa."
                    },
                    {
                        type: "choice",
                        question: "Закончи пословицу: «Ao hūno nua, ne neka saiko ...»",
                        options: ["ina eo.", "noloke.", "kumo.", "mūkota."],
                        correct: 0
                    },
                    {
                        type: "dialogue",
                        speaker: "Kōmanono",
                        text: "¿Eo maloa waiolake na lomasuwa ta waloake Talosi we?",
                        translation: "Ты хочешь жить на острове и говорить на Талоси?",
                        question: "Твой ответ:",
                        options: ["Ya, sena tāyu! Talosi seiwo se ai ti tāyu!", "Ao, aotawe.", "Miseta, ai ao ina.", "Kumo, kawina."],
                        correct: 0
                    },
                    {
                        type: "input",
                        question: "Переведи на русский девиз языка: «Sena tāyu, sena wēnoa, sena lomasuwa!»",
                        correct: "Одно сердце, одна мелодия, один остров!"
                    }
                ]
            }
        ]
    }
];

// Структура для бесконечной практики
const INFINITE_PRACTICE = {
    id: "infinite",
    title: "Бесконечная практика",
    icon: "fa-infinity",
    theory: "Тренируй все 1000+ слов Talosi в случайном порядке! Система будет генерировать бесконечные задания из всех разделов словаря.",
    lessons: [
        {
            id: "inf.1",
            title: "Случайные слова",
            questions: [] // Будет генерироваться динамически
        }
    ]
};
