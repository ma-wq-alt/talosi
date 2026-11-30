/**
 * TALOSI APP — вся логика приложения
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMusicPlayer();
    initCourse();
    initDictionary();
    initTranslator();
});

/* ============================================================
   1. ТЕМА (ДЕНЬ / НОЧЬ)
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
   2. МУЗЫКАЛЬНЫЙ ПЛЕЕР + ТЕКСТ ГИМНА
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

    // Рендер текста гимна
    if (TALOSI_DATA.anthem && lyricsDisplay) {
        lyricsDisplay.innerHTML = TALOSI_DATA.anthem.lyrics.map(line =>
            `<div class="lyric-line">
                <span class="talosi">${line.t}</span><br>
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
        if (!audio.src) {
            alert("Сначала загрузите MP3-файл (кнопка 'Загрузить MP3 из Mureka').");
            return;
        }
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
        if (audio.duration) {
            seekSlider.value = (audio.currentTime / audio.duration) * 100;
        }
        currTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('loadedmetadata', () => {
        durTimeEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('ended', () => {
        isPlaying = false;
        icon.classList.replace('fa-pause', 'fa-play');
        seekSlider.value = 0;
    });

    seekSlider.addEventListener('input', () => {
        if (audio.duration) {
            audio.currentTime = (seekSlider.value / 100) * audio.duration;
        }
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
   3. КУРС (КАРТА, УРОКИ, XP, ЖИЗНИ, СЕРИЯ)
   ============================================================ */
function initCourse() {
    const mapContainer = document.getElementById('course-map');
    const modal = document.getElementById('lesson-modal');
    const closeBtn = document.querySelector('.close-modal');
    const checkBtn = document.getElementById('check-answer-btn');
    const nextBtn = document.getElementById('next-question-btn');
    const questionContainer = document.getElementById('question-container');

    const xpEl = document.getElementById('xp-count');
    const livesEl = document.getElementById('lives-count');
    const streakEl = document.getElementById('streak-count');

    // Состояние прогресса
    let xp = parseInt(localStorage.getItem('talosi_xp')) || 0;
    let lives = parseInt(localStorage.getItem('talosi_lives')) || 5;
    let streak = parseInt(localStorage.getItem('talosi_streak')) || 0;
    let completedLessons = JSON.parse(localStorage.getItem('talosi_lessons')) || [];
    let lastPlayDate = localStorage.getItem('talosi_last_play') || null;

    // Обновление серии дней
    const today = new Date().toDateString();
    if (lastPlayDate) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        if (lastPlayDate === yesterday.toDateString()) {
            // продолжаем серию
        } else if (lastPlayDate !== today) {
            streak = 0;
        }
    }

    function updateStats() {
        xpEl.textContent = xp;
        livesEl.textContent = lives;
        streakEl.textContent = streak;
        localStorage.setItem('talosi_xp', xp);
        localStorage.setItem('talosi_lives', lives);
        localStorage.setItem('talosi_streak', streak);
    }
    updateStats();

    // Рендер карты модулей
    const allModules = [...COURSE_DATA, INFINITE_PRACTICE];
    allModules.forEach((mod, index) => {
        const node = document.createElement('div');
        const isLocked = index > 0 && index < COURSE_DATA.length && !isLessonCompleted(`${COURSE_DATA[index - 1].id}.final`);
        const isCompleted = mod.id === "infinite" ? false : isModuleCompleted(mod.id);

        node.className = `module-node glass ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;
        node.innerHTML = `<i class="fa-solid ${mod.icon}"></i><div class="module-label">${mod.title}</div>`;

        if (!isLocked) {
            node.addEventListener('click', () => startModule(mod));
        }

        mapContainer.appendChild(node);
    });

    function isLessonCompleted(lessonId) {
        return completedLessons.includes(lessonId);
    }

    function isModuleCompleted(moduleId) {
        const mod = COURSE_DATA.find(m => m.id === moduleId);
        if (!mod) return false;
        return mod.lessons.every(l => isLessonCompleted(l.id));
    }

    // Состояние текущего урока
    let currentModule = null;
    let currentLesson = null;
    let currentQuestionIndex = 0;
    let questionsQueue = [];
    let selectedOption = null;
    let userTilesOrder = [];

    function startModule(mod) {
        if (mod.id === "infinite") {
            startInfinitePractice();
            return;
        }
        currentModule = mod;
        // Находим первый незавершённый урок
        currentLesson = mod.lessons.find(l => !isLessonCompleted(l.id)) || mod.lessons[0];
        questionsQueue = [...currentLesson.questions];
        currentQuestionIndex = 0;
        modal.classList.remove('hidden');
        renderQuestion();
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
        userTilesOrder = [];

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
                    <div class="tiles-answer" id="tiles-answer"></div>
                    <div class="tiles-pool" id="tiles-pool"></div>`;
        } else if (q.type === 'input') {
            html = `<h4>${q.question}</h4>
                    <input type="text" id="input-answer" class="input-answer" placeholder="Введите ответ..." autocomplete="off">`;
        }

        questionContainer.innerHTML = html;
        checkBtn.classList.remove('hidden');
        nextBtn.classList.add('hidden');

        // Обработчики для choice/dialogue
        if (q.type === 'choice' || q.type === 'dialogue') {
            document.querySelectorAll('.option-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                    e.target.classList.add('selected');
                    selectedOption = parseInt(e.target.dataset.idx);
                });
            });
        }
        // Обработчики для tiles
        else if (q.type === 'tiles') {
            const pool = document.getElementById('tiles-pool');
            const answer = document.getElementById('tiles-answer');
            const shuffled = [...q.tiles].sort(() => Math.random() - 0.5);
            shuffled.forEach((tile, idx) => {
                const btn = document.createElement('button');
                btn.className = 'tile';
                btn.textContent = tile;
                btn.dataset.idx = idx;
                btn.addEventListener('click', () => {
                    if (btn.parentElement === pool) {
                        answer.appendChild(btn);
                        userTilesOrder.push(tile);
                    } else {
                        pool.appendChild(btn);
                        userTilesOrder = userTilesOrder.filter(t => t !== tile);
                    }
                });
                pool.appendChild(btn);
            });
        }
        // Обработчики для input
        else if (q.type === 'input') {
            const input = document.getElementById('input-answer');
            input.focus();
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') checkBtn.click();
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
        } else if (q.type === 'tiles') {
            const userAnswer = userTilesOrder.join(' ');
            isCorrect = userAnswer === q.correct;
            const answerDiv = document.getElementById('tiles-answer');
            answerDiv.classList.add(isCorrect ? 'correct-answer' : 'wrong-answer');
        } else if (q.type === 'input') {
            const input = document.getElementById('input-answer');
            const userAnswer = input.value.trim();
            const allCorrect = [q.correct, ...(q.alternatives || [])].map(s => s.toLowerCase().replace(/[.!]/g, '').trim());
            isCorrect = allCorrect.includes(userAnswer.toLowerCase().replace(/[.!]/g, '').trim());
            input.classList.add(isCorrect ? 'correct-answer' : 'wrong-answer');
            if (!isCorrect) {
                const hint = document.createElement('div');
                hint.className = 'correct-hint';
                hint.textContent = `Правильный ответ: ${q.correct}`;
                input.parentElement.appendChild(hint);
            }
        }

        if (isCorrect) {
            xp += 10;
        } else {
            lives = Math.max(0, lives - 1);
        }
        updateStats();

        checkBtn.classList.add('hidden');
        nextBtn.classList.remove('hidden');
    });

    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        renderQuestion();
    });

    function finishLesson() {
        const lessonId = currentLesson.id;
        if (!completedLessons.includes(lessonId)) {
            completedLessons.push(lessonId);
            localStorage.setItem('talosi_lessons', JSON.stringify(completedLessons));

            // Обновляем серию
            const today = new Date().toDateString();
            if (lastPlayDate !== today) {
                streak++;
                lastPlayDate = today;
                localStorage.setItem('talosi_last_play', lastPlayDate);
            }
            updateStats();
        }
        modal.classList.add('hidden');
        location.reload();
    }

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));

    /* --- БЕСКОНЕЧНАЯ ПРАКТИКА --- */
    function startInfinitePractice() {
        currentModule = INFINITE_PRACTICE;
        currentLesson = { id: "inf.1", title: "Случайные слова" };
        questionsQueue = generateRandomQuestions(10);
        currentQuestionIndex = 0;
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
                    if (rnd.talosi !== word.talosi && !wrongOptions.includes(rnd.talosi)) {
                        wrongOptions.push(rnd.talosi);
                    }
                }
                const options = [word.talosi, ...wrongOptions].sort(() => Math.random() - 0.5);
                questions.push({
                    type: 'choice',
                    question: `Как будет "${word.ru}" на Talosi?`,
                    options: options,
                    correct: options.indexOf(word.talosi)
                });
            } else {
                const wrongOptions = [];
                while (wrongOptions.length < 3) {
                    const rnd = words[Math.floor(Math.random() * words.length)];
                    if (rnd.ru !== word.ru && !wrongOptions.includes(rnd.ru)) {
                        wrongOptions.push(rnd.ru);
                    }
                }
                const options = [word.ru, ...wrongOptions].sort(() => Math.random() - 0.5);
                questions.push({
                    type: 'choice',
                    question: `Что означает "${word.talosi}"?`,
                    options: options,
                    correct: options.indexOf(word.ru)
                });
            }
        }
        return questions;
    }
}

/* ============================================================
   4. СЛОВАРЬ (ПОИСК + УДАРЕНИЯ + ОЗВУЧКА)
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
            resultsContainer.innerHTML = '<p style="text-align:center;opacity:0.6;grid-column:1/-1;">Ничего не найдено</p>';
            return;
        }

        filtered.forEach(word => {
            const card = document.createElement('div');
            card.className = "word-card glass";
            const stressed = highlightStress(word.talosi);
            card.innerHTML = `
                <div class="card-header">
                    <span class="t-word">${stressed}</span>
                    <span class="card-meta">${word.type}</span>
                </div>
                <div class="r-word">${word.ru}</div>
                <button class="speak-btn" title="Озвучить"><i class="fa-solid fa-volume-high"></i></button>
            `;
            card.querySelector('.speak-btn').addEventListener('click', (e) => {
                e.stopPropagation();
                speak(word.talosi);
            });
            resultsContainer.appendChild(card);
        });
    }

    searchInput.addEventListener('input', (e) => renderWords(e.target.value));
    renderWords();
}

/* --- Подсветка ударного слога --- */
function highlightStress(word) {
    const syllables = splitIntoSyllables(word);
    if (syllables.length === 0) return word;

    let stressIdx = 0; // по умолчанию 1-й слог
    // Ищем долгую гласную
    const longVowels = ['ā', 'ē', 'ī', 'ō', 'ū'];
    for (let i = 0; i < word.length; i++) {
        if (longVowels.includes(word[i])) {
            // Определяем, в каком слоге эта гласная
            let pos = 0;
            for (let s = 0; s < syllables.length; s++) {
                pos += syllables[s].length;
                if (i < pos) {
                    stressIdx = s;
                    break;
                }
            }
            break;
        }
    }

    return syllables.map((syl, idx) => {
        if (idx === stressIdx) {
            return `<span class="stress-mark">${syl}</span>`;
        }
        return syl;
    }).join('');
}

function splitIntoSyllables(word) {
    const vowels = ['a', 'e', 'i', 'o', 'u', 'ā', 'ē', 'ī', 'ō', 'ū'];
    const syllables = [];
    let current = '';
    let lastWasVowel = false;

    for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        const isVowel = vowels.includes(ch);
        current += ch;

        if (isVowel) {
            if (lastWasVowel) {
                // две гласные подряд — это один слог с долгой гласной
                continue;
            }
            // после гласной может идти одна согласная — она относится к этому слогу (закон открытого слога)
            if (i + 1 < word.length && !vowels.includes(word[i + 1])) {
                if (i + 2 < word.length && !vowels.includes(word[i + 2])) {
                    // две согласные после — первая к текущему слогу, вторая к следующему
                    current += word[i + 1];
                    i++;
                }
            }
            syllables.push(current);
            current = '';
            lastWasVowel = true;
        } else {
            lastWasVowel = false;
        }
    }
    if (current) syllables.push(current);
    return syllables;
}

/* --- Озвучка --- */
function speak(text) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.75;
    utterance.pitch = 1.1;
    speechSynthesis.speak(utterance);
}
window.speak = speak;

/* ============================================================
   5. ПЕРЕВОДЧИК (ДВУСТОРОННИЙ + АДАПТАЦИЯ ЗАИМСТВОВАНИЙ)
   ============================================================ */
function initTranslator() {
    const source = document.getElementById('source-text');
    const target = document.getElementById('target-text');
    const grammarNote = document.getElementById('grammar-breakdown');
    const clearBtn = document.getElementById('clear-text');
    const speakBtn = document.getElementById('speak-source');

    // Индекс для быстрого поиска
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
        if (isRussian) {
            translateRuToTalosi(text);
        } else {
            translateTalosiToRu(text);
        }
    });

    clearBtn.addEventListener('click', () => {
        source.value = "";
        target.textContent = "";
        grammarNote.textContent = "";
    });

    speakBtn.addEventListener('click', () => {
        if (target.textContent) speak(target.textContent);
    });

    function translateRuToTalosi(text) {
        const rawWords = text.toLowerCase()
            .replace(/[.,!?;:]/g, '')
            .split(/\s+/)
            .filter(w => w);

        const result = [];
        const notes = [];

        rawWords.forEach(word => {
            // 1. Прямой поиск
            let found = null;
            for (const [key, list] of ruIndex.entries()) {
                if (key === word || key.startsWith(word + ' ') || key.includes(word)) {
                    found = list[0];
                    break;
                }
            }

            // 2. Адаптация заимствования
            if (!found) {
                const adapted = adaptWord(word);
                result.push(adapted);
                notes.push(`«${word}» → ${adapted}`);
            } else {
                let outWord = found.talosi;
                // Грубая эвристика множественного числа
                if (/(ы|и|а|я)$/.test(word) && !['ai', 'eo', 'sewa', 'aika'].includes(outWord)) {
                    if (!outWord.endsWith('ka') && !outWord.endsWith('ke')) {
                        outWord += 'ka';
                    }
                }
                result.push(outWord);
            }
        });

        target.textContent = result.join(' ');
        grammarNote.textContent = notes.length ? notes.join(' • ') : 'Дословный перевод';
    }

    function translateTalosiToRu(text) {
        const words = text.toLowerCase()
            .replace(/[.,!?;:¿]/g, '')
            .split(/\s+/)
            .filter(w => w);

        const result = [];
        const notes = [];

        words.forEach(w => {
            let base = w;
            let suffixInfo = '';

            if (w.endsWith('ka')) {
                base = w.slice(0, -2);
                suffixInfo = ' (мн.ч.)';
            } else if (w.endsWith('ke')) {
                base = w.slice(0, -2);
                suffixInfo = ' (инф.)';
            }

            const found = talosiIndex.get(base);
            if (found) {
                const mainTranslation = found.ru.split(',')[0].trim();
                result.push(mainTranslation + suffixInfo);
            } else {
                result.push(`[${w}]`);
                notes.push(`«${w}» — неизвестное слово`);
            }
        });

        target.textContent = result.join(' ');
        grammarNote.textContent = notes.length ? notes.join(' • ') : 'Дословный перевод';
    }

    /* --- Адаптация заимствований по правилам Talosi --- */
    function adaptWord(ruWord) {
        let res = '';
        for (const char of ruWord.toLowerCase()) {
            let c = char;
            // Согласные
            if ('бпвф'.includes(c)) c = 'w';
            else if ('гкхцч'.includes(c)) c = 'k';
            else if ('дт'.includes(c)) c = 't';
            else if ('жзшщс'.includes(c)) c = 's';
            else if ('рл'.includes(c)) c = 'l';
            else if ('мн'.includes(c)) c = c;
            else if ('й'.includes(c)) c = 'y';
            else if ('х'.includes(c)) c = 'h';
            // Гласные
            else if ('а'.includes(c)) c = 'a';
            else if ('еэ'.includes(c)) c = 'e';
            else if ('и'.includes(c)) c = 'i';
            else if ('о'.includes(c)) c = 'o';
            else if ('у'.includes(c)) c = 'u';
            else if ('ю'.includes(c)) c = 'u';
            else if ('я'.includes(c)) c = 'a';
            else if ('ы'.includes(c)) c = 'i';
            else c = ''; // остальные символы пропускаем
            res += c;
        }

        // Разбивка закрытых слогов: после согласной должна идти гласная
        let fixed = '';
        const vowels = 'aeiou';
        for (let i = 0; i < res.length; i++) {
            fixed += res[i];
            // Если текущий символ — согласная, а следующий — тоже согласная или конец слова
            if (!vowels.includes(res[i]) && (i + 1 >= res.length || !vowels.includes(res[i + 1]))) {
                fixed += 'a'; // вставляем гласную
            }
        }

        // Убираем удвоения согласных (запрещены)
        fixed = fixed.replace(/([^aeiou])\1/g, '$1');

        return fixed;
    }
}
