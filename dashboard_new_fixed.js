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

            // Update navigation buttons
            const navButtons = document.querySelectorAll('.nav-btn');
            navButtons[0].innerHTML = `<i class="bi bi-arrow-left"></i>${texts.navigation.previous}`;
            navButtons[1].innerHTML = `${texts.navigation.next}<i class="bi bi-arrow-right"></i>`;

            // Update challenges section
            challengesTitle.textContent = texts.challenges.title;
            const challengeCards = challengesSection.querySelectorAll('.challenge-card');
            challengeCards[0].querySelector('h4').textContent = texts.challenges.speedChampion.title;
            challengeCards[0].querySelector('p').textContent = texts.challenges.speedChampion.description;
            challengeCards[1].querySelector('h4').textContent = texts.challenges.perfectScore.title;
            challengeCards[1].querySelector('p').textContent = texts.challenges.perfectScore.description;

            // Update achievements section
            achievementsTitle.textContent = texts.achievements.title;
            const achievementCards = achievementsSection.querySelectorAll('.achievement-card');
            achievementCards[0].querySelector('h4').textContent = texts.achievements.firstSteps.title;
            achievementCards[0].querySelector('p').textContent = texts.achievements.firstSteps.description;
            achievementCards[1].querySelector('h4').textContent = texts.achievements.quickLearner.title;
            achievementCards[1].querySelector('p').textContent = texts.achievements.quickLearner.description;

            // Update current subject content
            updateContent(currentSubject);
        } catch (error) {
            console.error('Error updating language:', error);
            console.error(error.stack); // Log the error stack for debugging
        }
    }

    function updateContent(subject) {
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
            console.error(error.stack); // Log the error stack for debugging
        }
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
        console.log('Language changed to:', newLanguage); // Debug log
        if (newLanguage === currentLanguage) return;
        updateLanguage(newLanguage);
    });

    // Set initial active subject and state
    const initialSubject = document.querySelector('[data-subject="mathematics"]');
    if (initialSubject) {
        initialSubject.classList.add('active');
        currentSubject = 'mathematics';
    }

    // Initialize with current language
    console.log('Initializing with language:', currentLanguage); // Debug log
    updateLanguage(currentLanguage);
});
