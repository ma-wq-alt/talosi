/**
 * TALOSI APP v7.1 — ПОЛНЫЙ ФАЙЛ
 * - Рабочий плеер с диагностикой
 * - Исправленный переводчик (гибрид)
 * - Только XP
 * - Без location.reload()
 * - SPA-навигация
 */

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    initTheme();
    initNavigation();
    initDictionary();
    initTranslator();
});

/* ============================================================
   1. АВТОРИЗАЦИЯ
   ============================================================ */
function initAuth() {
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');

    const currentUser = JSON.parse(localStorage.getItem('talosi_user'));

    if (currentUser) {
        showApp(currentUser);
    } else {
        showAuth();
    }

    function showAuth() {
        authContainer.classList.remove('hidden');
        appContainer.classList.add('hidden');
        renderLoginForm();
    }

    function showApp(user) {
        authContainer.classList.add('hidden');
        appContainer.classList.remove('hidden');
        const nickEl = document.getElementById('user-nickname');
        if (nickEl) nickEl.textContent = user.nickname;
        initMusicPlayer();
        initCourse(user);
    }

    function renderLoginForm() {
        loginForm.innerHTML = `
            <h2 style="color:#fff;margin-bottom:25px;">Вход в Talosi</h2>
            <input type="text" id="login-nick" placeholder="Никнейм" autocomplete="off">
            <input type="password" id="login-pass" placeholder="Пароль">
            <button id="btn-login" class="btn-primary" style="width:100%;margin-top:15px;">Войти</button>
            <p class="auth-switch">Нет аккаунта? <span id="to-register">Зарегистрироваться</span></p>
        `;
        document.getElementById('btn-login').addEventListener('click', handleLogin);
        document.getElementById('to-register').addEventListener('click', renderRegisterForm);
    }

    function renderRegisterForm() {
        loginForm.innerHTML = `
            <h2 style="color:#fff;margin-bottom:25px;">Регистрация</h2>
            <input type="text" id="reg-nick" placeholder="Придумай никнейм" autocomplete="off">
            <input type="password" id="reg-pass" placeholder="Придумай пароль">
            <input type="password" id="reg-pass-confirm" placeholder="Повтори пароль">
            <button id="btn-register" class="btn-primary" style="width:100%;margin-top:15px;">Создать аккаунт</button>
            <p class="auth-switch">Уже есть аккаунт? <span id="to-login">Войти</span></p>
        `;
        document.getElementById('btn-register').addEventListener('click', handleRegister);
        document.getElementById('to-login').addEventListener('click', renderLoginForm);
    }

    function simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString(16);
    }

    function handleRegister() {
        const nick = document.getElementById('reg-nick').value.trim();
        const pass = document.getElementById('reg-pass').value;
        const confirm = document.getElementById('reg-pass-confirm').value;

        if (!nick || !pass) return alert('Заполни все поля!');
        if (pass !== confirm) return alert('Пароли не совпадают!');
        if (nick.length < 3) return alert('Ник должен быть минимум 3 символа!');
        if (pass.length < 4) return alert('Пароль должен быть минимум 4 символа!');

        const users = JSON.parse(localStorage.getItem('talosi_users_db') || '{}');
        if (users[nick.toLowerCase()]) return alert('Этот никнейм уже занят!');

        const newUser = {
            nickname: nick,
            passwordHash: simpleHash(pass),
            xp: 0,
            completedLessons: []
        };

        users[nick.toLowerCase()] = newUser;
        localStorage.setItem('talosi_users_db', JSON.stringify(users));
        localStorage.setItem('talosi_user', JSON.stringify(newUser));
        showApp(newUser);
    }

    function handleLogin() {
        const nick = document.getElementById('login-nick').value.trim();
        const pass = document.getElementById('login-pass').value;
        const users = JSON.parse(localStorage.getItem('talosi_users_db') || '{}');
        const user = users[nick.toLowerCase()];

        if (!user || user.passwordHash !== simpleHash(pass)) {
            return alert('Неверный никнейм или пароль!');
        }

        localStorage.setItem('talosi_user', JSON.stringify(user));
        showApp(user);
    }

    window.logout = () => {
        localStorage.removeItem('talosi_user');
        location.reload();
    };
}

/* ============================================================
   2. ТЕМА
   ============================================================ */
function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;
    const body = document.body;
    const icon = toggle.querySelector('i');

    if (localStorage.getItem('talosi_theme') === 'dark') {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    toggle.addEventListener('click', () => {
        if (body.hasAttribute('data-theme')) {
            body.removeAttribute('data-theme');
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('talosi_theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('talosi_theme', 'dark');
        }
    });
}

/* ============================================================
   3. SPA-НАВИГАЦИЯ
   ============================================================ */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-page');
            
            sections.forEach(section => section.classList.remove('active'));
            navLinks.forEach(l => l.classList.remove('active'));
            
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                link.classList.add('active');
                window.scrollTo(0, 0);
            }
        });
    });
}

/* ============================================================
   4. МУЗЫКАЛЬНЫЙ ПЛЕЕР (С ДИАГНОСТИКОЙ)
   ============================================================ */
function initMusicPlayer() {
    const audio = new Audio();
    const playBtn = document.getElementById('play-btn');
    const seekSlider = document.getElementById('seek-slider');
    const currTimeEl = document.getElementById('current-time');
    const durTimeEl = document.getElementById('duration');
    const icon = playBtn.querySelector('i');
    const lyricsDisplay = document.getElementById('lyrics-display');

    let isPlaying = false;

    if (TALOSI_DATA.anthem && lyricsDisplay) {
        lyricsDisplay.innerHTML = TALOSI_DATA.anthem.lyrics.map(line =>
            `<div class="lyric-line">
                <span class="talosi">${line.t}</span>
                <span class="russian">${line.r}</span>
            </div>`
        ).join('');
    }

    const audioUrl = window.location.origin + '/anthem.mp3';
    console.log('🔊 Загрузка аудио:', audioUrl);
    
    audio.src = audioUrl;
    audio.preload = 'auto';

    audio.addEventListener('loadedmetadata', () => {
        durTimeEl.textContent = formatTime(audio.duration);
        console.log('✅ Метаданные загружены, длительность:', audio.duration);
    });

    audio.addEventListener('canplaythrough', () => {
        console.log('✅ Гимн готов к воспроизведению, readyState:', audio.readyState);
    });

    audio.addEventListener('error', (e) => {
        console.error('❌ Ошибка загрузки anthem.mp3');
        console.error('Код ошибки:', audio.error ? audio.error.code : 'unknown');
        console.error('URL:', audio.src);
        
        console.log('🔄 Пробуем относительный путь...');
        audio.src = 'anthem.mp3';
        audio.load();
    });

    playBtn.addEventListener('click', async () => {
        try {
            if (isPlaying) {
                audio.pause();
                icon.classList.replace('fa-pause', 'fa-play');
                isPlaying = false;
                return;
            }

            console.log('▶️ Попытка воспроизведения...');
            console.log('readyState:', audio.readyState);
            console.log('src:', audio.src);

            if (audio.readyState < 2) {
                console.log('⏳ Аудио не готово, загружаем...');
                await new Promise((resolve, reject) => {
                    const onReady = () => {
                        audio.removeEventListener('canplaythrough', onReady);
                        audio.removeEventListener('error', onError);
                        resolve();
                    };
                    const onError = () => {
                        audio.removeEventListener('canplaythrough', onReady);
                        audio.removeEventListener('error', onError);
                        reject(new Error('Ошибка загрузки: ' + (audio.error ? audio.error.code : 'unknown')));
                    };
                    audio.addEventListener('canplaythrough', onReady, { once: true });
                    audio.addEventListener('error', onError, { once: true });
                    audio.load();
                    setTimeout(() => reject(new Error('Таймаут загрузки')), 5000);
                });
                console.log('✅ Аудио загружено');
            }

            await audio.play();
            console.log('✅ Воспроизведение начато');
            icon.classList.replace('fa-play', 'fa-pause');
            isPlaying = true;
            
        } catch (err) {
            console.error('❌ Ошибка воспроизведения:', err);
            console.error('Тип ошибки:', err.name);
            console.error('Сообщение:', err.message);
            
            let userMessage = 'Не удалось воспроизвести гимн.';
            if (err.name === 'NotAllowedError') {
                userMessage = 'Браузер заблокировал воспроизведение. Нажми Play ещё раз.';
            } else if (err.name === 'NotSupportedError') {
                userMessage = 'Формат файла не поддерживается. Попробуй MP3 128kbps.';
            } else if (err.message && err.message.includes('404')) {
                userMessage = 'Файл не найден. Проверь что anthem.mp3 в корне репозитория.';
            }
            
            alert(userMessage + '\n\nОткрой консоль (F12) для деталей.');
        }
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            seekSlider.value = (audio.currentTime / audio.duration) * 100;
        }
        currTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('ended', () => {
        isPlaying = false;
        icon.classList.replace('fa-pause', 'fa-play');
        seekSlider.value = 0;
        currTimeEl.textContent = "0:00";
    });

    seekSlider.addEventListener('input', () => {
        if (audio.duration) {
            audio.currentTime = (seekSlider.value / 100) * audio.duration;
        }
    });

    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

/* ============================================================
   5. КУРС
   ============================================================ */
function initCourse(currentUser) {
    const mapContainer = document.getElementById('course-map');
    const modal = document.getElementById('lesson-modal');
    const closeBtn = document.querySelector('.close-modal');
    const checkBtn = document.getElementById('check-answer-btn');
    const nextBtn = document.getElementById('next-question-btn');
    const questionContainer = document.getElementById('question-container');

    const xpEl = document.getElementById('xp-count');

    let user = JSON.parse(JSON.stringify(currentUser));

    function saveUser() {
        localStorage.setItem('talosi_user', JSON.stringify(user));
        const db = JSON.parse(localStorage.getItem('talosi_users_db') || '{}');
        if (db[user.nickname.toLowerCase()]) {
            db[user.nickname.toLowerCase()] = user;
            localStorage.setItem('talosi_users_db', JSON.stringify(db));
        }
    }

    function updateStats() {
        if (xpEl) xpEl.textContent = user.xp;
        saveUser();
    }
    updateStats();

    const allModules = [...COURSE_DATA, INFINITE_PRACTICE];

    function renderCourseMap() {
        mapContainer.innerHTML = '';
        allModules.forEach((mod, index) => {
            const node = document.createElement('div');
            const isLocked = index > 0 && index < COURSE_DATA.length && !isModuleCompleted(COURSE_DATA[index - 1].id);
            const isCompleted = mod.id === "infinite" ? false : isModuleCompleted(mod.id);

            node.className = `module-node ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;
            node.innerHTML = `<i class="fa-solid ${mod.icon}"></i><div class="module-label">${mod.title}</div>`;

            if (!isLocked) node.addEventListener('click', () => startModule(mod));
            mapContainer.appendChild(node);
        });
    }
    renderCourseMap();

    function isModuleCompleted(moduleId) {
        const mod = COURSE_DATA.find(m => m.id === moduleId);
        if (!mod) return false;
        return mod.lessons.every(l => user.completedLessons.includes(l.id));
    }

    let currentModule = null;
    let currentLesson = null;
    let currentQuestionIndex = 0;
    let questionsQueue = [];
    let wrongQueue = [];
    let selectedOption = null;
    let showingTheory = false;
    let userTilesOrder = [];
    let answered = false;

    function startModule(mod) {
        if (mod.id === "infinite") {
            startInfinitePractice();
            return;
        }
        currentModule = mod;
        currentLesson = mod.lessons.find(l => !user.completedLessons.includes(l.id)) || mod.lessons[0];
        
        const originalQuestions = [...currentLesson.questions];
        const extraQuestions = generateExtraQuestions(currentLesson, currentModule.id);
        questionsQueue = [...originalQuestions, ...extraQuestions];
        
        wrongQueue = [];
        currentQuestionIndex = 0;
        showingTheory = true;
        modal.classList.remove('hidden');
        renderTheory();
    }

    function renderTheory() {
        document.querySelector('#lesson-progress-bar .fill').style.width = `0%`;
        document.getElementById('lesson-title').textContent = `${currentModule.title} — ${currentLesson.title}`;

        const examples = getExamplesForModule(currentModule.id);

        questionContainer.innerHTML = `
            <div class="theory-box">
                <h4>📚 Теория перед уроком:</h4>
                <p>${currentModule.theory}</p>
                <div class="theory-example">
                    <h5>Примеры:</h5>
                    <ul>
                        ${examples.map(e => `<li><strong>${e.t}</strong> = ${e.r}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = 'Начать урок →';
    }

    function getExamplesForModule(moduleId) {
        const examplesMap = {
            1: [
                { t: "Tawelo", r: "Привет / Мир" },
                { t: "Ai se kanoa", r: "Я друг" },
                { t: "Eo se lina kanoa", r: "Ты хороший человек" },
                { t: "¿Eo tela na suwa we?", r: "Ты идёшь на море?" },
                { t: "¡Tu tela!", r: "Иди!" }
            ],
            2: [
                { t: "lina lomasuwa", r: "красивый остров" },
                { t: "na lomasuwa", r: "на острове" },
                { t: "ko kanoa", r: "с другом" },
                { t: "to kanoa", r: "для друга" }
            ],
            3: [
                { t: "Ai ti maku", r: "мой дом" },
                { t: "Toki ti suwalo", r: "лодка отца" },
                { t: "makuka", r: "дома (мн.ч.)" },
                { t: "melo lewi", r: "три птицы (без -ka!)" }
            ],
            4: [
                { t: "Malu mahi!", r: "Приятного аппетита!" },
                { t: "lōta", r: "пожалуйста (при просьбе)" },
                { t: "mahiloma", r: "кафе (место для еды)" }
            ],
            5: [
                { t: "Ai tela", r: "Я иду (-ke отброшен)" },
                { t: "Ai maloa mahike", r: "Я хочу есть" },
                { t: "¡Tu tela!", r: "Иди! (приказ)" }
            ],
            6: [
                { t: "Ai mo tela", r: "я шёл (прошедшее)" },
                { t: "Ai wa tela", r: "я пойду (будущее)" },
                { t: "Ai ao tela", r: "я не иду" },
                { t: "¿Eo tela we?", r: "Ты идёшь? (да/нет)" },
                { t: "¿Halo eo tela?", r: "Куда ты идёшь?" }
            ],
            7: [
                { t: "saha nalia", r: "красный цветок" },
                { t: "sō lina", r: "лучше / красивее" },
                { t: "sō linali", r: "самый лучший" }
            ],
            8: [
                { t: "yasakawi", r: "20 (двадцать)" },
                { t: "yasa hani", r: "15 (пятнадцать)" },
                { t: "selatika", r: "лето" },
                { t: "mukotika", r: "зима" }
            ],
            9: [
                { t: "wēnono", r: "певец (-no = профессия)" },
                { t: "mahiloma", r: "кафе (-loma = место)" },
                { t: "tikakāte", r: "часы (-kāte = прибор)" }
            ],
            10: [
                { t: "lewisuwano", r: "самолёт" },
                { t: "mohaweno", r: "танец (музыка тела)" },
                { t: "tawelano", r: "соревнование" }
            ],
            11: [
                { t: "yehawai", r: "счастье" },
                { t: "nekasuwa", r: "галактика (звёздный океан)" },
                { t: "yonokawi", r: "выбор (два пути)" }
            ],
            12: [
                { t: "Linali!", r: "Круто / имба!" },
                { t: "Talose!", r: "База / точно!" },
                { t: "¿Talo we?", r: "Да ладно?!" },
                { t: "Tini kiso kema noha suwa.", r: "Маленький дождь создаёт большое море." }
            ]
        };
        return examplesMap[moduleId] || examplesMap[1];
    }

    function generateExtraQuestions(lesson, moduleId) {
        const extra = [];
        const moduleWords = getWordsForModule(moduleId);
        
        moduleWords.forEach(word => {
            const alreadyUsed = lesson.questions.some(q => 
                q.question.includes(word.talosi) || q.question.includes(word.ru)
            );
            if (alreadyUsed) return;
            
            const direction = Math.random() > 0.5 ? 'ru_to_talosi' : 'talosi_to_ru';
            
            if (direction === 'ru_to_talosi') {
                const wrongOptions = [];
                const candidates = TALOSI_DATA.words.filter(w => 
                    w.talosi !== word.talosi && w.type === word.type
                );
                while (wrongOptions.length < 3 && candidates.length > wrongOptions.length) {
                    const rnd = candidates[Math.floor(Math.random() * candidates.length)];
                    if (!wrongOptions.includes(rnd.talosi)) wrongOptions.push(rnd.talosi);
                }
                while (wrongOptions.length < 3) {
                    const rnd = TALOSI_DATA.words[Math.floor(Math.random() * TALOSI_DATA.words.length)];
                    if (rnd.talosi !== word.talosi && !wrongOptions.includes(rnd.talosi)) {
                        wrongOptions.push(rnd.talosi);
                    }
                }
                const options = [word.talosi, ...wrongOptions.slice(0, 3)].sort(() => Math.random() - 0.5);
                extra.push({
                    type: 'choice',
                    question: `Как будет "${word.ru}" на Talosi?`,
                    options: options,
                    correct: options.indexOf(word.talosi)
                });
            } else {
                const wrongOptions = [];
                const candidates = TALOSI_DATA.words.filter(w => 
                    w.ru !== word.ru && w.type === word.type
                );
                while (wrongOptions.length < 3 && candidates.length > wrongOptions.length) {
                    const rnd = candidates[Math.floor(Math.random() * candidates.length)];
                    if (!wrongOptions.includes(rnd.ru)) wrongOptions.push(rnd.ru);
                }
                while (wrongOptions.length < 3) {
                    const rnd = TALOSI_DATA.words[Math.floor(Math.random() * TALOSI_DATA.words.length)];
                    if (rnd.ru !== word.ru && !wrongOptions.includes(rnd.ru)) {
                        wrongOptions.push(rnd.ru);
                    }
                }
                const options = [word.ru, ...wrongOptions.slice(0, 3)].sort(() => Math.random() - 0.5);
                extra.push({
                    type: 'choice',
                    question: `Что означает "${word.talosi}"?`,
                    options: options,
                    correct: options.indexOf(word.ru)
                });
            }
        });
        
        return extra.slice(0, 8);
    }

    function getWordsForModule(moduleId) {
        const moduleWordMap = {
            1: ['tawelo', 'kanoa', 'aiwa', 'miseta', 'kawina', 'ai', 'eo', 'sewa', 'lina', 'māna', 'toki'],
            2: ['lomasuwa', 'suwa', 'sela', 'loya', 'neka', 'tayu', 'weno', 'kiso', 'kisosela', 'kelatini'],
            3: ['koloa', 'māna', 'toki', 'nilini', 'sawe', 'lōna', 'kanoa', 'maku', 'suwalo'],
            4: ['mahi', 'kulo', 'tōko', 'kiniwa', 'lumawa', 'luhama', 'suwama', 'hano', 'kōpi', 'mahita', 'mahina'],
            5: ['telake', 'mahike', 'suwake', 'noloke', 'wēnoke', 'maloake', 'waka', 'kanoake'],
            6: ['motawe', 'watawe', 'nowa', 'saiko', 'aotawe', 'mo', 'wa', 'ao', 'we'],
            7: ['luma', 'kuno', 'saha', 'weli', 'nato', 'seya', 'moya', 'lina', 'kumo', 'sō'],
            8: ['sena', 'kawi', 'melo', 'tuya', 'hani', 'welo', 'simo', 'nala', 'kote', 'yasa', 'sowa', 'yasakawi'],
            9: ['wēnono', 'wakasino', 'seiwono', 'suwalono', 'tayumano', 'makukeno', 'hinano', 'lewino', 'nekano'],
            10: ['telano', 'lewisuwano', 'suwano', 'tawelano', 'wēnota', 'mohaweno', 'kanokawi', 'kemalina'],
            11: ['yehawai', 'huuno', 'waka', 'kīso', 'takata', 'mūko', 'looya', 'yehaye', 'maloata', 'nekasuwa', 'nekaloma'],
            12: ['linali', 'talose', 'aohana', 'kumo', 'hoya', 'wesa', 'loko']
        };
        
        const words = moduleWordMap[moduleId] || [];
        return TALOSI_DATA.words.filter(w => words.includes(w.talosi));
    }

    function renderQuestion() {
        if (currentQuestionIndex >= questionsQueue.length) {
            if (wrongQueue.length > 0) {
                questionsQueue = [...wrongQueue];
                wrongQueue = [];
                currentQuestionIndex = 0;
                showRetryScreen();
                return;
            }
            finishLesson();
            return;
        }

        const q = questionsQueue[currentQuestionIndex];
        const progress = (currentQuestionIndex / questionsQueue.length) * 100;
        document.querySelector('#lesson-progress-bar .fill').style.width = `${progress}%`;
        document.getElementById('lesson-title').textContent =
            `${currentModule.title} — ${currentLesson.title} (${currentQuestionIndex + 1}/${questionsQueue.length})`;

        selectedOption = null;
        userTilesOrder = [];
        answered = false;

        let html = '';

        if (q.type === 'choice') {
            html = `<h4>${q.question}</h4><div class="lesson-options">`;
            q.options.forEach((opt, idx) => {
                html += `<button class="option-btn" data-idx="${idx}">${opt}</button>`;
            });
            html += `</div>`;
        } else if (q.type === 'dialogue') {
            html = `
                <div class="dialogue-box">
                    <div class="speaker">${q.speaker}:</div>
                    <div class="speech">"${q.text}"</div>
                    <div class="translation">(${q.translation})</div>
                </div>
                <h4>${q.question}</h4>
                <div class="lesson-options">`;
            q.options.forEach((opt, idx) => {
                html += `<button class="option-btn" data-idx="${idx}">${opt}</button>`;
            });
            html += `</div>`;
        } else if (q.type === 'tiles') {
            html = `<h4>${q.question}</h4>
                    <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;margin-bottom:15px;">Нажимай на плитки внизу, чтобы собрать фразу. Клик по плитке в ответе — вернёт её обратно.</p>
                    <div class="tiles-answer" id="tiles-answer"></div>
                    <div class="tiles-pool" id="tiles-pool"></div>`;
        } else if (q.type === 'input') {
            html = `<h4>${q.question}</h4>
                    <input type="text" id="input-answer" class="input-answer" placeholder="Введите ответ..." autocomplete="off">`;
        }

        questionContainer.innerHTML = html;
        checkBtn.classList.remove('hidden');
        checkBtn.textContent = 'Проверить';
        nextBtn.classList.add('hidden');

        if (q.type === 'choice' || q.type === 'dialogue') {
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if (answered) return;
                    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                    e.target.classList.add('selected');
                    selectedOption = parseInt(e.target.dataset.idx);
                });
            });
        } else if (q.type === 'tiles') {
            const pool = document.getElementById('tiles-pool');
            const answer = document.getElementById('tiles-answer');
            const shuffled = [...q.tiles].sort(() => Math.random() - 0.5);
            shuffled.forEach((tile, idx) => {
                const btn = document.createElement('button');
                btn.className = 'tile';
                btn.textContent = tile;
                btn.dataset.idx = idx;
                btn.addEventListener('click', () => {
                    if (answered) return;
                    if (btn.parentElement === pool) {
                        answer.appendChild(btn);
                        userTilesOrder.push(tile);
                    } else {
                        pool.appendChild(btn);
                        const idx = userTilesOrder.indexOf(tile);
                        if (idx > -1) userTilesOrder.splice(idx, 1);
                    }
                });
                pool.appendChild(btn);
            });
        } else if (q.type === 'input') {
            const input = document.getElementById('input-answer');
            input.focus();
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !answered) checkBtn.click();
            });
        }
    }

    function showRetryScreen() {
        document.querySelector('#lesson-progress-bar .fill').style.width = `100%`;
        document.getElementById('lesson-title').textContent = `${currentModule.title} — Повтор ошибок`;
        questionContainer.innerHTML = `
            <div class="theory-box" style="text-align:center;">
                <h4>⚠️ Есть ошибки!</h4>
                <p style="color:#fff;font-size:1.1rem;margin:15px 0;">Ты ответил неправильно на ${wrongQueue.length} вопрос(ов). Сейчас повторим их ещё раз!</p>
            </div>
        `;
        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = 'Повторить ошибки →';
    }

    checkBtn.addEventListener('click', () => {
        if (answered) return;
        const q = questionsQueue[currentQuestionIndex];
        let isCorrect = false;

        if (q.type === 'choice' || q.type === 'dialogue') {
            if (selectedOption === null) return;
            isCorrect = selectedOption === q.correct;
            const btns = document.querySelectorAll('.option-btn');
            btns[selectedOption].classList.add(isCorrect ? 'correct' : 'wrong');
            if (!isCorrect) {
                btns[q.correct].classList.add('correct');
                const hint = document.createElement('div');
                hint.className = 'correct-hint';
                hint.textContent = `Правильный ответ: ${q.options[q.correct]}`;
                questionContainer.appendChild(hint);
            }
        } else if (q.type === 'tiles') {
            if (userTilesOrder.length === 0) return;
            const userAnswer = userTilesOrder.join(' ');
            isCorrect = userAnswer === q.correct;
            const answerDiv = document.getElementById('tiles-answer');
            answerDiv.classList.add(isCorrect ? 'correct-answer' : 'wrong-answer');
            if (!isCorrect) {
                const hint = document.createElement('div');
                hint.className = 'correct-hint';
                hint.textContent = `Правильный ответ: ${q.correct}`;
                questionContainer.appendChild(hint);
            }
        } else if (q.type === 'input') {
            const input = document.getElementById('input-answer');
            const userAnswer = input.value.trim().toLowerCase().replace(/[.!?,]/g, '');
            const allCorrect = [q.correct, ...(q.alternatives || [])].map(s => s.toLowerCase().replace(/[.!?,]/g, ''));
            isCorrect = allCorrect.includes(userAnswer);
            input.classList.add(isCorrect ? 'correct-answer' : 'wrong-answer');
            if (!isCorrect) {
                const hint = document.createElement('div');
                hint.className = 'correct-hint';
                hint.textContent = `Правильный ответ: ${q.correct}`;
                questionContainer.appendChild(hint);
            }
        }

        answered = true;

        if (isCorrect) {
            user.xp += 10;
        } else {
            wrongQueue.push(q);
        }
        updateStats();

        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = isCorrect ? 'Далее →' : 'Понятно, далее →';
    });

    nextBtn.addEventListener('click', () => {
        if (showingTheory) {
            showingTheory = false;
            renderQuestion();
            return;
        }
        currentQuestionIndex++;
        renderQuestion();
    });

    function finishLesson() {
        const lessonId = currentLesson.id;
        const wasCompleted = user.completedLessons.includes(lessonId);
        if (!wasCompleted) {
            user.completedLessons.push(lessonId);
            updateStats();
        }

        const nextLesson = currentModule.lessons.find(l => !user.completedLessons.includes(l.id));
        const moduleDone = !nextLesson;

        document.querySelector('#lesson-progress-bar .fill').style.width = `100%`;
        document.getElementById('lesson-title').textContent = moduleDone ? '🎉 Модуль завершён!' : '✅ Урок завершён!';
        questionContainer.innerHTML = `
            <div class="theory-box" style="text-align:center;">
                <h4>${moduleDone ? '🏝️ Ты прошёл весь модуль!' : '🌴 Отличная работа!'}</h4>
                <p style="color:#fff;font-size:1.1rem;margin:15px 0;">
                    ${moduleDone 
                        ? 'Ты освоил тему "' + currentModule.title + '". Теперь доступен следующий модуль!' 
                        : 'Следующий урок: <strong>' + nextLesson.title + '</strong>'}
                </p>
                <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;">Заработано XP: ${user.xp}</p>
            </div>
        `;
        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = moduleDone ? 'Вернуться к карте →' : 'Следующий урок →';

        nextBtn.onclick = () => {
            if (moduleDone) {
                modal.classList.add('hidden');
                renderCourseMap();
            } else {
                currentLesson = nextLesson;
                const originalQuestions = [...currentLesson.questions];
                const extraQuestions = generateExtraQuestions(currentLesson, currentModule.id);
                questionsQueue = [...originalQuestions, ...extraQuestions];
                wrongQueue = [];
                currentQuestionIndex = 0;
                showingTheory = true;
                renderTheory();
                nextBtn.onclick = null;
            }
        };
    }

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        renderCourseMap();
    });

    function startInfinitePractice() {
        currentModule = INFINITE_PRACTICE;
        currentLesson = { id: "inf.1", title: "Случайные слова" };
        questionsQueue = generateRandomQuestions(15);
        wrongQueue = [];
        currentQuestionIndex = 0;
        showingTheory = false;
        modal.classList.remove('hidden');
        renderQuestion();
    }

    function generateRandomQuestions(count) {
        const questions = [];
        const words = TALOSI_DATA.words.filter(w => !['particle', 'suffix'].includes(w.type));
        for (let i = 0; i < count; i++) {
            const word = words[Math.floor(Math.random() * words.length)];
            const direction = Math.random() > 0.5 ? 'ru_to_talosi' : 'talosi_to_ru';

            if (direction === 'ru_to_talosi') {
                const wrongOptions = [];
                while (wrongOptions.length < 3) {
                    const rnd = words[Math.floor(Math.random() * words.length)];
                    if (rnd.talosi !== word.talosi && !wrongOptions.includes(rnd.talosi)) wrongOptions.push(rnd.talosi);
                }
                const options = [word.talosi, ...wrongOptions].sort(() => Math.random() - 0.5);
                questions.push({ type: 'choice', question: `Как будет "${word.ru}" на Talosi?`, options, correct: options.indexOf(word.talosi) });
            } else {
                const wrongOptions = [];
                while (wrongOptions.length < 3) {
                    const rnd = words[Math.floor(Math.random() * words.length)];
                    if (rnd.ru !== word.ru && !wrongOptions.includes(rnd.ru)) wrongOptions.push(rnd.ru);
                }
                const options = [word.ru, ...wrongOptions].sort(() => Math.random() - 0.5);
                questions.push({ type: 'choice', question: `Что означает "${word.talosi}"?`, options, correct: options.indexOf(word.ru) });
            }
        }
        return questions;
    }
}

/* ============================================================
   6. СЛОВАРЬ
   ============================================================ */
function initDictionary() {
    const searchInput = document.getElementById('dict-search');
    const resultsContainer = document.getElementById('dict-results');

    const categories = [
        { id: 'all', label: 'Все' },
        { id: 'noun', label: 'Существительные' },
        { id: 'verb', label: 'Глаголы' },
        { id: 'adj', label: 'Прилагательные' },
        { id: 'adv', label: 'Наречия' },
        { id: 'pronoun', label: 'Местоимения' },
        { id: 'number', label: 'Числа' },
        { id: 'question', label: 'Вопросы' },
        { id: 'greeting', label: 'Этикет' },
        { id: 'phrase', label: 'Фразы' },
        { id: 'slang', label: 'Сленг' },
        { id: 'interjection', label: 'Междометия' },
        { id: 'preposition', label: 'Предлоги' },
        { id: 'conjunction', label: 'Союзы' },
        { id: 'particle', label: 'Частицы' },
        { id: 'name', label: 'Имена' }
    ];

    let activeCategory = 'all';
    let displayedCount = 0;
    const PAGE_SIZE = 60;

    const filtersContainer = document.createElement('div');
    filtersContainer.className = 'category-filters';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `category-btn ${cat.id === 'all' ? 'active' : ''}`;
        btn.textContent = cat.label;
        btn.dataset.cat = cat.id;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = cat.id;
            displayedCount = 0;
            renderWords(searchInput.value);
        });
        filtersContainer.appendChild(btn);
    });
    searchInput.parentElement.insertAdjacentElement('afterend', filtersContainer);

    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'load-more-btn hidden';
    loadMoreBtn.textContent = 'Показать ещё 60 слов';
    loadMoreBtn.addEventListener('click', () => {
        displayedCount += PAGE_SIZE;
        renderWords(searchInput.value, true);
    });
    resultsContainer.insertAdjacentElement('afterend', loadMoreBtn);

    function normalizeForSearch(str) {
        return str.toLowerCase()
            .replace(/ā/g, 'aa').replace(/ē/g, 'ee').replace(/ī/g, 'ii')
            .replace(/ō/g, 'oo').replace(/ū/g, 'uu');
    }

    function renderWords(filter = "", append = false) {
        if (!append) {
            resultsContainer.innerHTML = "";
            displayedCount = PAGE_SIZE;
        }

        const normalizedFilter = normalizeForSearch(filter);
        const filtered = TALOSI_DATA.words.filter(w => {
            const matchCat = activeCategory === 'all' || w.type === activeCategory;
            const matchSearch = !filter || 
                normalizeForSearch(w.talosi).includes(normalizedFilter) || 
                w.ru.toLowerCase().includes(filter.toLowerCase());
            return matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            resultsContainer.innerHTML = '<p style="text-align:center;opacity:0.6;grid-column:1/-1;color:#fff;">Ничего не найдено</p>';
            loadMoreBtn.classList.add('hidden');
            return;
        }

        const start = append ? displayedCount - PAGE_SIZE : 0;
        const end = append ? displayedCount : PAGE_SIZE;
        const slice = filtered.slice(start, end);

        slice.forEach(word => {
            const card = document.createElement('div');
            card.className = "word-card";
            card.innerHTML = `
                <div class="card-header">
                    <span class="t-word">${word.talosi}</span>
                    <span class="card-meta">${word.type}</span>
                </div>
                <div class="r-word">${word.ru}</div>
            `;
            resultsContainer.appendChild(card);
        });

        if (filtered.length > displayedCount) {
            loadMoreBtn.classList.remove('hidden');
            loadMoreBtn.textContent = `Показать ещё (осталось ${filtered.length - displayedCount})`;
        } else {
            loadMoreBtn.classList.add('hidden');
        }
    }

    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => renderWords(e.target.value), 200);
    });

    renderWords();
}

/* ============================================================
   7. ПЕРЕВОДЧИК (ГИБРИД)
   ============================================================ */
function initTranslator() {
    const source = document.getElementById('source-text');
    const target = document.getElementById('target-text');
    const grammarNote = document.getElementById('grammar-breakdown');
    const clearBtn = document.getElementById('clear-text');

    const ruIndex = new Map();
    const talosiIndex = new Map();
    const ruRootIndex = new Map();

    TALOSI_DATA.words.forEach(w => {
        const ruKey = w.ru.toLowerCase().split(',')[0].trim();
        if (!ruIndex.has(ruKey)) ruIndex.set(ruKey, []);
        ruIndex.get(ruKey).push(w);
        talosiIndex.set(w.talosi.toLowerCase(), w);

        const root = getRussianRoot(ruKey);
        if (root && root.length >= 3) {
            if (!ruRootIndex.has(root)) ruRootIndex.set(root, []);
            ruRootIndex.get(root).push(w);
        }
    });

    const SERVICE_WORDS = {
        'не': { type: 'negation', value: 'ao' },
        'нет': { type: 'negation', value: 'ao' },
        'буду': { type: 'future', value: 'wa' },
        'будет': { type: 'future', value: 'wa' },
        'будем': { type: 'future', value: 'wa' },
        'будут': { type: 'future', value: 'wa' },
        'будешь': { type: 'future', value: 'wa' },
        'будете': { type: 'future', value: 'wa' },
        'был': { type: 'past', value: 'mo' },
        'была': { type: 'past', value: 'mo' },
        'было': { type: 'past', value: 'mo' },
        'были': { type: 'past', value: 'mo' },
        'мой': { type: 'possessive', value: 'ai ti' },
        'моя': { type: 'possessive', value: 'ai ti' },
        'моё': { type: 'possessive', value: 'ai ti' },
        'мои': { type: 'possessive', value: 'ai ti' },
        'твой': { type: 'possessive', value: 'eo ti' },
        'твоя': { type: 'possessive', value: 'eo ti' },
        'твоё': { type: 'possessive', value: 'eo ti' },
        'твои': { type: 'possessive', value: 'eo ti' },
        'наш': { type: 'possessive', value: 'aika ti' },
        'наша': { type: 'possessive', value: 'aika ti' },
        'наше': { type: 'possessive', value: 'aika ti' },
        'наши': { type: 'possessive', value: 'aika ti' },
        'его': { type: 'possessive', value: 'sewa ti' },
        'её': { type: 'possessive', value: 'sewa ti' },
        'их': { type: 'possessive', value: 'sewaka ti' }
    };

    const TALOSI_ALPHABET = 'aeiouhklnmstwy';
    const translitMap = {
        'а': 'a', 'б': 'w', 'в': 'w', 'г': 'k', 'д': 't', 'е': 'e', 'ё': 'o',
        'ж': 's', 'з': 's', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
        'н': 'n', 'о': 'o', 'п': 'w', 'р': 'l', 'с': 's', 'т': 't', 'у': 'u',
        'ф': 'w', 'х': 'h', 'ц': 'k', 'ч': 'k', 'ш': 's', 'щ': 's',
        'ъ': '', 'ы': 'i', 'ь': '', 'э': 'e', 'ю': 'u', 'я': 'a'
    };

    source.addEventListener('input', () => {
        const text = source.value.trim();
        if (!text) {
            target.textContent = "";
            grammarNote.textContent = "";
            return;
        }
        const isRussian = /[а-яА-ЯёЁ]/.test(text);
        translateText(text, isRussian);
    });

    clearBtn.addEventListener('click', () => {
        source.value = "";
        target.textContent = "";
        grammarNote.textContent = "";
    });

    function translateText(originalText, isRussian) {
        const sentences = originalText.split(/(?<=[.!?])\s+/);
        const translatedSentences = sentences.map(sent => translateSentence(sent, isRussian));
        target.textContent = translatedSentences.join(' ');
    }

    function translateSentence(sentence, isRussian) {
        if (!sentence.trim()) return '';

        const isQuestion = /\?\s*$/.test(sentence) || /¿/.test(sentence);
        const isExclamation = /!\s*$/.test(sentence) && !isQuestion;

        let body = sentence.replace(/[¿¡?!.]+/g, '').trim();
        if (!body) return sentence;

        const tokens = body.split(/\s+/);
        let resultTokens = [];
        let notes = [];
        let tenseParticle = '';
        let hasNegation = false;

        if (isRussian) {
            tokens.forEach(token => {
                const lowerToken = token.toLowerCase();

                if (SERVICE_WORDS[lowerToken]) {
                    const service = SERVICE_WORDS[lowerToken];
                    if (service.type === 'negation') {
                        hasNegation = true;
                    } else if (service.type === 'future' || service.type === 'past') {
                        tenseParticle = service.value;
                    } else if (service.type === 'possessive') {
                        resultTokens.push(service.value);
                    }
                    notes.push(`«${token}» → ${service.value}`);
                    return;
                }

                const found = findWordSmart(lowerToken);

                if (found) {
                    let word = found.talosi;

                    if (found.type === 'verb' && word.endsWith('ke')) {
                        const prevWord = resultTokens[resultTokens.length - 1];
                        const isAfterPronoun = ['ai', 'eo', 'sewa', 'aika', 'luowa', 'sewaka'].includes(prevWord);
                        if (isAfterPronoun && !tenseParticle) {
                            word = word.slice(0, -2);
                        }
                    }

                    if (tenseParticle && found.type === 'verb') {
                        resultTokens.push(tenseParticle);
                        tenseParticle = '';
                    }

                    if (hasNegation && (found.type === 'verb' || word === 'se')) {
                        resultTokens.push('ao');
                        hasNegation = false;
                    }

                    resultTokens.push(word);
                } else {
                    const adapted = adaptToTalosi(token);
                    resultTokens.push(adapted);
                    notes.push(`«${token}» → ${adapted}`);
                }
            });

            if (hasNegation) {
                resultTokens.push('ao');
            }

            if (resultTokens.length >= 2) {
                const first = resultTokens[0];
                const second = resultTokens[1];
                const pronouns = ['ai', 'eo', 'sewa', 'aika', 'luowa', 'sewaka'];
                if (pronouns.includes(first) && second !== 'se' && second !== 'mo' && second !== 'wa' && second !== 'ao') {
                    resultTokens.splice(1, 0, 'se');
                }
            }

            resultTokens = removeDuplicates(resultTokens);

        } else {
            tokens.forEach(token => {
                let base = token.toLowerCase();
                let suffixInfo = '';
                let prefixInfo = '';

                if (base.startsWith('mo ')) {
                    prefixInfo = '[прош.] ';
                    base = base.replace(/^mo\s*/, '');
                } else if (base.startsWith('wa ')) {
                    prefixInfo = '[буд.] ';
                    base = base.replace(/^wa\s*/, '');
                } else if (base.startsWith('ao ')) {
                    prefixInfo = '[не] ';
                    base = base.replace(/^ao\s*/, '');
                }

                if (base.endsWith('ka')) {
                    base = base.slice(0, -2);
                    suffixInfo = ' (мн.ч.)';
                } else if (base.endsWith('ke')) {
                    base = base.slice(0, -2);
                    suffixInfo = ' (инф.)';
                }

                let derivationInfo = '';
                if (base.endsWith('no')) {
                    derivationInfo = ' [профессия]';
                } else if (base.endsWith('loma')) {
                    derivationInfo = ' [место]';
                } else if (base.endsWith('kāte') || base.endsWith('kate')) {
                    derivationInfo = ' [прибор]';
                }

                const found = talosiIndex.get(base);
                if (found) {
                    const mainTranslation = found.ru.split(',')[0].trim();
                    resultTokens.push(prefixInfo + mainTranslation + suffixInfo + derivationInfo);
                } else {
                    resultTokens.push(`[${base}]`);
                    notes.push(`«${base}» — неизвестно`);
                }
            });
        }

        let translatedBody = resultTokens.join(' ');
        let punctuation = '';

        if (isRussian) {
            if (isQuestion) {
                translatedBody = '¿' + translatedBody;
                punctuation = ' we?';
            } else if (isExclamation) {
                translatedBody = '¡' + translatedBody;
                punctuation = '!';
            } else {
                punctuation = '.';
            }
        } else {
            if (isQuestion) punctuation = '?';
            else if (isExclamation) punctuation = '!';
            else punctuation = '.';
        }

        grammarNote.textContent = notes.length ? notes.join(' • ') : 'Перевод выполнен';
        return translatedBody + punctuation;
    }

    function findWordSmart(token) {
        if (ruIndex.has(token)) return ruIndex.get(token)[0];

        const root = getRussianRoot(token);
        if (root && root.length >= 3 && ruRootIndex.has(root)) {
            return ruRootIndex.get(root)[0];
        }

        let bestMatch = null;
        let bestLen = 0;
        for (const [key, list] of ruIndex.entries()) {
            if (key.includes(token) || token.includes(key)) {
                if (key.length > bestLen) {
                    bestLen = key.length;
                    bestMatch = list[0];
                }
            }
        }
        return bestMatch;
    }

    function getRussianRoot(word) {
        let w = word.toLowerCase();
        const endings = ['ого', 'ому', 'ыми', 'ими', 'его', 'ему', 'ые', 'ие', 'ая', 'яя',
                         'ую', 'юю', 'ой', 'ей', 'ами', 'ями', 'ов', 'ев', 'ей', 'ий', 'ый',
                         'а', 'я', 'у', 'ю', 'е', 'и', 'ы', 'о', 'л', 'ла', 'ло', 'ли',
                         'ть', 'ти', 'ешь', 'ет', 'ем', 'ете', 'ут', 'ют', 'ишь', 'ит', 'им', 'ите', 'ат', 'ят',
                         'ся', 'сь'];
        for (const end of endings) {
            if (w.endsWith(end) && w.length > end.length + 2) {
                return w.slice(0, -end.length);
            }
        }
        return w;
    }

    function adaptToTalosi(ruWord) {
        let res = '';
        for (const char of ruWord.toLowerCase()) {
            if (translitMap[char] !== undefined) {
                res += translitMap[char];
            }
        }

        let fixed = '';
        for (let i = 0; i < res.length; i++) {
            fixed += res[i];
            if (!'aeiou'.includes(res[i]) && i + 1 < res.length && !'aeiou'.includes(res[i + 1])) {
                fixed += 'a';
            }
        }

        if (fixed.length > 0 && !'aeiou'.includes(fixed[fixed.length - 1])) {
            fixed += 'a';
        }

        while (fixed.length >= 2 && 'aeiou'.includes(fixed[fixed.length - 1]) && 'aeiou'.includes(fixed[fixed.length - 2])) {
            fixed = fixed.slice(0, -1);
        }

        fixed = fixed.split('').filter(c => TALOSI_ALPHABET.includes(c)).join('');

        return fixed || 'talo';
    }

    function removeDuplicates(arr) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            if (i === 0 || arr[i] !== arr[i - 1]) {
                result.push(arr[i]);
            }
        }
        return result;
    }
}
