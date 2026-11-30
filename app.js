/**
 * TALOSI APP v2.0
 * - Локальная регистрация/вход
 * - Исправленный переводчик (пунктуация, ¿ ¡)
 * - Без Google TTS
 * - Теория перед уроками
 */

document.addEventListener('DOMContentLoaded', () => {
    initAuth();
    initTheme();
    initMusicPlayer();
    initDictionary();
    initTranslator();
    // Курс инициализируется только после входа
});

/* ============================================================
   1. АВТОРИЗАЦИЯ И РЕГИСТРАЦИЯ (LocalStorage)
   ============================================================ */
function initAuth() {
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const toggleAuthBtn = document.getElementById('toggle-auth');
    
    // Проверка сессии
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
        document.getElementById('user-nickname').textContent = user.nickname;
        initCourse(user); // Запускаем курс с данными пользователя
    }

    function renderLoginForm() {
        loginForm.innerHTML = `
            <h2>Вход в Talosi</h2>
            <input type="text" id="login-nick" placeholder="Никнейм" autocomplete="off">
            <input type="password" id="login-pass" placeholder="Пароль">
            <button id="btn-login" class="btn-primary">Войти</button>
            <p class="auth-switch">Нет аккаунта? <span id="to-register">Зарегистрироваться</span></p>
        `;

        document.getElementById('btn-login').addEventListener('click', handleLogin);
        document.getElementById('to-register').addEventListener('click', renderRegisterForm);
    }

    function renderRegisterForm() {
        loginForm.innerHTML = `
            <h2>Регистрация</h2>
            <input type="text" id="reg-nick" placeholder="Придумай никнейм" autocomplete="off">
            <input type="password" id="reg-pass" placeholder="Придумай пароль">
            <input type="password" id="reg-pass-confirm" placeholder="Повтори пароль">
            <button id="btn-register" class="btn-primary">Создать аккаунт</button>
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
        
        // Автологин после регистрации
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

    // Глобальный выход (можно повесить на кнопку в профиле)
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
   3. МУЗЫКАЛЬНЫЙ ПЛЕЕР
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

    let isPlaying = false;

    if (TALOSI_DATA.anthem && lyricsDisplay) {
        lyricsDisplay.innerHTML = TALOSI_DATA.anthem.lyrics.map(line =>
            `<div class="lyric-line">
                <span class="talosi">${line.t}</span>
                <span class="russian">${line.r}</span>
            </div>`
        ).join('');
    }

    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            audio.src = URL.createObjectURL(file);
            resetPlayer();
        }
    });

    playBtn.addEventListener('click', () => {
        if (!audio.src) return alert("Сначала загрузите MP3-файл");
        if (isPlaying) {
            audio.pause();
            icon.classList.replace('fa-pause', 'fa-play');
        } else {
            audio.play();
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
   4. КУРС (С УЧЕТОМ ПОЛЬЗОВАТЕЛЯ)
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

    // Работаем с копией данных пользователя
    let user = {...currentUser};

    function saveUser() {
        localStorage.setItem('talosi_user', JSON.stringify(user));
        // Обновляем общую базу
        const db = JSON.parse(localStorage.getItem('talosi_users_db') || '{}');
        if(db[user.nickname.toLowerCase()]) {
            db[user.nickname.toLowerCase()] = user;
            localStorage.setItem('talosi_users_db', JSON.stringify(db));
        }
    }

    function updateStats() {
        xpEl.textContent = user.xp;
        livesEl.textContent = user.lives;
        streakEl.textContent = user.streak;
        saveUser();
    }
    updateStats();

    const allModules = [...COURSE_DATA, INFINITE_PRACTICE];
    allModules.forEach((mod, index) => {
        const node = document.createElement('div');
        const isLocked = index > 0 && index < COURSE_DATA.length && !isModuleCompleted(COURSE_DATA[index - 1].id);
        const isCompleted = mod.id === "infinite" ? false : isModuleCompleted(mod.id);

        node.className = `module-node ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;
        node.innerHTML = `<i class="fa-solid ${mod.icon}"></i><div class="module-label">${mod.title}</div>`;

        if (!isLocked) node.addEventListener('click', () => startModule(mod));
        mapContainer.appendChild(node);
    });

    function isModuleCompleted(moduleId) {
        const mod = COURSE_DATA.find(m => m.id === moduleId);
        if (!mod) return false;
        return mod.lessons.every(l => user.completedLessons.includes(l.id));
    }

    let currentModule = null;
    let currentLesson = null;
    let currentQuestionIndex = 0;
    let questionsQueue = [];
    let selectedOption = null;
    let showingTheory = false;

    function startModule(mod) {
        if (mod.id === "infinite") {
            startInfinitePractice();
            return;
        }
        currentModule = mod;
        currentLesson = mod.lessons.find(l => !user.completedLessons.includes(l.id)) || mod.lessons[0];
        questionsQueue = [...currentLesson.questions];
        currentQuestionIndex = 0;
        showingTheory = true;
        modal.classList.remove('hidden');
        renderTheory();
    }

    function renderTheory() {
        document.querySelector('#lesson-progress-bar .fill').style.width = `0%`;
        document.getElementById('lesson-title').textContent = `${currentModule.title} — ${currentLesson.title}`;

        questionContainer.innerHTML = `
            <div class="theory-box">
                <h4>📚 Теория перед уроком:</h4>
                <p>${currentModule.theory}</p>
                <div class="theory-example">
                    <h5>Примеры:</h5>
                    <ul>
                        <li><strong>Tawelo</strong> = Привет / Мир</li>
                        <li><strong>Ai se kanoa</strong> = Я друг</li>
                        <li><strong>Eo se lina kanoa</strong> = Ты хороший человек</li>
                    </ul>
                </div>
            </div>
        `;
        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
        nextBtn.textContent = 'Начать урок →';
    }

    function renderQuestion() {
        if (currentQuestionIndex >= questionsQueue.length) {
            finishLesson();
            return;
        }

        const q = questionsQueue[currentQuestionIndex];
        const progress = (currentQuestionIndex / questionsQueue.length) * 100;
        document.querySelector('#lesson-progress-bar .fill').style.width = `${progress}%`;
        document.getElementById('lesson-title').textContent = 
            `${currentModule.title} — ${currentLesson.title} (${currentQuestionIndex + 1}/${questionsQueue.length})`;

        selectedOption = null;
        let html = '';

        if (q.type === 'choice') {
            html = `<h4>${q.question}</h4><div class="lesson-options">`;
            q.options.forEach((opt, idx) => html += `<button class="option-btn" data-idx="${idx}">${opt}</button>`);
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
            q.options.forEach((opt, idx) => html += `<button class="option-btn" data-idx="${idx}">${opt}</button>`);
            html += `</div>`;
        } else if (q.type === 'tiles') {
            html = `<h4>${q.question}</h4>
                    <div class="tiles-answer" id="tiles-answer"></div>
                    <div class="tiles-pool" id="tiles-pool"></div>`;
        } else if (q.type === 'input') {
            html = `<h4>${q.question}</h4>
                    <input type="text" id="input-answer" class="input-answer" placeholder="Введите ответ..." autocomplete="off">`;
        }

        questionContainer.innerHTML = html;
        checkBtn.classList.remove('hidden');
        nextBtn.classList.add('hidden');
        nextBtn.textContent = 'Далее →';

        if (q.type === 'choice' || q.type === 'dialogue') {
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                    e.target.classList.add('selected');
                    selectedOption = parseInt(e.target.dataset.idx);
                });
            });
        }
    }

    checkBtn.addEventListener('click', () => {
        const q = questionsQueue[currentQuestionIndex];
        let isCorrect = false;

        if (q.type === 'choice' || q.type === 'dialogue') {
            if (selectedOption === null) return;
            isCorrect = selectedOption === q.correct;
            const btns = document.querySelectorAll('.option-btn');
            btns[selectedOption].classList.add(isCorrect ? 'correct' : 'wrong');
            if (!isCorrect) btns[q.correct].classList.add('correct');
        } else if (q.type === 'input') {
            const input = document.getElementById('input-answer');
            const userAnswer = input.value.trim().toLowerCase();
            const allCorrect = [q.correct, ...(q.alternatives || [])].map(s => s.toLowerCase());
            isCorrect = allCorrect.includes(userAnswer);
            input.style.borderColor = isCorrect ? '#2ecc71' : '#e74c3c';
        }

        if (isCorrect) user.xp += 10;
        else user.lives = Math.max(0, user.lives - 1);
        
        updateStats();
        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
    });

    nextBtn.addEventListener('click', () => {
        if (showingTheory) {
            showingTheory = false;
            renderQuestion();
        } else {
            currentQuestionIndex++;
            renderQuestion();
        }
    });

    function finishLesson() {
        const lessonId = currentLesson.id;
        if (!user.completedLessons.includes(lessonId)) {
            user.completedLessons.push(lessonId);
            
            const today = new Date().toDateString();
            if (user.lastPlayDate !== today) {
                user.streak++;
                user.lastPlayDate = today;
            }
            updateStats();
        }
        modal.classList.add('hidden');
        location.reload();
    }

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

    function startInfinitePractice() {
        currentModule = INFINITE_PRACTICE;
        currentLesson = { id: "inf.1", title: "Случайные слова" };
        questionsQueue = generateRandomQuestions(10);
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
   5. СЛОВАРЬ
   ============================================================ */
function initDictionary() {
    const searchInput = document.getElementById('dict-search');
    const resultsContainer = document.getElementById('dict-results');

    function normalizeForSearch(str) {
        return str.toLowerCase()
            .replace(/ā/g, 'aa').replace(/ē/g, 'ee').replace(/ī/g, 'ii')
            .replace(/ō/g, 'oo').replace(/ū/g, 'uu');
    }

    function renderWords(filter = "") {
        resultsContainer.innerHTML = "";
        const normalizedFilter = normalizeForSearch(filter);
        const filtered = TALOSI_DATA.words.filter(w =>
            normalizeForSearch(w.talosi).includes(normalizedFilter) ||
            w.ru.toLowerCase().includes(filter.toLowerCase())
        );

        if (filtered.length === 0) {
            resultsContainer.innerHTML = '<p style="text-align:center;opacity:0.6;grid-column:1/-1;color:#fff;">Ничего не найдено</p>';
            return;
        }

        filtered.forEach(word => {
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
    }

    searchInput.addEventListener('input', (e) => renderWords(e.target.value));
    renderWords();
}

/* ============================================================
   6. ПЕРЕВОДЧИК (ИСПРАВЛЕННЫЙ)
   ============================================================ */
function initTranslator() {
    const source = document.getElementById('source-text');
    const target = document.getElementById('target-text');
    const grammarNote = document.getElementById('grammar-breakdown');
    const clearBtn = document.getElementById('clear-text');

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
        // Сохраняем структуру предложений и знаков препинания
        // Разбиваем текст на токены: слова, знаки препинания, пробелы
        const tokens = originalText.match(/[\wāēīōū]+|[^\w\s]|[ \n]+/g) || [];
        
        let resultTokens = [];
        let notes = [];

        tokens.forEach(token => {
            // Если это пробел или перенос строки - оставляем как есть
            if (/^[ \n]+$/.test(token)) {
                resultTokens.push(token);
                return;
            }

            // Если это знак препинания
            if (/^[^\w\sāēīōū]+$/.test(token)) {
                // Обработка испанских знаков вопросов/восклицаний
                if (token === '?' && isRussian) {
                    resultTokens.push('¿');
                } else if (token === '!' && isRussian) {
                    // Проверяем, было ли начало предложения восклицательным
                    // Для простоты пока ставим ¡ если видим ! в русском тексте
                    resultTokens.push('¡'); 
                } else if (token === '¿' && !isRussian) {
                    resultTokens.push('?');
                } else if (token === '¡' && !isRussian) {
                    resultTokens.push('!');
                } else {
                    resultTokens.push(token);
                }
                return;
            }

            // Это слово
            const cleanWord = token.toLowerCase();
            
            if (isRussian) {
                // РУССКИЙ -> TALOSI
                let found = null;
                for (const [key, list] of ruIndex.entries()) {
                    if (key === cleanWord || key.startsWith(cleanWord + ' ') || key.includes(cleanWord)) {
                        found = list[0];
                        break;
                    }
                }

                if (!found) {
                    const adapted = adaptWord(cleanWord);
                    resultTokens.push(adapted);
                    notes.push(`«${cleanWord}» → ${adapted}`);
                } else {
                    let outWord = found.talosi;
                    // Эвристика множественного числа
                    if (/(ы|и|а|я)$/.test(cleanWord) && !['ai', 'eo', 'sewa', 'aika'].includes(outWord)) {
                        if (!outWord.endsWith('ka') && !outWord.endsWith('ke')) outWord += 'ka';
                    }
                    resultTokens.push(outWord);
                }
            } else {
                // TALOSI -> РУССКИЙ
                let base = cleanWord;
                let suffixInfo = '';

                if (cleanWord.endsWith('ka')) {
                    base = cleanWord.slice(0, -2);
                    suffixInfo = ' (мн.ч.)';
                } else if (cleanWord.endsWith('ke')) {
                    base = cleanWord.slice(0, -2);
                    suffixInfo = ' (инф.)';
                }

                const found = talosiIndex.get(base);
                if (found) {
                    const mainTranslation = found.ru.split(',')[0].trim();
                    resultTokens.push(mainTranslation + suffixInfo);
                } else {
                    resultTokens.push(`[${cleanWord}]`);
                    notes.push(`«${cleanWord}» — неизвестное слово`);
                }
            }
        });

        target.textContent = resultTokens.join('');
        grammarNote.textContent = notes.length ? notes.join(' • ') : 'Перевод выполнен';
    }

    /* Адаптация заимствований */
    function adaptWord(ruWord) {
        let res = '';
        for (const char of ruWord) {
            let c = char;
            if ('бпвф'.includes(c)) c = 'w';
            else if ('гкхцч'.includes(c)) c = 'k';
            else if ('дт'.includes(c)) c = 't';
            else if ('жзшщс'.includes(c)) c = 's';
            else if ('рл'.includes(c)) c = 'l';
            else if ('мн'.includes(c)) c = c;
            else if ('й'.includes(c)) c = 'y';
            else if ('а'.includes(c)) c = 'a';
            else if ('еэ'.includes(c)) c = 'e';
            else if ('и'.includes(c)) c = 'i';
            else if ('о'.includes(c)) c = 'o';
            else if ('ую'.includes(c)) c = 'u';
            else if ('я'.includes(c)) c = 'a';
            else if ('ы'.includes(c)) c = 'i';
            else c = '';
            res += c;
        }

        let fixed = '';
        const vowels = 'aeiou';
        for (let i = 0; i < res.length; i++) {
            fixed += res[i];
            if (!vowels.includes(res[i]) && (i + 1 >= res.length || !vowels.includes(res[i + 1]))) {
                fixed += 'a';
            }
        }
        fixed = fixed.replace(/([^aeiou])\1/g, '$1');
        return fixed;
    }
}
