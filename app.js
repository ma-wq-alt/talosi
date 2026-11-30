document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMusicPlayer();
    initCourse();
    initDictionary();
    initTranslator();
});

/* --- THEME MANAGER --- */
function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = toggle.querySelector('i');

    // Проверка сохраненной темы
    if (localStorage.getItem('theme') === 'dark') {
        body.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    toggle.addEventListener('click', () => {
        if (body.hasAttribute('data-theme')) {
            body.removeAttribute('data-theme');
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        }
    });
}

/* --- MUSIC PLAYER --- */
function initMusicPlayer() {
    const audio = new Audio();
    const playBtn = document.getElementById('play-btn');
    const fileInput = document.getElementById('audio-upload');
    const seekSlider = document.getElementById('seek-slider');
    const currTimeEl = document.getElementById('current-time');
    const durTimeEl = document.getElementById('duration');
    const icon = playBtn.querySelector('i');

    let isPlaying = false;

    // Загрузка файла пользователя
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const fileURL = URL.createObjectURL(file);
            audio.src = fileURL;
            resetPlayer();
        }
    });

    playBtn.addEventListener('click', () => {
        if (!audio.src) {
            alert("Пожалуйста, сначала загрузите аудиофайл (кнопка 'Загрузить MP3').");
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
        const progress = (audio.currentTime / audio.duration) * 100;
        seekSlider.value = progress || 0;
        currTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('loadedmetadata', () => {
        durTimeEl.textContent = formatTime(audio.duration);
    });

    seekSlider.addEventListener('input', () => {
        const time = (seekSlider.value / 100) * audio.duration;
        audio.currentTime = time;
    });

    function resetPlayer() {
        isPlaying = false;
        icon.classList.replace('fa-pause', 'fa-play');
        seekSlider.value = 0;
    }

    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

/* --- COURSE SYSTEM --- */
function initCourse() {
    const mapContainer = document.getElementById('course-map');
    const modal = document.getElementById('lesson-modal');
    const closeBtn = document.querySelector('.close-modal');
    const checkBtn = document.getElementById('check-answer-btn');
    const nextBtn = document.getElementById('next-question-btn');
    const questionContainer = document.getElementById('question-container');
    
    // Stats
    let xp = parseInt(localStorage.getItem('talosi_xp')) || 0;
    let completedModules = JSON.parse(localStorage.getItem('talosi_modules')) || [];
    
    document.getElementById('xp-count').textContent = xp;

    // Рендер карты
    TALOSI_DATA.course.forEach((mod, index) => {
        const node = document.createElement('div');
        const isLocked = index > 0 && !completedModules.includes(TALOSI_DATA.course[index-1].id);
        const isCompleted = completedModules.includes(mod.id);
        
        node.className = `module-node glass ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;
        node.innerHTML = `<i class="fa-solid ${mod.icon}"></i><div class="module-label">${mod.title}</div>`;
        
        if (!isLocked) {
            node.addEventListener('click', () => startLesson(mod));
        }
        
        mapContainer.appendChild(node);
    });

    // Логика урока
    let currentLesson = null;
    let currentLevelIndex = 0;
    let selectedOption = null;

    function startLesson(module) {
        if (module.levels.length === 0) {
            alert("Этот модуль в разработке!");
            return;
        }
        currentLesson = module;
        currentLevelIndex = 0;
        modal.classList.remove('hidden');
        renderQuestion();
    }

    function renderQuestion() {
        const level = currentLesson.levels[currentLevelIndex];
        document.getElementById('lesson-title').textContent = `${currentLesson.title}: Уровень ${currentLevelIndex + 1}`;
        
        // Прогресс бар
        const pct = ((currentLevelIndex) / currentLesson.levels.length) * 100;
        document.querySelector('.fill').style.width = `${pct}%`;

        let html = `<h4>${level.q}</h4><div class="lesson-options">`;
        level.options.forEach((opt, idx) => {
            html += `<button class="option-btn" data-idx="${idx}">${opt}</button>`;
        });
        html += `</div>`;
        
        questionContainer.innerHTML = html;
        checkBtn.classList.remove('hidden');
        nextBtn.classList.add('hidden');
        selectedOption = null;

        // Обработчики выбора
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
                e.target.classList.add('selected');
                selectedOption = parseInt(e.target.dataset.idx);
            });
        });
    }

    checkBtn.addEventListener('click', () => {
        if (selectedOption === null) return;
        
        const level = currentLesson.levels[currentLevelIndex];
        const btns = document.querySelectorAll('.option-btn');
        
        if (selectedOption === level.correct) {
            btns[selectedOption].classList.add('correct');
            xp += 10;
            document.getElementById('xp-count').textContent = xp;
            localStorage.setItem('talosi_xp', xp);
            
            checkBtn.classList.add('hidden');
            nextBtn.classList.remove('hidden');
        } else {
            btns[selectedOption].classList.add('wrong');
            btns[level.correct].classList.add('correct');
            // В реальной игре тут отнимались бы жизни
        }
    });

    nextBtn.addEventListener('click', () => {
        currentLevelIndex++;
        if (currentLevelIndex < currentLesson.levels.length) {
            renderQuestion();
        } else {
            // Урок пройден
            if (!completedModules.includes(currentLesson.id)) {
                completedModules.push(currentLesson.id);
                localStorage.setItem('talosi_modules', JSON.stringify(completedModules));
                location.reload(); // Перезагрузка для обновления карты
            } else {
                modal.classList.add('hidden');
            }
        }
    });

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
}

/* --- DICTIONARY --- */
function initDictionary() {
    const searchInput = document.getElementById('dict-search');
    const resultsContainer = document.getElementById('dict-results');

    function renderWords(filter = "") {
        resultsContainer.innerHTML = "";
        const filtered = TALOSI_DATA.words.filter(w => 
            w.talosi.toLowerCase().includes(filter.toLowerCase()) || 
            w.ru.toLowerCase().includes(filter.toLowerCase())
        );

        filtered.forEach(word => {
            // Определение ударения
            let displayTalosi = word.talosi;
            // Простая логика подсветки: если есть макроны, они уже в тексте. 
            // Если нет, ударение на 1 слог (визуально можно добавить апостроф или цвет, но здесь просто текст)
            
            const card = document.createElement('div');
            card.className = "word-card glass";
            card.innerHTML = `
                <div class="card-header">
                    <span class="t-word">${displayTalosi}</span>
                    <span class="card-meta">${word.type}</span>
                </div>
                <div class="r-word">${word.ru}</div>
                <button class="speak-btn" onclick="speak('${word.talosi}')"><i class="fa-solid fa-volume-high"></i></button>
            `;
            resultsContainer.appendChild(card);
        });
    }

    searchInput.addEventListener('input', (e) => renderWords(e.target.value));
    renderWords(); // Init
}

// Глобальная функция озвучки
window.speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US'; // Fallback, так как TTS для Talosi нет, используем английский для гласных
    utterance.rate = 0.8;
    speechSynthesis.speak(utterance);
};

/* --- TRANSLATOR ENGINE --- */
function initTranslator() {
    const source = document.getElementById('source-text');
    const target = document.getElementById('target-text');
    const grammarNote = document.getElementById('grammar-breakdown');
    const clearBtn = document.getElementById('clear-text');
    const speakBtn = document.getElementById('speak-source');

    // Словарь для быстрого поиска (Map)
    const dictMap = new Map();
    TALOSI_DATA.words.forEach(w => {
        dictMap.set(w.talosi, w);
        dictMap.set(w.ru, w);
    });

    source.addEventListener('input', () => {
        const text = source.value.trim();
        if (!text) {
            target.textContent = "";
            grammarNote.textContent = "";
            return;
        }

        // Определяем направление (простая эвристика: наличие кириллицы)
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
        if(source.value) speak(source.value);
    });

    function translateRuToTalosi(text) {
        // Очень упрощенный "умный" переводчик для демонстрации
        // Разбиваем на слова, убираем знаки препинания
        const rawWords = text.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").split(/\s+/);
        
        let result = [];
        let notes = [];

        rawWords.forEach(word => {
            // 1. Прямой поиск
            let found = TALOSI_DATA.words.find(w => w.ru === word);
            
            // 2. Адаптация заимствования (если не нашли)
            if (!found) {
                const adapted = adaptWord(word);
                found = { talosi: adapted, ru: word, type: "loan" };
                notes.push(`"${word}" адаптировано как "${adapted}"`);
            }

            // 3. Обработка грамматики (Примитивная)
            let outWord = found.talosi;
            
            // Если множественное число (русские окончания -ы, -и, -а) - грубая эвристика
            if (word.endsWith('ы') || word.endsWith('и') || word.endsWith('а')) {
                 if (!outWord.endsWith('ka')) outWord += "ka";
            }

            result.push(outWord);
        });

        target.textContent = result.join(" ");
        grammarNote.textContent = notes.join("; ");
    }

    function translateTalosiToRu(text) {
        const words = text.split(/\s+/);
        let result = [];
        
        words.forEach(w => {
            // Убираем суффиксы для поиска основы
            let base = w;
            let suffixInfo = "";
            
            if (w.endsWith('ka')) {
                base = w.slice(0, -2);
                suffixInfo = "(мн.ч.)";
            } else if (w.endsWith('ke')) {
                base = w.slice(0, -2);
                suffixInfo = "(инф.)";
            }

            let found = TALOSI_DATA.words.find(item => item.talosi === base);
            if (found) {
                result.push(`${found.ru} ${suffixInfo}`.trim());
            } else {
                result.push(w); // Неизвестное слово
            }
        });

        target.textContent = result.join(" ");
        grammarNote.textContent = "Дословный перевод.";
    }

    // Алгоритм адаптации заимствований (Spec A)
    function adaptWord(ruWord) {
        let res = "";
        const consonants = "бвгджзйклмнпрстфхцчшщ";
        
        for (let char of ruWord) {
            let c = char.toLowerCase();
            let replacement = c;

            // Замена согласных
            if ("бпвф".includes(c)) replacement = "w";
            else if ("гкхцч".includes(c)) replacement = "k";
            else if ("джзжшщ".includes(c)) replacement = "s";
            else if ("рл".includes(c)) replacement = "l";
            else if ("тд".includes(c)) replacement = "t";
            else if ("мн".includes(c)) replacement = c; // остаются
            else if ("й".includes(c)) replacement = "y";
            
            // Гласные транслитерируем напрямую (упрощенно)
            if ("аеиоуэюы".includes(c)) {
                if(c==='э') replacement='e';
                else if(c==='ю') replacement='u'; // грубо
                else if(c==='ы') replacement='i';
                else replacement = c; // a, o, u, i
            }

            res += replacement;
        }

        // Вставка гласных для открытых слогов (упрощенно: после каждой согласной гласная, если её нет)
        // Это сложная алгоритмическая задача, сделаем простую версию:
        // Если слово заканчивается на согласную -> добавляем 'a'
        if (res.length > 0 && !"aeiou".includes(res.slice(-1))) {
            res += "a";
        }
        
        // Убираем удвоения (запрещены)
        res = res.replace(/([bcdfghjklmnpqrstvwxyz])\1/g, '$1');

        return res;
    }
}
