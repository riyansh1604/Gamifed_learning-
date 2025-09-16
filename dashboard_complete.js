document.addEventListener('DOMContentLoaded', () => {
    // Get all the required DOM elements
    const subjectButtons = document.querySelectorAll('.class-btn');
    const subjectHeader = document.querySelector('.subject-header .subject-info h2');
    const subjectProgress = document.querySelector('.subject-progress');
    const learningPath = document.querySelector('.learning-path');
    const languageSelect = document.querySelector('.language-select select');
    const challengesSection = document.querySelector('.daily-challenges');
    const achievementsSection = document.querySelector('.achievements');
    const challengesTitle = document.querySelector('.daily-challenges h3');
    const achievementsTitle = document.querySelector('.achievements h3');

    // Initialize the state
    let currentLanguage = localStorage.getItem('selectedLanguage') || languageSelect.value || 'en';
    localStorage.setItem('selectedLanguage', currentLanguage);
    let currentSubject = 'mathematics';

    // Subject-specific content
    const subjectContent = {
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
                },
                {
                    titles: {
                        en: 'Trigonometric Functions',
                        hi: 'त्रिकोणमितीय फलन',
                        od: 'ତ୍ରିକୋଣମିତି ଫଳନ',
                        mr: 'त्रिकोणमितीय फलन'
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
            progress: { current: 3, total: 10, percent: 50 },
            currentChapter: {
                en: 'Forces and Motion',
                hi: 'बल और गति',
                od: 'ବଳ ଏବଂ ଗତି',
                mr: 'बल आणि गती'
            },
            chapters: [
                {
                    titles: {
                        en: 'Force and its Types',
                        hi: 'बल और उसके प्रकार',
                        od: 'ବଳ ଏବଂ ଏହାର ପ୍ରକାର',
                        mr: 'बल आणि त्याचे प्रकार'
                    },
                    duration: '20 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Laws of Motion',
                        hi: 'गति के नियम',
                        od: 'ଗତିର ନିୟମ',
                        mr: 'गतीचे नियम'
                    },
                    duration: '25 mins',
                    xp: '150 XP',
                    progress: 60,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Gravitation',
                        hi: 'गुरुत्वाकर्षण',
                        od: 'ମାଧ୍ୟାକର୍ଷଣ',
                        mr: 'गुरुत्वाकर्षण'
                    },
                    duration: '30 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        },
        computer: {
            icon: 'bi-laptop',
            progress: { current: 2, total: 8, percent: 40 },
            currentChapter: {
                en: 'Programming Fundamentals',
                hi: 'प्रोग्रामिंग की मूल बातें',
                od: 'ପ୍ରୋଗ୍ରାମିଂ ମୂଳତତ୍ୱ',
                mr: 'प्रोग्रामिंग मूलतत्त्वे'
            },
            chapters: [
                {
                    titles: {
                        en: 'Introduction to Programming',
                        hi: 'प्रोग्रामिंग का परिचय',
                        od: 'ପ୍ରୋଗ୍ରାମିଂ ପରିଚୟ',
                        mr: 'प्रोग्रामिंगचा परिचय'
                    },
                    duration: '20 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Variables and Data Types',
                        hi: 'वेरिएबल और डेटा टाइप',
                        od: 'ଭେରିଏବଲ ଏବଂ ଡାଟା ଟାଇପ',
                        mr: 'व्हेरिएबल आणि डेटा टाइप'
                    },
                    duration: '25 mins',
                    xp: '150 XP',
                    progress: 40,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Control Structures',
                        hi: 'कंट्रोल स्ट्रक्चर',
                        od: 'କଣ୍ଟ୍ରୋଲ ଷ୍ଟ୍ରକଚର',
                        mr: 'कंट्रोल स्ट्रक्चर'
                    },
                    duration: '30 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        },
        english: {
            icon: 'bi-journal-text',
            progress: { current: 3, total: 9, percent: 45 },
            currentChapter: {
                en: 'Grammar Essentials',
                hi: 'व्याकरण की आवश्यक बातें',
                od: 'ବ୍ୟାକରଣ ମୂଳତତ୍ୱ',
                mr: 'व्याकरण मूलतत्त्वे'
            },
            chapters: [
                {
                    titles: {
                        en: 'Parts of Speech',
                        hi: 'वाक्य के भाग',
                        od: 'ବାକ୍ୟର ଅଂଶ',
                        mr: 'वाक्याचे भाग'
                    },
                    duration: '20 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Tenses',
                        hi: 'काल',
                        od: 'କାଳ',
                        mr: 'काळ'
                    },
                    duration: '25 mins',
                    xp: '150 XP',
                    progress: 50,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Active and Passive Voice',
                        hi: 'कर्तृ और कर्म वाच्य',
                        od: 'କର୍ତ୍ତୃ ଓ କର୍ମ ବାଚ୍ୟ',
                        mr: 'कर्तरी आणि कर्मणी प्रयोग'
                    },
                    duration: '30 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        },
        hindi: {
            icon: 'bi-chat-quote',
            progress: { current: 4, total: 10, percent: 65 },
            currentChapter: {
                en: 'Hindi Literature',
                hi: 'हिंदी साहित्य',
                od: 'ହିନ୍ଦୀ ସାହିତ୍ୟ',
                mr: 'हिंदी साहित्य'
            },
            chapters: [
                {
                    titles: {
                        en: 'Hindi Poetry',
                        hi: 'हिंदी कविता',
                        od: 'ହିନ୍ଦୀ କବିତା',
                        mr: 'हिंदी कविता'
                    },
                    duration: '20 mins',
                    xp: '100 XP',
                    progress: 100,
                    status: 'completed'
                },
                {
                    titles: {
                        en: 'Hindi Stories',
                        hi: 'हिंदी कहानियाँ',
                        od: 'ହିନ୍ଦୀ କାହାଣୀ',
                        mr: 'हिंदी कथा'
                    },
                    duration: '25 mins',
                    xp: '150 XP',
                    progress: 70,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Hindi Grammar',
                        hi: 'हिंदी व्याकरण',
                        od: 'ହିନ୍ଦୀ ବ୍ୟାକରଣ',
                        mr: 'हिंदी व्याकरण'
                    },
                    duration: '30 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        },
        odia: {
            icon: 'bi-chat-text',
            progress: { current: 3, total: 8, percent: 55 },
            currentChapter: {
                en: 'Odia Literature',
                hi: 'ओड़िया साहित्य',
                od: 'ଓଡ଼ିଆ ସାହିତ୍ୟ',
                mr: 'ओडिया साहित्य'
            },
            chapters: [
                {
                    titles: {
                        en: 'Odia Alphabet',
                        hi: 'ओड़िया वर्णमाला',
                        od: 'ଓଡ଼ିଆ ବର୍ଣ୍ଣମାଳା',
                        mr: 'ओडिया वर्णमाला'
                    },
                    duration: '20 mins',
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
                    duration: '25 mins',
                    xp: '150 XP',
                    progress: 55,
                    status: 'in-progress'
                },
                {
                    titles: {
                        en: 'Writing Skills',
                        hi: 'लेखन कौशल',
                        od: 'ଲେଖନ କୌଶଳ',
                        mr: 'लेखन कौशल्य'
                    },
                    duration: '30 mins',
                    xp: '200 XP',
                    progress: 0,
                    status: 'locked'
                }
            ]
        }
    };

    function updateLanguage(lang) {
        console.log('Updating language to:', lang);
        if (!window.translations || !window.translations[lang]) {
            console.error('Translations not found for:', lang);
            return;
        }

        currentLanguage = lang;
        localStorage.setItem('selectedLanguage', lang);
        languageSelect.value = lang;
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
            document.querySelector('.class-badge').textContent = `${texts.class} 10`;
            document.querySelector('.coins-info span').textContent = `750 ${texts.totalCoins}`;
            document.querySelector('.badges-info span').textContent = `5 ${texts.badges}`;
            document.querySelector('.settings-btn span').textContent = texts.settings;

            // Update navigation buttons
            const navButtons = document.querySelectorAll('.nav-btn');
            navButtons[0].innerHTML = `<i class="bi bi-arrow-left"></i>${texts.navigation.previous}`;
            navButtons[1].innerHTML = `${texts.navigation.next}<i class="bi bi-arrow-right"></i>`;

            // Update challenges section
            challengesTitle.textContent = texts.challenges.title;
            const challengeCards = challengesSection.querySelectorAll('.challenge-card');
            if (challengeCards[0]) {
                challengeCards[0].querySelector('.challenge-content h4').textContent = texts.challenges.speedChampion.title;
                challengeCards[0].querySelector('.challenge-content p').textContent = texts.challenges.speedChampion.description;
            }
            if (challengeCards[1]) {
                challengeCards[1].querySelector('.challenge-content h4').textContent = texts.challenges.perfectScore.title;
                challengeCards[1].querySelector('.challenge-content p').textContent = texts.challenges.perfectScore.description;
            }

            // Update achievements section
            achievementsTitle.textContent = texts.achievements.title;
            const achievementCards = achievementsSection.querySelectorAll('.achievement-card');
            if (achievementCards[0]) {
                achievementCards[0].querySelector('.achievement-content h4').textContent = texts.achievements.firstSteps.title;
                achievementCards[0].querySelector('.achievement-content p').textContent = texts.achievements.firstSteps.description;
            }
            if (achievementCards[1]) {
                achievementCards[1].querySelector('.achievement-content h4').textContent = texts.achievements.quickLearner.title;
                achievementCards[1].querySelector('.achievement-content p').textContent = texts.achievements.quickLearner.description;
            }

            // Update current subject content
            updateContent(currentSubject);
            console.log('Language update complete');
        } catch (error) {
            console.error('Error updating language:', error);
        }
    }

    function updateContent(subject) {
        console.log('Updating content for subject:', subject);
        if (!window.translations || !window.translations[currentLanguage]) {
            console.error('Translations not found');
            return;
        }

        const texts = window.translations[currentLanguage];
        const content = subjectContent[subject];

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
                                `<button class="continue-btn" onclick="window.location.href='${
                                    subject === 'science' && chapter.titles.en === 'Laws of Motion' ? 
                                    'laws_of_motion.html' : '#'
                                }'">
                                    ${texts.actions[chapter.status === 'completed' ? 'review' : 'continue']}
                                </button>`
                            }
                        </div>
                    `).join('')}
                </div>
            `;
            console.log('Content update complete');
        } catch (error) {
            console.error('Error updating content:', error);
        }
    }

    // Add click event listeners to subject buttons
    subjectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const subject = button.getAttribute('data-subject');
            console.log('Subject button clicked:', subject);
            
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
        console.log('Language changed to:', newLanguage);
        
        if (newLanguage === currentLanguage) return;
        
        // Store the selected language
        localStorage.setItem('selectedLanguage', newLanguage);
        updateLanguage(newLanguage);
    });

    // Set initial active subject and state
    const initialSubject = document.querySelector('[data-subject="mathematics"]');
    if (initialSubject) {
        initialSubject.classList.add('active');
        currentSubject = 'mathematics';
    }

    // Initialize with current language
    console.log('Initializing with language:', currentLanguage);
    updateLanguage(currentLanguage);
});
