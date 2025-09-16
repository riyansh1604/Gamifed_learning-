document.addEventListener('DOMContentLoaded', () => {
    // Get all the required DOM elements
    const subjectButtons = document.querySelectorAll('.class-btn');
    const subjectHeader = document.querySelector('.subject-header .subject-info h2');
    const subjectProgress = document.querySelector('.subject-progress');
    const learningPath = document.querySelector('.learning-path');
    const languageSelect = document.querySelector('.language-select select');

    // Initialize the state
    let currentLanguage = languageSelect.value || 'en';
    let currentSubject = 'mathematics';

    function updateLanguage(lang) {
        if (!window.translations || !window.translations[lang]) {
            console.error('Translations not found for:', lang);
            return;
        }

        currentLanguage = lang;
        document.documentElement.lang = lang;
        const texts = window.translations[lang];

        try {
            // Update subject buttons
            subjectButtons.forEach(button => {
                const subject = button.getAttribute('data-subject');
                const span = button.querySelector('span');
                if (texts.subjects && texts.subjects[subject] && span) {
                    span.textContent = texts.subjects[subject];
                }
            });

            // Update UI elements
            document.querySelector('.class-badge').textContent = `${texts.class} 6`;
            document.querySelector('.coins-info span').textContent = `750 ${texts.totalCoins}`;
            document.querySelector('.badges-info span').textContent = `5 ${texts.badges}`;
            document.querySelector('.settings-btn span').textContent = texts.settings;

            // Update current subject content
            updateContent(currentSubject);
        } catch (error) {
            console.error('Error updating language:', error);
        }
    }

    function updateContent(subject) {
        if (!window.translations || !window.translations[currentLanguage]) {
            console.error('Translations not found');
            return;
        }

        const texts = window.translations[currentLanguage];
        const content = getSubjectContent(subject);

        if (!content) {
            console.error('No content found for subject:', subject);
            return;
        }

        try {
            // Update header
            subjectHeader.innerHTML = `
                <i class="bi ${content.icon}"></i>
                ${texts.subjects[subject]}
            `;

            // Update progress text
            const progressText = `${texts.progress.chapter} ${content.progress.current} ${texts.progress.of} ${content.progress.total} • ${content.progress.percent}% ${texts.progress.complete}`;
            subjectProgress.textContent = progressText;

            // Update learning path
            learningPath.innerHTML = `
                <h3>${texts.currentChapter}: ${content.currentChapter[currentLanguage]}</h3>
                <div class="chapter-grid">
                    ${content.chapters.map((chapter, index) => `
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
                                    <span>${texts.actions.locked}</span>
                                </div>` :
                                `<button class="continue-btn">
                                    ${texts.actions[chapter.status === 'completed' ? 'review' : 'continue']}
                                </button>`
                            }
                        </div>
                    `).join('')}
                </div>
            `;
        } catch (error) {
            console.error('Error updating content:', error);
        }
    }

    function getSubjectContent(subject) {
        const content = {
            mathematics: {
                icon: 'bi-calculator',
                progress: { current: 4, total: 12, percent: 75 },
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
                    }
                ]
            },
            science: {
                icon: 'bi-radioactive',
                progress: { current: 2, total: 10, percent: 45 },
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
                    }
                ]
            },
            computer: {
                icon: 'bi-laptop',
                progress: { current: 3, total: 8, percent: 60 },
                currentChapter: {
                    en: 'Programming Basics',
                    hi: 'प्रोग्रामिंग की मूल बातें',
                    od: 'ପ୍ରୋଗ୍ରାମିଙ୍ଗ ମୂଳତତ୍ତ୍ୱ',
                    mr: 'प्रोग्रामिंग मूलतत्त्वे'
                },
                chapters: [
                    {
                        titles: {
                            en: 'Introduction to Programming',
                            hi: 'प्रोग्रामिंग का परिचय',
                            od: 'ପ୍ରୋଗ୍ରାମିଙ୍ଗ ପରିଚୟ',
                            mr: 'प्रोग्रामिंगचा परिचय'
                        },
                        duration: '25 mins',
                        xp: '120 XP',
                        progress: 100,
                        status: 'completed'
                    }
                ]
            }
        };

        return content[subject];
    }

    // Add click event listeners to subject buttons
    subjectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const subject = button.getAttribute('data-subject');
            if (subject === currentSubject) return;
            
            // Remove active class from all buttons
            subjectButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Update current subject and content
            currentSubject = subject;
            updateContent(subject);
        });
    });

    // Add change event listener to language select
    languageSelect.addEventListener('change', (e) => {
        const newLanguage = e.target.value;
        if (newLanguage === currentLanguage) return;
        updateLanguage(newLanguage);
    });

    // Set initial active subject
    const initialSubject = document.querySelector('[data-subject="mathematics"]');
    if (initialSubject) {
        initialSubject.classList.add('active');
        currentSubject = 'mathematics';
    }

    // Initialize with current language
    updateLanguage(currentLanguage);
});
