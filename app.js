// Application State
let state = {
    fromSurah: 1,
    fromVerse: 1,
    toSurah: 1,
    toVerse: 7,
    allVerses: [],
    remainingVerses: [],
    memorizedVerses: [],
    todayMistakes: [],
    sessionMistakes: [],
    sessionCorrect: 0,
    history: JSON.parse(localStorage.getItem('revisionHistory')) || [],
    mistakes: JSON.parse(localStorage.getItem('revisionMistakes')) || [],
    language: localStorage.getItem('appLanguage') || 'ar' // 'ar' for Arabic, 'en' for English
};

// DOM Elements
const setupScreen = document.getElementById('setupScreen');
const revisionScreen = document.getElementById('revisionScreen');
const completionScreen = document.getElementById('completionScreen');

const fromSurahSelect = document.getElementById('fromSurah');
const fromVerseSelect = document.getElementById('fromVerse');
const toSurahSelect = document.getElementById('toSurah');
const toVerseSelect = document.getElementById('toVerse');
const totalVersesDisplay = document.getElementById('totalVerses');
const editionSelect = document.getElementById('editionSelect');

const startBtn = document.getElementById('startBtn');
const backBtn = document.getElementById('backBtn'); // Kept for legacy if needed, or remove?
const homeBtn = document.getElementById('homeBtn');
const randomBtn = document.getElementById('randomBtn');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const restartBtn = document.getElementById('restartBtn');

// Confirm modal elements
const confirmModal = document.getElementById('confirmModal');
const confirmMessage = document.getElementById('confirmMessage');
const confirmOkBtn = document.getElementById('confirmOkBtn');
const confirmCancelBtn = document.getElementById('confirmCancelBtn');
const darkModeToggleBtn = document.getElementById('darkModeToggleBtn');

// New Screens & Nav
const historyScreen = document.getElementById('historyScreen');
const mistakesScreen = document.getElementById('mistakesScreen');
const historyNavBtn = document.getElementById('historyNavBtn');
const reviewNavBtn = document.getElementById('reviewNavBtn');
const startReviewBtn = document.getElementById('startReviewBtn');
const languageToggleBtn = document.getElementById('languageToggleBtn');

// Evaluation
const evaluationControls = document.getElementById('evaluationControls');
const evalCorrectBtn = document.getElementById('evalCorrectBtn');
const evalWrongBtn = document.getElementById('evalWrongBtn');
const historyList = document.getElementById('historyList');
const mistakesList = document.getElementById('mistakesList');

const surahNameHeader = document.getElementById('surahNameHeader');
const bismillah = document.getElementById('bismillah');
const versesContainer = document.getElementById('versesContainer');
const revealedCount = document.getElementById('revealedCount');
const totalVerseCount = document.getElementById('totalVerseCount');
const finalMemorized = document.getElementById('finalMemorized');

// Translations
const translations = {
    en: {
        appTitle: 'Quran Revision Helper',
        appSubtitle: 'Memorization Practice',
        sectionTitle: 'Choose Revision Range',
        styleLabel: 'Style',
        fromLabel: 'From',
        toLabel: 'To',
        surahLabel: 'Surah',
        verseLabel: 'Verse',
        start: 'Start Revision',
        totalVerses: 'Total Verses',
        scrollTopTitle: 'Scroll to Top',
        randomTitle: 'New Random Verse',
        homeTitle: 'Home',
        history: 'History',
        mistakes: 'Mistakes',
        reviewMistakes: 'Review Mistakes',
        emptyHistory: 'No history yet',
        emptyMistakes: 'No mistakes recorded',
        known: 'Known',
        forgot: 'Forgot',
        knownVsForgot: 'Known vs Forgot',
        revealedLabel: 'Revealed',
        totalLabel: 'Total',
        sessionsLabel: 'Sessions',
        totalVersesLabel: 'Total verses',
        avgAccuracy: 'Avg accuracy',
        totalMistakesLabel: 'Total mistakes',
        correctLabel: 'Correct',
        mistakesLabel: 'Mistakes',
        confirmHome: 'Return to Home? Your progress will be saved.',
        confirmOk: 'OK',
        confirmCancel: 'Cancel'
    },
    ar: {
        appTitle: 'مراجعة القرآن الكريم',
        appSubtitle: 'مساعد المراجعة والحفظ',
        sectionTitle: 'اختر نطاق المراجعة',
        styleLabel: 'الرواية',
        fromLabel: 'من',
        toLabel: 'إلى',
        surahLabel: 'السورة',
        verseLabel: 'الآية',
        start: 'ابدأ المراجعة',
        totalVerses: 'إجمالي الآيات',
        scrollTopTitle: 'اذهب للأعلى',
        randomTitle: 'آية عشوائية جديدة',
        homeTitle: 'الرئيسية',
        history: 'السجل',
        mistakes: 'الأخطاء',
        reviewMistakes: 'مراجعة الأخطاء',
        emptyHistory: 'لا يوجد سجل بعد',
        emptyMistakes: 'لا توجد أخطاء مسجلة',
        known: 'عرفتها',
        forgot: 'نسيتها',
        knownVsForgot: 'المعروفة مقابل المنسية',
        revealedLabel: 'المكشوفة',
        totalLabel: 'الإجمالي',
        sessionsLabel: 'الجلسات',
        totalVersesLabel: 'إجمالي الآيات',
        avgAccuracy: 'متوسط الدقة',
        totalMistakesLabel: 'إجمالي الأخطاء',
        correctLabel: 'الصحيحة',
        mistakesLabel: 'الأخطاء',
        confirmHome: 'العودة للرئيسية؟ سيتم حفظ تقدمك.',
        confirmOk: 'تأكيد',
        confirmCancel: 'إلغاء'
    }
};

// Toggle language between Arabic and English
function toggleLanguage() {
    state.language = state.language === 'ar' ? 'en' : 'ar';
    localStorage.setItem('appLanguage', state.language);
    applyLanguage(state.language);
}
// Toggle between light and dark mode
function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeIcon();
}

function updateDarkModeIcon() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    darkModeToggleBtn.textContent = currentTheme === 'light' ? '🌙' : '☀️';
}
function applyLanguage(lang) {
    const t = translations[lang];
    const htmlElement = document.documentElement;
    htmlElement.lang = lang === 'ar' ? 'ar' : 'en';
    htmlElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Toggle button label
    languageToggleBtn.textContent = lang === 'ar' ? '🌐 EN' : '🌐 AR';

    // Header titles
    const titleEl = document.querySelector('.app-title');
    if (titleEl) titleEl.textContent = t.appTitle;
    const subtitleEl = document.querySelector('.app-subtitle');
    if (subtitleEl) subtitleEl.textContent = t.appSubtitle;
    const sectionEl = document.querySelector('.section-title');
    if (sectionEl) sectionEl.textContent = t.sectionTitle;

    // Buttons
    if (historyNavBtn) historyNavBtn.textContent = `📜 ${t.history}`;
    if (reviewNavBtn) reviewNavBtn.textContent = `❌ ${t.mistakes}`;
    if (startBtn) {
        const spans = startBtn.querySelectorAll('span');
        spans.forEach(s => s.textContent = t.start);
    }
    if (scrollTopBtn) scrollTopBtn.title = `${t.scrollTopTitle}`;
    if (randomBtn) randomBtn.title = `${t.randomTitle}`;
    if (homeBtn) homeBtn.title = `${t.homeTitle}`;
    if (startReviewBtn) {
        const spans = startReviewBtn.querySelectorAll('span');
        spans.forEach(s => s.textContent = t.reviewMistakes);
    }

    // Range headings and labels
    const rangeHeadings = document.querySelectorAll('.range-group h3');
    if (rangeHeadings[0]) rangeHeadings[0].textContent = `${t.styleLabel}`;
    if (rangeHeadings[1]) rangeHeadings[1].textContent = `${t.fromLabel}`;
    if (rangeHeadings[2]) rangeHeadings[2].textContent = `${t.toLabel}`;
    const labels = document.querySelectorAll('.range-group label');
    labels.forEach(label => {
        if (label.textContent.includes('Surah') || label.textContent.includes('السورة')) label.textContent = `${t.surahLabel}`;
        if (label.textContent.includes('Verse') || label.textContent.includes('الآية')) label.textContent = `${t.verseLabel}`;
    });

    // Stats preview label
    const statLabel = document.querySelector('.stats-preview .stat-label');
    if (statLabel) statLabel.textContent = t.totalVerses;

    // Stats footer labels
    const footerLabels = document.querySelectorAll('.stats-footer .stat-label');
    if (footerLabels[0]) footerLabels[0].textContent = t.revealedLabel;
    if (footerLabels[1]) footerLabels[1].textContent = t.totalLabel;

    // History / Mistakes headers
    const historyHeader = historyScreen ? historyScreen.querySelector('h2') : null;
    if (historyHeader) historyHeader.textContent = t.history;
    const mistakesHeader = mistakesScreen ? mistakesScreen.querySelector('h2') : null;
    if (mistakesHeader) mistakesHeader.textContent = t.mistakes;
}

// Filter To Surah options to only show surahs after the selected From Surah
function updateToSurahOptions() {
    const fromSurahNum = parseInt(fromSurahSelect.value);
    const currentToValue = parseInt(toSurahSelect.value);
    
    // Clear To Surah options and repopulate
    toSurahSelect.innerHTML = '';
    
    QURAN_DATA.forEach(surah => {
        if (surah.number >= fromSurahNum) {
            const option = document.createElement('option');
            option.value = surah.number;
            option.textContent = `${surah.number}. ${surah.name} - ${surah.nameEn}`;
            toSurahSelect.appendChild(option);
        }
    });
    
    // Set To Surah to the current value if it's valid, otherwise set to From Surah
    if (currentToValue >= fromSurahNum) {
        toSurahSelect.value = currentToValue;
    } else {
        toSurahSelect.value = fromSurahNum;
    }
    
    // Update To Verse options for the new To Surah
    populateVerseSelect(toSurahSelect, toVerseSelect);
}

// Filter To Verse options based on From Surah and Verse
function updateToVerseOptions() {
    const fromSurahNum = parseInt(fromSurahSelect.value);
    const toSurahNum = parseInt(toSurahSelect.value);
    const fromVerseNum = parseInt(fromVerseSelect.value);
    
    if (fromSurahNum !== toSurahNum) {
        // If different surahs, allow all verses in To Surah
        populateVerseSelect(toSurahSelect, toVerseSelect);
        return;
    }
    
    // If same surah, filter To Verse to be >= From Verse
    const toSurah = QURAN_DATA.find(s => s.number === toSurahNum);
    const currentToValue = parseInt(toVerseSelect.value);
    
    toVerseSelect.innerHTML = '';
    
    for (let i = fromVerseNum; i <= toSurah.verses; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        toVerseSelect.appendChild(option);
    }
    
    // Set To Verse to current value if valid, otherwise to From Verse
    if (currentToValue >= fromVerseNum) {
        toVerseSelect.value = currentToValue;
    } else {
        toVerseSelect.value = fromVerseNum;
    }
}

// Initialize
function init() {
    // Debug Check
    if (typeof QURAN_DATA === 'undefined') {
        alert('Critical Error: quran-data.js failed to load. Please check that all files are uploaded.');
        document.body.innerHTML = '<div style="padding:20px; text-align:center; color:red"><h1>Error: Data File Missing</h1><p>quran-data.js is not loaded.</p></div>';
        return;
    }

    populateSurahSelects();
    // Initial population of verses
    populateVerseSelect(fromSurahSelect, fromVerseSelect);
    updateToSurahOptions(); // Use filtering function
    // loadState(); // Removed legacy resumption logic
    attachEventListeners();
    updateTotalVerses();

    // Apply saved language and theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateDarkModeIcon();
    applyLanguage(state.language);
}

// Populate Surah dropdowns
function populateSurahSelects() {
    QURAN_DATA.forEach(surah => {
        const option1 = document.createElement('option');
        option1.value = surah.number;
        option1.textContent = `${surah.number}. ${surah.name} - ${surah.nameEn}`;
        fromSurahSelect.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = surah.number;
        option2.textContent = `${surah.number}. ${surah.name} - ${surah.nameEn}`;
        toSurahSelect.appendChild(option2);
    });
}

// Event Listeners
function attachEventListeners() {
    fromSurahSelect.addEventListener('change', () => {
        populateVerseSelect(fromSurahSelect, fromVerseSelect);
        updateToSurahOptions(); // Filter To Surah options
        updateTotalVerses();
    });

    toSurahSelect.addEventListener('change', () => {
        populateVerseSelect(toSurahSelect, toVerseSelect);
        updateToVerseOptions(); // Filter To Verse if same surah
        updateTotalVerses();
    });

    fromVerseSelect.addEventListener('change', () => {
        updateToVerseOptions(); // Filter To Verse options when From Verse changes
        updateTotalVerses();
    });

    toVerseSelect.addEventListener('change', updateTotalVerses);

    startBtn.addEventListener('click', startRevision);
    if (backBtn) backBtn.addEventListener('click', goBack);
    if (homeBtn) homeBtn.addEventListener('click', goBack); // Reuse goBack logic for Home
    if (randomBtn) randomBtn.addEventListener('click', refreshRandomVerse);
    if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    if (restartBtn) restartBtn.addEventListener('click', restart);

    languageToggleBtn.addEventListener('click', toggleLanguage);
    darkModeToggleBtn.addEventListener('click', toggleDarkMode);
}

// Populate verse dropdown based on selected Surah
function populateVerseSelect(surahSelect, verseSelect, defaultVal = 1) {
    const surahNumber = parseInt(surahSelect.value);
    const surah = QURAN_DATA.find(s => s.number === surahNumber);

    // Save current selection if valid int, otherwise use default
    const currentVal = parseInt(verseSelect.value) || defaultVal;

    verseSelect.innerHTML = '';

    if (surah) {
        for (let i = 1; i <= surah.verses; i++) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = i;
            verseSelect.appendChild(option);
        }

        // Select value if within range
        if (currentVal <= surah.verses) {
            verseSelect.value = currentVal;
        } else {
            verseSelect.value = surah.verses;
        }
    }
}

// Calculate and display total verses
function updateTotalVerses() {
    const fromSurahNum = parseInt(fromSurahSelect.value);
    const fromVerseNum = parseInt(fromVerseSelect.value) || 1;
    const toSurahNum = parseInt(toSurahSelect.value);
    const toVerseNum = parseInt(toVerseSelect.value) || 1;

    let total = 0;

    if (!isNaN(fromSurahNum) && !isNaN(toSurahNum)) {
        if (fromSurahNum === toSurahNum) {
            total = Math.max(0, toVerseNum - fromVerseNum + 1);
        } else if (fromSurahNum < toSurahNum) {
            // First Surah
            const fromSurah = QURAN_DATA.find(s => s.number === fromSurahNum);
            if (fromSurah) total += fromSurah.verses - fromVerseNum + 1;

            // Middle Surahs
            for (let i = fromSurahNum + 1; i < toSurahNum; i++) {
                const surah = QURAN_DATA.find(s => s.number === i);
                if (surah) total += surah.verses;
            }

            // Last Surah
            total += toVerseNum;
        }
    }

    totalVersesDisplay.textContent = total;

    // Debug info if total is 0 (Unexpected for default view)
    if (total === 0) {
        totalVersesDisplay.innerHTML = `0 <span style="font-size:10px; color:red">(Debug: ${fromSurahSelect.value}:${fromVerseSelect.value} -> ${toSurahSelect.value}:${toVerseSelect.value})</span>`;
    }
}

// Start revision session
async function startRevision() {
    const fromSurahNum = parseInt(fromSurahSelect.value);
    const fromVerseNum = parseInt(fromVerseSelect.value) || 1;
    const toSurahNum = parseInt(toSurahSelect.value);
    const toVerseNum = parseInt(toVerseSelect.value) || 1;

    // Validate range
    if (fromSurahNum > toSurahNum || (fromSurahNum === toSurahNum && fromVerseNum > toVerseNum)) {
        alert('Invalid range! Please ensure "From" is before "To".');
        return;
    }

    // Build verse list
    state.allVerses = [];

    if (fromSurahNum === toSurahNum) {
        for (let v = fromVerseNum; v <= toVerseNum; v++) {
            state.allVerses.push({ surah: fromSurahNum, verse: v });
        }
    } else {
        // First Surah
        const fromSurah = QURAN_DATA.find(s => s.number === fromSurahNum);
        for (let v = fromVerseNum; v <= fromSurah.verses; v++) {
            state.allVerses.push({ surah: fromSurahNum, verse: v });
        }

        // Middle Surahs
        for (let s = fromSurahNum + 1; s < toSurahNum; s++) {
            const surah = QURAN_DATA.find(su => su.number === s);
            for (let v = 1; v <= surah.verses; v++) {
                state.allVerses.push({ surah: s, verse: v });
            }
        }

        // Last Surah
        for (let v = 1; v <= toVerseNum; v++) {
            state.allVerses.push({ surah: toSurahNum, verse: v });
        }
    }

    state.remainingVerses = [...state.allVerses];
    state.memorizedVerses = [];

    saveState();
    switchScreen('revision');
    await displayAllVerses();
}

// Display all verses in Quran-page layout
async function displayAllVerses() {
    // Get the first surah for header
    const firstSurah = QURAN_DATA.find(s => s.number === state.allVerses[0].surah);
    surahNameHeader.textContent = `سورة ${firstSurah.name} - ${firstSurah.nameEn}`;

    // Show/hide bismillah (not shown for Surah 9 or if starting mid-surah)
    if (state.allVerses[0].surah === 9 || state.allVerses[0].verse !== 1) {
        bismillah.style.display = 'none';
    } else {
        bismillah.style.display = 'block';
    }

    // Clear container
    versesContainer.innerHTML = '';

    // Update stats
    totalVerseCount.textContent = state.allVerses.length;
    revealedCount.textContent = 0;

    // Pick one random verse to reveal initially
    const randomIndex = Math.floor(Math.random() * state.allVerses.length);

    // Create verse elements
    for (let i = 0; i < state.allVerses.length; i++) {
        const verseData = state.allVerses[i];
        const verseDiv = document.createElement('div');
        verseDiv.className = 'verse-item hidden';
        verseDiv.dataset.surah = verseData.surah;
        verseDiv.dataset.verse = verseData.verse;
        verseDiv.dataset.index = i;

        // Create placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'verse-placeholder';
        placeholder.innerHTML = `
            <span class="verse-number-badge">${verseData.verse}</span>
            <span>اضغط لإظهار الآية - Click to reveal</span>
        `;
        verseDiv.appendChild(placeholder);

        versesContainer.appendChild(verseDiv);

        // Reveal the random verse initially
        if (i === randomIndex) {
            await revealVerse(verseDiv, verseData, true);
            setTimeout(() => {
                verseDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 500);
        }
    }

    // Add click handlers to all hidden verses
    attachVerseClickHandlers();
}

// Reveal a specific verse
async function revealVerse(verseDiv, verseData, isInitial = false) {
    try {
        // Determine edition and API URL
        const edition = editionSelect ? editionSelect.value : 'tajweed';
        const isWarsh = edition === 'warsh';

        let apiUrl;
        if (isWarsh) {
            // Use FawazAhmed0 API for Warsh
            apiUrl = `https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranwarsh/${verseData.surah}/${verseData.verse}.json`;
        } else {
            // Use Quran.com API for Hafs (Tajweed)
            apiUrl = `https://api.quran.com/api/v4/verses/by_key/${verseData.surah}:${verseData.verse}?fields=text_uthmani_tajweed`;
        }

        const response = await fetch(apiUrl);
        const data = await response.json();

        let textContent;
        if (isWarsh) {
            textContent = data.text;
        } else if (data.verse) {
            textContent = data.verse.text_uthmani_tajweed;
        } else {
            throw new Error('Invalid response format');
        }

        if (textContent) {
            // Create verse content
            const verseContent = document.createElement('div');
            verseContent.className = 'verse-text-content';
            verseContent.innerHTML = textContent;

            // Create evaluation buttons for this verse
            const verseEval = document.createElement('div');
            verseEval.className = 'verse-eval-buttons';
            const tEval = translations[state.language];
            verseEval.innerHTML = `
                <button class="btn-eval btn-correct" data-surah="${verseData.surah}" data-verse="${verseData.verse}">
                    <i class="fas fa-check">✓</i> ${tEval.known}
                </button>
                <button class="btn-eval btn-wrong" data-surah="${verseData.surah}" data-verse="${verseData.verse}">
                    <i class="fas fa-times">✗</i> ${tEval.forgot}
                </button>
            `;

            // Replace placeholder with actual verse
            verseDiv.innerHTML = '';
            verseDiv.appendChild(verseContent);
            verseDiv.appendChild(verseEval);
            verseDiv.classList.remove('hidden');
            verseDiv.classList.add('revealed');

            // Update count
            const currentRevealed = parseInt(revealedCount.textContent);
            revealedCount.textContent = currentRevealed + 1;

            // Setup Evaluation
            currentEvalVerse = { surah: verseData.surah, verse: verseData.verse };
            
            // Attach click handlers to verse-specific buttons
            const correctBtn = verseEval.querySelector('.btn-correct');
            const wrongBtn = verseEval.querySelector('.btn-wrong');
            correctBtn.addEventListener('click', () => {
                verseEval.style.display = 'none';
                finishEvaluation(true, verseData);
            });
            wrongBtn.addEventListener('click', () => {
                verseEval.style.display = 'none';
                finishEvaluation(false, verseData);
            });

            // Note: Completion check moved to finishEvaluation to allow grading last verse
        }
    } catch (error) {
        console.error('Error fetching verse:', error);
        verseDiv.innerHTML = `<span>Error loading verse ${verseData.verse}</span>`;
        verseDiv.classList.remove('hidden');
        verseDiv.classList.add('revealed');
    }
}

// Attach click handlers to hidden verses
function attachVerseClickHandlers() {
    const hiddenVerses = document.querySelectorAll('.verse-item.hidden');
    hiddenVerses.forEach(verseDiv => {
        verseDiv.onclick = async () => {
            if (verseDiv.classList.contains('hidden')) {
                const verseData = {
                    surah: parseInt(verseDiv.dataset.surah),
                    verse: parseInt(verseDiv.dataset.verse)
                };
                await revealVerse(verseDiv, verseData);
                verseDiv.onclick = null; // Remove click handler
            }
        };
    });
}

// Mark verse as memorized
function markAsMemorized() {
    if (!state.currentVerse) return;

    // Remove from remaining verses
    state.remainingVerses = state.remainingVerses.filter(
        v => !(v.surah === state.currentVerse.surah && v.verse === state.currentVerse.verse)
    );

    // Add to memorized
    state.memorizedVerses.push(state.currentVerse);

    saveState();

    // Animate button
    memorizedBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        memorizedBtn.style.transform = '';
        showNextVerse();
    }, 200);
}

// Mark verse as needs practice
function markAsNeedsPractice() {
    if (!state.currentVerse) return;

    // Animate button
    needsPracticeBtn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        needsPracticeBtn.style.transform = '';
        showNextVerse();
    }, 200);
}

// Update progress display (simplified for new design)
function updateProgress() {
    // Progress is now tracked by revealed count
}

// Show completion screen
function showCompletion() {
    finalMemorized.textContent = state.memorizedVerses.length;
    switchScreen('completion');
}

// Refresh current page with a new random verse
async function refreshRandomVerse() {
    // Reset revealed count
    revealedCount.textContent = 0;
    versesContainer.innerHTML = '';

    // Pick new random index
    const randomIndex = Math.floor(Math.random() * state.allVerses.length);

    // Re-render all verses (this is cleaner than manually resetting DOM classes)
    // We can reuse the loop from displayAllVerses basically, but let's just clear and rebuild.
    // Actually, calling displayAllVerses again is the simplest way!
    await displayAllVerses();
}

// Go back to setup
function showConfirm(message, onConfirm) {
    if (!confirmModal) return onConfirm();
    confirmMessage.textContent = message;
    confirmModal.classList.add('visible');

    const cleanUp = () => confirmModal.classList.remove('visible');

    confirmOkBtn.onclick = () => {
        cleanUp();
        onConfirm();
    };
    confirmCancelBtn.onclick = cleanUp;
    confirmModal.querySelector('.confirm-backdrop').onclick = cleanUp;
}

function goBack() {
    const hasProgress = state.sessionCorrect > 0 || state.sessionMistakes.length > 0;
    const t = translations[state.language];

    if (hasProgress) {
        showConfirm(t.confirmHome, () => {
            recordSession();
            switchScreen('setup');
        });
    } else {
        switchScreen('setup');
    }
}

// Restart
function restart() {
    switchScreen('setup');
}

// Switch between screens
function switchScreen(screen) {
    setupScreen.classList.remove('active');
    revisionScreen.classList.remove('active');
    completionScreen.classList.remove('active');
    historyScreen.classList.remove('active');
    mistakesScreen.classList.remove('active');

    if (screen === 'setup') {
        setupScreen.classList.add('active');
    } else if (screen === 'revision') {
        revisionScreen.classList.add('active');
    } else if (screen === 'completion') {
        completionScreen.classList.add('active');
    } else if (screen === 'history') {
        historyScreen.classList.add('active');
    } else if (screen === 'mistakes') {
        mistakesScreen.classList.add('active');
    }
}

// --- History & Review Logic ---

function saveData() {
    localStorage.setItem('revisionHistory', JSON.stringify(state.history));
    localStorage.setItem('revisionMistakes', JSON.stringify(state.mistakes));
}

function recordSession() {
    const fromSurahNum = parseInt(fromSurahSelect.value);
    const toSurahNum = parseInt(toSurahSelect.value);
    const fromVerseNum = parseInt(fromVerseSelect.value);
    const toVerseNum = parseInt(toVerseSelect.value);

    const fromSurah = QURAN_DATA.find(s => s.number === fromSurahNum);
    const toSurah = QURAN_DATA.find(s => s.number === toSurahNum);

    const total = state.allVerses.length;
    const correct = state.sessionCorrect;
    const mistakesCount = state.sessionMistakes.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    const rangeLabel = `${fromSurah ? fromSurah.name : 'سورة ' + fromSurahNum} ${fromVerseNum} → ${toSurah ? toSurah.name : 'سورة ' + toSurahNum} ${toVerseNum}`;
    const rangeLabelEn = `${fromSurah ? fromSurah.nameEn : 'Surah ' + fromSurahNum} ${fromVerseNum} → ${toSurah ? toSurah.nameEn : 'Surah ' + toSurahNum} ${toVerseNum}`;

    const session = {
        date: new Date().toISOString(),
        correct,
        total,
        mistakes: mistakesCount,
        accuracy,
        range: rangeLabel,
        rangeEn: rangeLabelEn,
        fromSurahNum,
        toSurahNum,
        fromVerse: fromVerseNum,
        toVerse: toVerseNum,
        fromSurahName: fromSurah ? fromSurah.name : undefined,
        toSurahName: toSurah ? toSurah.name : undefined,
        fromSurahNameEn: fromSurah ? fromSurah.nameEn : undefined,
        toSurahNameEn: toSurah ? toSurah.nameEn : undefined,
        type: state.isReviewMode ? 'Review' : 'Revision'
    };
    state.history.unshift(session);

    // Merge session mistakes
    state.sessionMistakes.forEach(m => {
        const existing = state.mistakes.find(em => em.surah === m.surah && em.verse === m.verse);
        if (existing) {
            existing.count++;
            existing.lastDate = new Date().toISOString();
        } else {
            state.mistakes.push({
                surah: m.surah,
                verse: m.verse,
                count: 1,
                lastDate: new Date().toISOString()
            });
        }
    });

    saveData();
}

function renderHistory() {
    const t = translations[state.language];
    historyList.innerHTML = '';
    if (state.history.length === 0) {
        historyList.innerHTML = `<div class="empty-state">${t.emptyHistory}</div>`;
        return;
    }
    // Summary metrics
    const totalSessions = state.history.length;
    const totalVerses = state.history.reduce((sum, s) => sum + (s.total || 0), 0);
    const totalMistakes = state.history.reduce((sum, s) => sum + (s.mistakes || 0), 0);
    const totalKnown = state.history.reduce((sum, s) => sum + (s.correct || 0), 0);
    const totalAnswered = totalKnown + totalMistakes;
    const knownPct = totalAnswered > 0 ? Math.round((totalKnown / totalAnswered) * 100) : 0;
    const forgotPct = totalAnswered > 0 ? 100 - knownPct : 0;
    const avgAccuracy = totalSessions > 0
        ? Math.round(state.history.reduce((sum, s) => sum + (s.accuracy || 0), 0) / totalSessions)
        : 0;

    const summary = document.createElement('div');
    summary.className = 'history-summary';
    summary.innerHTML = `
        <div class="history-metric">
            <div class="history-metric-label">${t.sessionsLabel}</div>
            <div class="history-metric-value">${totalSessions}</div>
        </div>
        <div class="history-metric">
            <div class="history-metric-label">${t.totalVersesLabel}</div>
            <div class="history-metric-value">${totalVerses}</div>
        </div>
        <div class="history-metric">
            <div class="history-metric-label">${t.avgAccuracy}</div>
            <div class="history-metric-value">${avgAccuracy}%</div>
        </div>
        <div class="history-metric">
            <div class="history-metric-label">${t.totalMistakesLabel}</div>
            <div class="history-metric-value">${totalMistakes}</div>
        </div>
    `;
    historyList.appendChild(summary);

    // Known vs Forgot chart
    const chart = document.createElement('div');
    chart.className = 'history-chart';
    chart.innerHTML = `
        <div class="history-chart-title">${t.knownVsForgot}</div>
        <div class="history-chart-bar">
            <div class="history-chart-known" style="width:${knownPct}%;"></div>
            <div class="history-chart-forgot" style="width:${forgotPct}%;"></div>
        </div>
        <div class="history-chart-legend">
            <span class="legend-known">${t.known}: ${totalKnown}</span>
            <span class="legend-forgot">${t.forgot}: ${totalMistakes}</span>
        </div>
    `;
    historyList.appendChild(chart);

    state.history.forEach(session => {
        const date = new Date(session.date).toLocaleDateString() + ' ' + new Date(session.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const score = typeof session.accuracy === 'number'
            ? session.accuracy
            : (session.total > 0 ? Math.round(((session.total - session.mistakes) / session.total) * 100) : 0);

        const rangeText = session.range || `${session.fromSurahName || 'Surah ' + session.fromSurahNum} ${session.fromVerse} → ${session.toSurahName || 'Surah ' + session.toSurahNum} ${session.toVerse}`;
        const rangeTextEn = session.rangeEn || `${session.fromSurahNameEn || ''} ${session.fromVerse} → ${session.toSurahNameEn || ''} ${session.toVerse}`;

        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `
            <div>
                <div class="history-range">${rangeText} <span style="font-size:0.8em; color:#888">(${session.type || 'Revision'})</span></div>
                <div class="history-range-en">${rangeTextEn}</div>
                <div class="history-date">${date}</div>
                <div class="history-stats-line">${t.correctLabel}: ${session.correct}/${session.total} · ${t.mistakesLabel}: ${session.mistakes}</div>
            </div>
            <div class="history-score" style="color: ${score >= 90 ? 'green' : score >= 70 ? 'orange' : 'red'}">${score}%</div>
        `;
        historyList.appendChild(item);
    });
}

function renderMistakes() {
    const t = translations[state.language];
    mistakesList.innerHTML = '';
    if (state.mistakes.length === 0) {
        mistakesList.innerHTML = `<div class="empty-state">${t.emptyMistakes}</div>`;
        startReviewBtn.style.display = 'none';
        return;
    }
    startReviewBtn.style.display = 'block';

    state.mistakes.sort((a, b) => new Date(b.lastDate) - new Date(a.lastDate)); // Sort by recent? Or count? User might prefer recent.

    state.mistakes.forEach(m => {
        const surah = QURAN_DATA.find(s => s.number === m.surah);
        const surahName = surah ? surah.name : 'S' + m.surah;
        const item = document.createElement('div');
        item.className = 'mistake-item';
        item.innerHTML = `
            <div>
                <div class="mistake-range">${surahName} : ${m.verse}</div>
                <div class="history-date">Last: ${new Date(m.lastDate).toLocaleDateString()}</div>
            </div>
            <div class="mistake-details">
                <div class="mistake-count">${m.count}x</div>
            </div>
        `;
        mistakesList.appendChild(item);
    });
}

function startMistakesReview() {
    if (state.mistakes.length === 0) return;

    // Setup state for review
    state.allVerses = state.mistakes.map(m => ({
        surah: m.surah,
        verse: m.verse
    }));
    // Shuffle
    state.allVerses.sort(() => Math.random() - 0.5);

    state.remainingVerses = [...state.allVerses];
    state.memorizedVerses = [];
    state.sessionMistakes = [];
    state.sessionCorrect = 0;
    state.currentVerse = null;
    state.isReviewMode = true; // Use this flag

    // Reset UI
    versesContainer.innerHTML = '';
    revealedCount.textContent = '0';
    totalVerseCount.textContent = state.allVerses.length;
    evaluationControls.classList.add('hidden');

    switchScreen('revision');
    displayAllVerses(); // Or start logic
}

// Eval Logic & Listeners
let currentEvalVerse = null;

evalCorrectBtn.addEventListener('click', () => {
    if (currentEvalVerse) {
        state.sessionCorrect++;
        finishEvaluation(true, currentEvalVerse);
    }
});

evalWrongBtn.addEventListener('click', () => {
    if (currentEvalVerse) {
        state.sessionMistakes.push(currentEvalVerse);
        finishEvaluation(false, currentEvalVerse);
    }
});

function finishEvaluation(isCorrect, verseData) {
    // If called from verse-specific buttons
    if (verseData) {
        if (isCorrect) {
            state.sessionCorrect++;
        } else {
            state.sessionMistakes.push(verseData);
        }
    }
    
    // Check if we are done
    const currentRevealed = parseInt(revealedCount.textContent);
    if (currentRevealed === state.allVerses.length) {
        setTimeout(() => {
            recordSession();
            showCompletion();
        }, 1000);
    }
}

// Nav Listeners
if (historyNavBtn) historyNavBtn.addEventListener('click', () => { renderHistory(); switchScreen('history'); });
if (reviewNavBtn) reviewNavBtn.addEventListener('click', () => { renderMistakes(); switchScreen('mistakes'); });
if (startReviewBtn) startReviewBtn.addEventListener('click', startMistakesReview);

document.querySelectorAll('.back-to-setup').forEach(btn => {
    btn.addEventListener('click', () => switchScreen('setup'));
});


// Legacy compatibility
function saveState() {
    // No-op to prevent crash
}

// Initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
