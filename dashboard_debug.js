document.addEventListener('DOMContentLoaded', () => {
    // Get all the required DOM elements
    const subjectButtons = document.querySelectorAll('.class-btn');
    const subjectHeader = document.querySelector('.subject-header .subject-info h2');
    const subjectProgress = document.querySelector('.subject-progress');
    const learningPath = document.querySelector('.learning-path');
    const languageSelect = document.querySelector('.language-select select');
    const challengesSection = document.querySelector('.daily-challenges');
    const achievementsSection = document.querySelector('.achievements');

    // Debug function to help track state changes
    function debugLog(message, data) {
        console.log(`[Debug] ${message}:`, data);
    }

    // Initialize the state
    let currentLanguage = languageSelect.value || 'en';
    let currentSubject = 'mathematics';

    // Subject-specific content with unique content for each subject
    const subjectContent = {
        computer: {
            icon: 'bi-laptop',
            progress: { current: 3, total: 8, percent: 60 },
            currentChapter: {
                en: 'Introduction to Programming',
                hi: 'प्रोग्रामिंग का परिचय',
                od: 'ପ୍ରୋଗ୍ରାମିଙ୍ଗ ପରିଚୟ',
                mr: 'प्रोग्रामिंगचा परिचय'
            },
            chapters: [
                {
                    titles: {
                        en: 'Basic Computer Skills',
                        hi: 'बेसिक कंप्यूटर स्किल्स',
                        od: 'ମୌଳିକ କମ୍ପ୍ୟୁଟର କୌଶଳ',
                        mr: 'मूलभूत संगणक कौशल्ये'
                    },
                    duration: '20 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Introduction to Coding',
                        hi: 'कोडिंग का परिचय',
                        od: 'କୋଡିଙ୍ଗ ପରିଚୟ',
                        mr: 'कोडिंगचा परिचय'
                    },
                    duration: '30 mins',
                    xp: '150 XP',
                    progress: 50,
                    status: 'in-progress'
                }
            ]
        },
        english: {
            icon: 'bi-journal-text',
            progress: { current: 2, total: 8, percent: 35 },
            currentChapter: {
                en: 'Basic Grammar',
                hi: 'बेसिक ग्रामर',
                od: 'ମୌଳିକ ବ୍ୟାକରଣ',
                mr: 'मूलभूत व्याकरण'
            },
            chapters: [
                {
                    titles: {
                        en: 'Parts of Speech',
                        hi: 'वाक्य के भाग',
                        od: 'ବାକ୍ୟର ଅଂଶ',
                        mr: 'वाक्याचे भाग'
                    },
                    duration: '25 mins',
                    xp: '120 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Sentence Structure',
                        hi: 'वाक्य संरचना',
                        od: 'ବାକ୍ୟ ଗଠନ',
                        mr: 'वाक्य रचना'
                    },
                    duration: '30 mins',
                    xp: '150 XP',
                    progress: 40,
                    status: 'in-progress'
                }
            ]
        },
        hindi: {
            icon: 'bi-chat-quote',
            progress: { current: 3, total: 10, percent: 55 },
            currentChapter: {
                en: 'Basic Hindi Grammar',
                hi: 'हिंदी व्याकरण का परिचय',
                od: 'ହିନ୍ଦୀ ବ୍ୟାକରଣ ପରିଚୟ',
                mr: 'हिंदी व्याकरण परिचय'
            },
            chapters: [
                {
                    titles: {
                        en: 'Hindi Alphabet',
                        hi: 'हिंदी वर्णमाला',
                        od: 'ହିନ୍ଦୀ ବର୍ଣ୍ଣମାଳା',
                        mr: 'हिंदी वर्णमाला'
                    },
                    duration: '25 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Basic Vocabulary',
                        hi: 'बुनियादी शब्दावली',
                        od: 'ମୌଳିକ ଶବ୍ଦକୋଷ',
                        mr: 'मूलभूत शब्दसंग्रह'
                    },
                    duration: '30 mins',
                    xp: '150 XP',
                    progress: 60,
                    status: 'in-progress'
                }
            ]
        },
        odia: {
            icon: 'bi-chat-text',
            progress: { current: 2, total: 8, percent: 40 },
            currentChapter: {
                en: 'Basic Odia',
                hi: 'बेसिक ओड़िया',
                od: 'ମୌଳିକ ଓଡ଼ିଆ',
                mr: 'मूलभूत ओडिया'
            },
            chapters: [
                {
                    titles: {
                        en: 'Odia Script',
                        hi: 'ओड़िया लिपि',
                        od: 'ଓଡ଼ିଆ ଲିପି',
                        mr: 'ओडिया लिपी'
                    },
                    duration: '25 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Basic Reading',
                        hi: 'बुनियादी पठन',
                        od: 'ମୌଳିକ ପଠନ',
                        mr: 'मूलभूत वाचन'
                    },
                    duration: '30 mins',
                    xp: '150 XP',
                    progress: 45,
                    status: 'in-progress'
                }
            ]
        }
    };

    function updateLanguage(lang) {
        debugLog('Updating language to', lang);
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

            // Update header text
            document.querySelector('.class-badge').textContent = `${texts.class} 6`;
            document.querySelector('.coins-info span').textContent = `750 ${texts.totalCoins}`;
            document.querySelector('.badges-info span').textContent = `5 ${texts.badges}`;
            document.querySelector('.settings-btn span').textContent = texts.settings;

            // Update navigation buttons
            const navButtons = document.querySelectorAll('.nav-btn');
            navButtons[0].innerHTML = `<i class="bi bi-arrow-left"></i>${texts.navigation.previous}`;
            navButtons[1].innerHTML = `${texts.navigation.next}<i class="bi bi-arrow-right"></i>`;

            // Update current subject content
            updateContent(currentSubject);
            
            debugLog('Language update complete', { lang, currentSubject });
        } catch (error) {
            console.error('Error updating language:', error);
        }
    }

    function updateContent(subject) {
        debugLog('Updating content for subject', subject);
        if (!window.translations || !window.translations[currentLanguage]) {
            console.error('Translations not found');
            return;
        }

        const texts = window.translations[currentLanguage];
        const content = subjectContent[subject] || subjectContent.computer;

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
            
            debugLog('Content update complete', { subject, language: currentLanguage });
        } catch (error) {
            console.error('Error updating content:', error);
        }
    }

    // Add click event listeners to subject buttons
    subjectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const subject = button.getAttribute('data-subject');
            debugLog('Subject button clicked', subject);
            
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
        debugLog('Language changed', newLanguage);
        
        if (newLanguage === currentLanguage) return;
        updateLanguage(newLanguage);
    });

    // Set initial active subject
    const initialSubject = document.querySelector('[data-subject="mathematics"]');
    if (initialSubject) {
        initialSubject.classList.add('active');
        currentSubject = 'mathematics';
    }

    // Initialize with current language and debug info
    debugLog('Initializing dashboard', { language: currentLanguage, subject: currentSubject });
    updateLanguage(currentLanguage);
});
