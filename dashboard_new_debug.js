document.addEventListener('DOMContentLoaded', () => {
    // Get all the required DOM elements
    const subjectButtons = document.querySelectorAll('.class-btn');
    const subjectHeader = document.querySelector('.subject-header .subject-info h2');
    const subjectProgress = document.querySelector('.subject-progress');
    const learningPath = document.querySelector('.learning-path');
    const languageSelect = document.querySelector('.language-select select');
    const challengesSection = document.querySelector('.daily-challenges');
    const achievementsSection = document.querySelector('.achievements');

    // Initialize the state
    let currentLanguage = languageSelect.value || 'en';
    let currentSubject = 'mathematics';
