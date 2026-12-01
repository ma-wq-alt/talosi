/**
 * TALOSI APP v5.0
 * - ИСПРАВЛЕННЫЙ ПЕРЕВОДЧИК (лемматизация, чистая латиница, правильная грамматика)
 * - Музыка anthem.mp3 из репозитория (для всех)
 * - Без location.reload() — не выкидывает
 * - Динамические примеры в теории по модулям
 * - Автогенерация доп. вопросов (~12 в уроке)
 * - Знаки ¿ ¡ правильные
 * - Tiles с кликом, повтор ошибок, экран завершения
 * - SPA-навигация, авторизация, словарь с категориями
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
            lives: 5,
            streak: 0,
            completedLessons: [],
            lastPlayDate: null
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
   4. МУЗЫКАЛЬНЫЙ ПЛЕЕР (anthem.mp3 из репозитория)
   ============================================================ */
function initMusicPlayer() {
    const audio = new Audio();
    const playBtn = document.getElementById('play-btn');
    const fileInput = document.getElementById('audio-upload');
    const seekSlider = document.getElementById('seek-slider');
    const currTimeEl = document.getElementById('current-time');
    const durTimeEl = document.getElementById('duration');
    const icon = playBtn.querySelector('i');
    const lyricsDisplay = document.getElementById('lyrics-display');
    const uploadArea = document.querySelector('.upload-area');

    let isPlaying = false;
    let customAudioLoaded = false;

    if (TALOSI_DATA.anthem && lyricsDisplay) {
        lyricsDisplay.innerHTML = TALOSI_DATA.anthem.lyrics.map(line =>
            `<div class="lyric-line">
                <span class="talosi">${line.t}</span>
                <span class="russian">${line.r}</span>
            </div>`
        ).join('');
    }

    audio.src = 'anthem.mp3';
    audio.addEventListener('canplaythrough', () => {
        if (uploadArea) uploadArea.classList.add('hidden');
        console.log('✅ Гимн загружен из репозитория');
    }, { once: true });
    audio.addEventListener('error', () => {
        console.log('⚠️ anthem.mp3 не найден, показываем кнопку загрузки');
        if (uploadArea) uploadArea.classList.remove('hidden');
    }, { once: true });

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            audio.src = URL.createObjectURL(file);
            customAudioLoaded = true;
            if (uploadArea) uploadArea.classList.add('hidden');
            resetPlayer();
        }
    });

    playBtn.addEventListener('click', () => {
        if (!audio.src && !customAudioLoaded) {
            return alert("Файл anthem.mp3 не найден. Загрузите свой MP3.");
        }
        if (isPlaying) {
            audio.pause();
            icon.classList.replace('fa-pause', 'fa-play');
        } else {
            audio.play().catch(err => {
                console.error('Ошибка воспроизведения:', err);
                alert('Не удалось воспроизвести. Попробуйте загрузить файл вручную.');
            });
            icon.classList.replace('fa-play', 'fa-pause');
        }
        isPlaying = !isPlaying;
    });

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) seekSlider.value = (audio.currentTime / audio.duration) * 100;
        currTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('loadedmetadata', () => durTimeEl.textContent = formatTime(audio.duration));

    audio.addEventListener('ended', () => {
        isPlaying = false;
        icon.classList.replace('fa-pause', 'fa-play');
        seekSlider.value = 0;
    });

    seekSlider.addEventListener('input', () => {
        if (audio.duration) audio.currentTime = (seekSlider.value / 100) * audio.duration;
    });

    function resetPlayer() {
        isPlaying = false;
        icon.classList.replace('fa-pause', 'fa-play');
        seekSlider.value = 0;
        currTimeEl.textContent = "0:00";
        durTimeEl.textContent = "0:00";
    }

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
    const livesEl = document.getElementById('lives-count');
    const streakEl = document.getElementById('streak-count');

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
        if (livesEl) livesEl.textContent = user.lives;
        if (streakEl) streakEl.textContent = user.streak;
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
            user.lives = Math.max(0, user.lives - 1);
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
            const today = new Date().toDateString();
            if (user.lastPlayDate !== today) {
                user.streak++;
                user.lastPlayDate = today;
            }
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
                <p style="color:rgba(255,255,255,0.7);font-size:0.95rem;">Заработано XP: ${user.xp} | Серия: ${user.streak} дней</p>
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
    let currentFiltered = [];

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

        currentFiltered = filtered;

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
   7. ПЕРЕВОДЧИК (ПОЛНОСТЬЮ ПЕРЕПИСАН)
   ============================================================ */
function initTranslator() {
    const source = document.getElementById('source-text');
    const target = document.getElementById('target-text');
    const grammarNote = document.getElementById('grammar-breakdown');
    const clearBtn = document.getElementById('clear-text');

    // Индексы для быстрого поиска
    const ruIndex = new Map();
    const talosiIndex = new Map();

    TALOSI_DATA.words.forEach(w => {
        const ruKey = w.ru.toLowerCase().split(',')[0].trim();
        if (!ruIndex.has(ruKey)) ruIndex.set(ruKey, []);
        ruIndex.get(ruKey).push(w);
        talosiIndex.set(w.talosi.toLowerCase(), w);
    });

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

        // Определяем тип предложения
        const isQuestion = /\?\s*$/.test(sentence) || /¿/.test(sentence);
        const isExclamation = /!\s*$/.test(sentence) && !isQuestion;

        // Извлекаем "тело" предложения без знаков препинания
        let body = sentence.replace(/[¿¡?!.]+/g, '').trim();
        if (!body) return sentence;

        const tokens = body.split(/\s+/);
        let resultTokens = [];
        let notes = [];

        if (isRussian) {
            // РУССКИЙ → TALOSI
            tokens.forEach(token => {
                const lemma = lemmatizeRussian(token);
                const found = findInDictionary(lemma);

                if (found) {
                    resultTokens.push(found.talosi);
                } else {
                    const adapted = adaptWord(token);
                    resultTokens.push(adapted);
                    notes.push(`«${token}» → ${adapted}`);
                }
            });
        } else {
            // TALOSI → РУССКИЙ
            tokens.forEach(token => {
                let base = token.toLowerCase();
                let suffixInfo = '';

                if (base.endsWith('ka')) {
                    base = base.slice(0, -2);
                    suffixInfo = ' (мн.ч.)';
                } else if (base.endsWith('ke')) {
                    base = base.slice(0, -2);
                    suffixInfo = ' (инф.)';
                }

                const found = talosiIndex.get(base);
                if (found) {
                    const mainTranslation = found.ru.split(',')[0].trim();
                    resultTokens.push(mainTranslation + suffixInfo);
                } else {
                    resultTokens.push(`[${base}]`);
                    notes.push(`«${base}» — неизвестное слово`);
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
            if (isQuestion) {
                punctuation = '?';
            } else if (isExclamation) {
                punctuation = '!';
            } else {
                punctuation = '.';
            }
        }

        grammarNote.textContent = notes.length ? notes.join(' • ') : 'Перевод выполнен';
        return translatedBody + punctuation;
    }

    // Лемматизация русских слов (упрощённая)
    function lemmatizeRussian(word) {
        let lemma = word.toLowerCase();
        
        // Убираем падежные окончания существительных и прилагательных
        const nounEndings = ['а', 'я', 'у', 'ю', 'ом', 'ем', 'е', 'и', 'ы', 'ов', 'ев', 'ами', 'ого', 'ому', 'ым', 'ой', 'ую', 'ые', 'их'];
        for (const ending of nounEndings) {
            if (lemma.endsWith(ending) && lemma.length > ending.length + 2) {
                lemma = lemma.slice(0, -ending.length);
                break;
            }
        }

        // Убираем глагольные окончания
        const verbEndings = ['ть', 'ти', 'л', 'ла', 'ли', 'ю', 'у', 'ешь', 'ет', 'ем', 'ете', 'ут', 'ют', 'ишь', 'ит', 'им', 'ите', 'ат', 'ят'];
        for (const ending of verbEndings) {
            if (lemma.endsWith(ending) && lemma.length > ending.length + 2) {
                lemma = lemma.slice(0, -ending.length);
                break;
            }
        }

        return lemma;
    }

    // Поиск в словаре с учётом леммы
    function findInDictionary(lemma) {
        // Прямой поиск
        if (ruIndex.has(lemma)) {
            return ruIndex.get(lemma)[0];
        }

        // Поиск по частичному совпадению
        for (const [key, list] of ruIndex.entries()) {
            if (key.includes(lemma) || lemma.includes(key)) {
                return list[0];
            }
        }

        return null;
    }

    // Адаптация заимствований (СТРОГО ЛАТИНИЦА)
    function adaptWord(ruWord) {
        let res = '';
        const translitMap = {
            'а': 'a', 'б': 'b', 'в': 'w', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'o',
            'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
            'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
            'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'shch',
            'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
        };

        for (const char of ruWord.toLowerCase()) {
            if (translitMap[char] !== undefined) {
                res += translitMap[char];
            }
        }

        // Разбиваем стечения согласных гласной 'a'
        let fixed = '';
        const vowels = 'aeiou';
        for (let i = 0; i < res.length; i++) {
            fixed += res[i];
            if (!vowels.includes(res[i]) && i + 1 < res.length && !vowels.includes(res[i + 1])) {
                fixed += 'a';
            }
        }

        // Добавляем гласную на конец, если слово оканчивается на согласную
        if (fixed.length > 0 && !vowels.includes(fixed[fixed.length - 1])) {
            fixed += 'a';
        }

        // Убираем двойные гласные на конце
        if (fixed.length >= 2 && vowels.includes(fixed[fixed.length - 1]) && vowels.includes(fixed[fixed.length - 2])) {
            fixed = fixed.slice(0, -1);
        }

        return fixed;
    }
}
