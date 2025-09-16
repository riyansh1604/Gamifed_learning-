// Event handler functions
let currentLanguage = 'en';
let currentSubject = 'mathematics';
let translations = {};
let subjectContent = {};

function updateLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang;
    
    // Update subject buttons
    const subjectButtons = document.querySelectorAll('.class-btn');
    subjectButtons.forEach(button => {
        const subject = button.getAttribute('data-subject');
        if (translations[lang] && translations[lang].subjects && translations[lang].subjects[subject]) {
            button.querySelector('span').textContent = translations[lang].subjects[subject];
        }
    });

    // Update stats
    if (translations[lang]) {
        document.querySelector('.class-badge').textContent = 
            `${translations[lang].class} 6`;
        document.querySelector('.coins-info span').textContent = 
            `750 ${translations[lang].totalCoins}`;
        document.querySelector('.badges-info span').textContent = 
            `5 ${translations[lang].badges}`;
        
        // Update settings text
        document.querySelector('.settings-btn span').textContent = 
            translations[lang].settings;

        // Update navigation buttons
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons[0].innerHTML = `
            <i class="bi bi-arrow-left"></i>
            ${translations[lang].navigation.previous}
        `;
        navButtons[1].innerHTML = `
            ${translations[lang].navigation.next}
            <i class="bi bi-arrow-right"></i>
        `;

        // Update sections titles
        document.querySelector('.daily-challenges h3').textContent = 
            translations[lang].challenges.title;
        document.querySelector('.achievements h3').textContent = 
            translations[lang].achievements.title;

        // Update challenges
        const challengeCards = document.querySelectorAll('.challenge-card');
        challengeCards[0].querySelector('h4').textContent = 
            translations[lang].challenges.speedChampion.title;
        challengeCards[0].querySelector('p').textContent = 
            translations[lang].challenges.speedChampion.description;
        challengeCards[1].querySelector('h4').textContent = 
            translations[lang].challenges.perfectScore.title;
        challengeCards[1].querySelector('p').textContent = 
            translations[lang].challenges.perfectScore.description;

        // Update achievements
        const achievementCards = document.querySelectorAll('.achievement-card');
        achievementCards[0].querySelector('h4').textContent = 
            translations[lang].achievements.firstSteps.title;
        achievementCards[0].querySelector('p').textContent = 
            translations[lang].achievements.firstSteps.description;
        achievementCards[1].querySelector('h4').textContent = 
            translations[lang].achievements.quickLearner.title;
        achievementCards[1].querySelector('p').textContent = 
            translations[lang].achievements.quickLearner.description;

        // Update current subject content
        updateContent(currentSubject);
    }
}

function updateContent(subject) {
    const content = subjectContent[subject];
    if (!content || !translations[currentLanguage]) return;

    const subjectHeader = document.querySelector('.subject-header .subject-info h2');
    const subjectProgress = document.querySelector('.subject-progress');
    const learningPath = document.querySelector('.learning-path');

    // Update header
    subjectHeader.innerHTML = `
        <i class="bi ${content.icon}"></i>
        ${translations[currentLanguage].subjects[subject]}
    `;

    // Update progress
    const progressText = `${translations[currentLanguage].progress.chapter} ${content.progressNum} ${translations[currentLanguage].progress.of} ${content.totalChapters} • ${content.progressPercent}% ${translations[currentLanguage].progress.complete}`;
    subjectProgress.textContent = progressText;

    // Update learning path
    const chaptersHTML = content.chapters.map((chapter, index) => `
        <div class="chapter-card ${chapter.status === 'locked' ? 'locked' : ''}">
            <i class="bi bi-${index + 1}-circle chapter-icon"></i>
            <h4>${chapter.titles[currentLanguage]}</h4>
            <div class="chapter-stats">
                <span>${chapter.duration}</span>
                <span>•</span>
                <span>${chapter.xp}</span>
            </div>
            <div class="chapter-progress">
                <div class="progress" style="width: ${chapter.progress}%"></div>
            </div>
            ${chapter.status === 'locked' ? 
                `<div class="lock-info">
                    <i class="bi bi-lock-fill"></i>
                    <span>${translations[currentLanguage].actions.locked}</span>
                </div>` :
                `<button class="continue-btn">
                    ${translations[currentLanguage].actions[chapter.status === 'completed' ? 'review' : 'continue']}
                </button>`
            }
        </div>
    `).join('');

    learningPath.innerHTML = `
        <h3>${translations[currentLanguage].currentChapter}: ${content.currentChapter[currentLanguage]}</h3>
        <div class="chapter-grid">
            ${chaptersHTML}
        </div>
    `;
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    const subjectButtons = document.querySelectorAll('.class-btn');
    const languageSelect = document.querySelector('.language-select select');
    
    // Initialize current language from select
    currentLanguage = languageSelect ? languageSelect.value : 'en';

    // Add click event listeners to subject buttons
    subjectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const subject = this.getAttribute('data-subject');
            if (subject === currentSubject) return;
            
            // Remove active class from all buttons
            subjectButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update current subject and content
            currentSubject = subject;
            updateContent(subject);
        });
    });

    // Add change event listener to language select
    if (languageSelect) {
        languageSelect.addEventListener('change', function() {
            const newLanguage = this.value;
            if (newLanguage === currentLanguage) return;
            updateLanguage(newLanguage);
        });
    }

    // Set initial active subject
    const initialSubject = document.querySelector('[data-subject="mathematics"]');
    if (initialSubject) {
        initialSubject.classList.add('active');
        currentSubject = 'mathematics';
    }
    
    // Initialize translations and content
    if (window.translations) {
        translations = window.translations;
    }
    
    // Set up subject content
    subjectContent = {
        mathematics: {
            icon: 'bi-calculator',
            progressNum: 4,
            totalChapters: 12,
            progressPercent: 75,
            currentChapter: {
                en: 'Trigonometry',
                hi: 'त्रिकोणमिति',
                od: 'ତ୍ରିକୋଣମିତି',
                mr: 'त्रिकोणमिती'
            },
            chapters: [
                {
                    titles: {
                        en: 'Introduction to Trigonometry',
                        hi: 'त्रिकोणमिति का परिचय',
                        od: 'ତ୍ରିକୋଣମିତି ପରିଚୟ',
                        mr: 'त्रिकोणमितीचा परिचय'
                    },
                    duration: '15 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Trigonometric Ratios',
                        hi: 'त्रिकोणमितीय अनुपात',
                        od: 'ତ୍ରିକୋଣମିତି ଅନୁପାତ',
                        mr: 'त्रिकोणमितीय गुणोत्तर'
                    },
                    duration: '20 mins',
                    xp: '150 XP',
                    progress: 75,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Trigonometric Functions',
                        hi: 'त्रिकोणमितीय फलन',
                        od: 'ତ୍ରିକୋଣମିତି ଫଳନ',
                        mr: 'त्रिकोणमितीय फंक्शन्स'
                    },
                    duration: '25 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        },
        science: {
            icon: 'bi-radioactive',
            progressNum: 2,
            totalChapters: 10,
            progressPercent: 45,
            currentChapter: {
                en: 'Energy and Motion',
                hi: 'ऊर्जा और गति',
                od: 'ଶକ୍ତି ଏବଂ ଗତି',
                mr: 'ऊर्जा आणि गती'
            },
            chapters: [
                {
                    titles: {
                        en: 'Types of Energy',
                        hi: 'ऊर्जा के प्रकार',
                        od: 'ଶକ୍ତିର ପ୍ରକାର',
                        mr: 'ऊर्जेचे प्रकार'
                    },
                    duration: '20 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Motion and Forces',
                        hi: 'गति और बल',
                        od: 'ଗତି ଏବଂ ବଳ',
                        mr: 'गती आणि बल'
                    },
                    duration: '25 mins',
                    xp: '150 XP',
                    progress: 30,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Conservation of Energy',
                        hi: 'ऊर्जा संरक्षण',
                        od: 'ଶକ୍ତି ସଂରକ୍ଷଣ',
                        mr: 'ऊर्जा संवर्धन'
                    },
                    duration: '30 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        },
        // Add remaining subjects with similar structure...
        computer: {
            icon: 'bi-laptop',
            progressNum: 3,
            totalChapters: 8,
            progressPercent: 60,
            currentChapter: {
                en: 'Programming Basics',
                hi: 'प्रोग्रामिंग की मूल बातें',
                od: 'ପ୍ରୋଗ୍ରାମିଙ୍ଗ ମୂଳତତ୍ତ୍ୱ',
                mr: 'प्रोग्रामिंग मूलतत्त्वे'
            },
            chapters: [/* ... */]
        },
        english: {
            icon: 'bi-journal-text',
            progressNum: 5,
            totalChapters: 15,
            progressPercent: 35,
            currentChapter: {
                en: 'Grammar and Composition',
                hi: 'व्याकरण और रचना',
                od: 'ବ୍ୟାକରଣ ଏବଂ ରଚନା',
                mr: 'व्याकरण आणि रचना'
            },
            chapters: [/* ... */]
        },
        hindi: {
            icon: 'bi-chat-quote',
            progressNum: 3,
            totalChapters: 10,
            progressPercent: 55,
            currentChapter: {
                en: 'Grammar',
                hi: 'व्याकरण',
                od: 'ବ୍ୟାକରଣ',
                mr: 'व्याकरण'
            },
            chapters: [/* ... */]
        },
        odia: {
            icon: 'bi-chat-text',
            progressNum: 2,
            totalChapters: 8,
            progressPercent: 40,
            currentChapter: {
                en: 'Grammar',
                hi: 'व्याकरण',
                od: 'ବ୍ୟାକରଣ',
                mr: 'व्याकरण'
            },
            chapters: [/* ... */]
        }
    };
    
    // Initialize the UI
    updateLanguage(currentLanguage);
    updateContent(currentSubject);
});
