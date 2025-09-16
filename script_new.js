// Teacher data structure
const teacherData = {
    classes: {
        6: {
            subjects: ['Mathematics', 'Science', 'English'],
            remainingClasses: [
                { subject: 'Mathematics', time: '11:30 AM', completed: false },
                { subject: 'Science', time: '2:00 PM', completed: false }
            ],
            progress: 65
        },
        7: {
            subjects: ['Mathematics', 'Science', 'Computer Science'],
            remainingClasses: [
                { subject: 'Computer Science', time: '1:00 PM', completed: false }
            ],
            progress: 78
        },
        8: {
            subjects: ['Mathematics', 'Science'],
            remainingClasses: [
                { subject: 'Science', time: '3:30 PM', completed: false }
            ],
            progress: 82
        }
    },
    subjects: {
        'Mathematics': { pendingTasks: 5 },
        'Science': { pendingTasks: 3 },
        'English': { pendingTasks: 2 },
        'Computer Science': { pendingTasks: 4 }
    }
};

// Function to update teacher stats
function updateTeacherStats() {
    const remainingClassesDiv = document.querySelector('.remaining-classes');
    const classProgressGrid = document.querySelector('.class-progress-grid');
    const subjectOverviewList = document.querySelector('.subject-overview-list');

    // Update remaining classes
    remainingClassesDiv.innerHTML = '';
    Object.entries(teacherData.classes).forEach(([classNum, classData]) => {
        classData.remainingClasses.forEach(classItem => {
            remainingClassesDiv.innerHTML += `
                <div class="class-item">
                    <div class="class-info">
                        <span class="class-name">Class ${classNum}</span>
                        <span class="class-time">${classItem.time}</span>
                    </div>
                    <span class="class-subject">${classItem.subject}</span>
                </div>
            `;
        });
    });

    // Update class progress
    classProgressGrid.innerHTML = '';
    Object.entries(teacherData.classes).forEach(([classNum, classData]) => {
        classProgressGrid.innerHTML += `
            <div class="progress-item">
                <div class="progress-info">
                    <span class="class-name">Class ${classNum}</span>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${classData.progress}%"></div>
                    </div>
                </div>
                <span>${classData.progress}%</span>
            </div>
        `;
    });

    // Update subject overview
    subjectOverviewList.innerHTML = '';
    Object.entries(teacherData.subjects).forEach(([subject, data]) => {
        subjectOverviewList.innerHTML += `
            <div class="subject-item">
                <span class="subject-name">${subject}</span>
                <span class="pending-tasks">${data.pendingTasks} pending</span>
            </div>
        `;
    });
}

// Function to change the language
function changeLanguage(language) {
    // Store the selected language in localStorage
    localStorage.setItem('selectedLanguage', language);
    
    // Get the translations for the selected language
    const translations = window.translations[language];
    if (!translations) {
        console.error(`Translations not found for language: ${language}`);
        return;
    }

    // Update all translatable elements on the page
    updatePageTranslations(translations);
}

// Class selection functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize elements
    const teacherStatsSection = document.querySelector('.teacher-stats-section');
    const subjectsSection = document.querySelector('.subjects-section');
    const studentsSection = document.querySelector('.students-section');
    const progressSection = document.querySelector('.progress-section');
    const welcomeHeading = document.querySelector('.welcome-content h1');
    let currentClass = null;
    
    // Set initial view
    welcomeHeading.textContent = 'Welcome Back, Ayush!';
    teacherStatsSection.style.display = 'block';
    subjectsSection.style.display = 'none';
    progressSection.style.display = 'none';
    updateTeacherStats();

    // Initialize modal close button
    const modal = document.getElementById('studentStatsModal');
    const closeModalBtn = document.querySelector('.close-modal');
    
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    const classCards = document.querySelectorAll('.class-card');

    // Certificate data structure
const certificateTypes = {
    excellence: {
        title: "Academic Excellence",
        icon: "bi-award",
        pointsRequired: 1000,
        badgesRequired: 5,
        description: "Awarded for outstanding academic performance"
    },
    achievement: {
        title: "Special Achievement",
        icon: "bi-trophy",
        pointsRequired: 800,
        badgesRequired: 4,
        description: "For exceptional achievements in specific areas"
    },
    participation: {
        title: "Active Participation",
        icon: "bi-star",
        pointsRequired: 500,
        badgesRequired: 3,
        description: "Recognition of consistent participation"
    },
    completion: {
        title: "Course Completion",
        icon: "bi-check-circle",
        pointsRequired: 300,
        badgesRequired: 2,
        description: "Successfully completed all requirements"
    }
};

// Navigation handling
    const navLinks = document.querySelectorAll('.top-nav a');
    const certificatesSection = document.querySelector('.certificates-section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            // Add active class to clicked link
            this.parentElement.classList.add('active');

            const progressSection = document.querySelector('.progress-section');

            const teacherStatsSection = document.querySelector('.teacher-stats-section');
            const profileSection = document.querySelector('.profile-section');

            // First hide all sections
            subjectsSection.style.display = 'none';
            studentsSection.style.display = 'none';
            certificatesSection.style.display = 'none';
            progressSection.style.display = 'none';
            teacherStatsSection.style.display = 'none';
            profileSection.style.display = 'none';

            // Then show the appropriate section based on clicked link
            if (this.textContent === 'Students') {
                studentsSection.style.display = 'block';
                if (currentClass) {
                    updateStudents(currentClass);
                } else {
                    studentsSection.querySelector('h2').textContent = 'Please select a class';
                }
            } else if (this.textContent === 'My Profile') {
                profileSection.style.display = 'block';
            } else if (this.textContent === 'Dashboard') {
                if (!currentClass) {
                    welcomeHeading.textContent = 'Welcome Back, Ayush!';
                    teacherStatsSection.style.display = 'block';
                    updateTeacherStats();
                } else {
                    welcomeHeading.textContent = 'Welcome Back, Ayush!';
                    subjectsSection.style.display = 'block';
                    progressSection.style.display = 'block';
                }
            } else if (this.textContent === 'Certificates') {
                certificatesSection.style.display = 'block';
                welcomeHeading.textContent = 'Certificates';
                updateCertificates(currentClass || 'all');
            }
        });
    });
    
    classCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            classCards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Store current class
            currentClass = this.querySelector('.number-circle').textContent;
            
            // Get class number from the card
            const classNumber = this.querySelector('.number-circle').textContent;
            
            // Update welcome message to show selected class
            welcomeHeading.textContent = `Welcome to Class ${classNumber}, Ayush!`;
            
            // Show loading state
            subjectsSection.classList.add('loading');
            
            // Update subjects based on class
            setTimeout(() => {
                updateSubjects(classNumber);
                subjectsSection.classList.remove('loading');
            }, 300);

            // Update content based on visible section
            if (studentsSection.style.display === 'block') {
                updateStudents(currentClass);
            } else if (certificatesSection.style.display === 'block') {
                updateCertificates(currentClass);
            }
        });
    });
});

// Helper function to generate random activities
function generateRandomActivities() {
    const activities = [
        { type: 'achievement', title: 'Perfect Score in Quiz', time: '1 week ago' },
        { type: 'assignment', title: 'Project Submission', time: '3 days ago' },
        { type: 'test', title: 'Monthly Test - Good Performance', time: '2 weeks ago' }
    ];
    return activities;
}

// Helper function to generate random subjects
function generateRandomSubjects() {
    const subjects = [
        { name: 'Mathematics', grade: ['A+', 'A', 'A-', 'B+'][Math.floor(Math.random() * 4)], progress: 85 + Math.floor(Math.random() * 15), recent: 'Good performance in tests' },
        { name: 'Science', grade: ['A+', 'A', 'A-', 'B+'][Math.floor(Math.random() * 4)], progress: 80 + Math.floor(Math.random() * 20), recent: 'Active participation' },
        { name: 'English', grade: ['A+', 'A', 'A-', 'B+'][Math.floor(Math.random() * 4)], progress: 82 + Math.floor(Math.random() * 18), recent: 'Consistent improvement' },
        { name: 'Social Studies', grade: ['A+', 'A', 'A-', 'B+'][Math.floor(Math.random() * 4)], progress: 80 + Math.floor(Math.random() * 20), recent: 'Good project work' }
    ];
    return subjects;
}

// Student data with detailed stats
const studentData = {
    '6': {
        'Aarav Kumar': {
            roll: '01',
            attendance: '95%',
            grade: 'A',
            rank: '1st',
            subjects: [
                { name: 'Mathematics', grade: 'A+', progress: 98, recent: 'Topped in last test' },
                { name: 'Science', grade: 'A', progress: 92, recent: 'Excellent project work' },
                { name: 'English', grade: 'A', progress: 90, recent: 'Good essay writing' },
                { name: 'Social Studies', grade: 'A-', progress: 88, recent: 'Active class participation' }
            ],
            activities: [
                { type: 'achievement', title: 'Won Math Olympiad', time: '2 weeks ago' },
                { type: 'assignment', title: 'Science Project Submission', time: '1 week ago' },
                { type: 'test', title: 'English Test - Grade A', time: '3 days ago' }
            ]
        },
        'Diya Patel': {
            roll: '02',
            attendance: '92%',
            grade: 'A',
            rank: '2nd',
            subjects: generateRandomSubjects(),
            activities: generateRandomActivities()
        },
        'Vihaan Singh': {
            roll: '03',
            attendance: '88%',
            grade: 'B+',
            rank: '3rd',
            subjects: generateRandomSubjects(),
            activities: generateRandomActivities()
        },
        'Ananya Sharma': {
            roll: '04',
            attendance: '94%',
            grade: 'A',
            rank: '4th',
            subjects: generateRandomSubjects(),
            activities: generateRandomActivities()
        }
    }
};

function showStudentStats(student, classNumber) {
    const modal = document.getElementById('studentStatsModal');
    const data = studentData[classNumber]?.[student.name] || {
        rank: `${Math.floor(Math.random() * 10) + 1}${['st', 'nd', 'rd', 'th'][Math.min(3, Math.floor(Math.random() * 10))]}`
    };

    // Update student info
    document.querySelector('.student-avatar-large').textContent = student.name.split(' ').map(n => n[0]).join('');
    document.querySelector('.student-name-large').textContent = student.name;
    document.querySelector('.student-class').textContent = `Class ${classNumber} | Roll No: ${student.roll}`;
    
    // Update stats
    document.querySelector('.attendance-value').textContent = student.attendance;
    document.querySelector('.grade-value').textContent = student.grade;
    document.querySelector('.rank-value').textContent = data.rank;

    // Update subject performance
    const subjectStats = document.querySelector('.subject-stats');
    if (!data.subjects) {
        data.subjects = generateRandomSubjects();
    }
    subjectStats.innerHTML = data.subjects.map(subject => `
        <div class="subject-stat-item">
            <div class="subject-stat-header">
                <div class="subject-stat-icon ${subject.name.toLowerCase()}">
                    <i class="bi bi-${getSubjectIcon(subject.name)}"></i>
                </div>
                <h4>${subject.name}</h4>
            </div>
            <div class="progress-bar">
                <div class="progress" style="width: ${subject.progress}%"></div>
            </div>
            <div class="subject-stat-details">
                <p>Grade: ${subject.grade}</p>
                <small>${subject.recent}</small>
            </div>
        </div>
    `).join('');

    // Update activities
    const activities = document.querySelector('.activity-timeline');
    if (!data.activities) {
        data.activities = generateRandomActivities();
    }
    activities.innerHTML = data.activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="bi bi-${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-content">
                <p class="activity-title">${activity.title}</p>
                <p class="activity-time">${activity.time}</p>
            </div>
        </div>
    `).join('');

    // Show modal
    modal.style.display = 'flex';
}

function getSubjectIcon(subject) {
    const icons = {
        'Mathematics': 'calculator',
        'Science': 'flask',
        'English': 'book',
        'Social Studies': 'globe',
        'Computer Science': 'laptop',
        'Physics': 'lightning',
        'Chemistry': 'flask',
        'Biology': 'flower1'
    };
    return icons[subject] || 'book';
}

function getActivityIcon(type) {
    const icons = {
        'achievement': 'trophy',
        'assignment': 'file-text',
        'test': 'pencil-square'
    };
    return icons[type] || 'circle';
}

// Student data for all classes
const classStudents = {
    '6': [
        { name: 'Aarav Kumar', roll: '01', attendance: '95%', grade: 'A' },
        { name: 'Diya Patel', roll: '02', attendance: '92%', grade: 'A' },
        { name: 'Vihaan Singh', roll: '03', attendance: '88%', grade: 'B+' },
        { name: 'Ananya Sharma', roll: '04', attendance: '94%', grade: 'A' }
    ],
    '7': [
        { name: 'Advait Mehta', roll: '01', attendance: '91%', grade: 'A' },
        { name: 'Zara Khan', roll: '02', attendance: '89%', grade: 'B+' },
        { name: 'Reyansh Das', roll: '03', attendance: '93%', grade: 'A' },
        { name: 'Ishita Verma', roll: '04', attendance: '90%', grade: 'A-' }
    ],
    '8': [
        { name: 'Arjun Reddy', roll: '01', attendance: '94%', grade: 'A' },
        { name: 'Saanvi Gupta', roll: '02', attendance: '92%', grade: 'A' },
        { name: 'Kabir Joshi', roll: '03', attendance: '87%', grade: 'B+' },
        { name: 'Myra Singh', roll: '04', attendance: '91%', grade: 'A-' }
    ],
    '9': [
        { name: 'Dhruv Kapoor', roll: '01', attendance: '93%', grade: 'A' },
        { name: 'Aisha Ahmed', roll: '02', attendance: '90%', grade: 'A-' },
        { name: 'Vivaan Shah', roll: '03', attendance: '89%', grade: 'B+' },
        { name: 'Avni Desai', roll: '04', attendance: '92%', grade: 'A' }
    ],
    '10': [
        { name: 'Shaurya Malhotra', roll: '01', attendance: '95%', grade: 'A+' },
        { name: 'Riya Chatterjee', roll: '02', attendance: '92%', grade: 'A' },
        { name: 'Aryan Kumar', roll: '03', attendance: '88%', grade: 'B+' },
        { name: 'Aadhya Iyer', roll: '04', attendance: '91%', grade: 'A-' }
    ],
    '11': [
        { name: 'Dev Sinha', roll: '01', attendance: '94%', grade: 'A' },
        { name: 'Mira Rajput', roll: '02', attendance: '91%', grade: 'A-' },
        { name: 'Aditya Nair', roll: '03', attendance: '89%', grade: 'B+' },
        { name: 'Kiara Menon', roll: '04', attendance: '93%', grade: 'A' }
    ],
    '12': [
        { name: 'Ishaan Bhat', roll: '01', attendance: '96%', grade: 'A+' },
        { name: 'Sara Ali', roll: '02', attendance: '93%', grade: 'A' },
        { name: 'Rohan Mehra', roll: '03', attendance: '90%', grade: 'A-' },
        { name: 'Neha Sharma', roll: '04', attendance: '92%', grade: 'A' }
    ]
};

function updateCertificates(selectedClass) {
    const certificatesGrid = document.querySelector('.certificates-grid');
    certificatesGrid.innerHTML = '';

    // Get all classes we need to show
    const classesToShow = selectedClass === 'all' 
        ? ['6', '7', '8', '9', '10', '11', '12']
        : [selectedClass];

    // For each class
    classesToShow.forEach(classNum => {
        const students = classStudents[classNum];
        if (!students) return;

        // For each student in the class
        students.forEach(student => {
            // Get student's points and badges (based on grades and attendance)
            const points = calculateStudentPoints(student);
            const badges = calculateStudentBadges(student);

            // For each certificate type
            Object.entries(certificateTypes).forEach(([type, certData]) => {
                const canClaim = points >= certData.pointsRequired && badges >= certData.badgesRequired;
                
                const card = document.createElement('div');
                card.className = 'certificate-card';
                card.innerHTML = `
                    <div class="certificate-header">
                        <div class="certificate-icon ${type}">
                            <i class="${certData.icon}"></i>
                        </div>
                        <div class="certificate-info">
                            <h3>${certData.title}</h3>
                            <p>Class ${classNum} - ${student.name}</p>
                        </div>
                    </div>
                    <div class="certificate-progress">
                        <div class="points-required">
                            <span>Points Progress</span>
                            <span class="points">${points}/${certData.pointsRequired}</span>
                        </div>
                        <div class="progress-container">
                            <div class="progress-bar" style="width: ${Math.min(100, (points/certData.pointsRequired) * 100)}%"></div>
                        </div>
                        <div class="badges-required">
                            ${Array(certData.badgesRequired).fill().map((_, i) => 
                                `<div class="badge-item ${i < badges ? 'earned' : ''}">
                                    <i class="bi bi-star-fill"></i>
                                </div>`
                            ).join('')}
                        </div>
                    </div>
                    <button class="claim-certificate ${canClaim ? 'available' : ''}" ${!canClaim ? 'disabled' : ''}>
                        ${canClaim ? 'Claim Certificate' : `Need ${certData.pointsRequired - points} more points`}
                    </button>
                `;
                certificatesGrid.appendChild(card);
            });
        });
    });
}

function calculateStudentPoints(student) {
    // Convert grade to points
    const gradePoints = {
        'A+': 100,
        'A': 90,
        'A-': 85,
        'B+': 80,
        'B': 75,
        'B-': 70,
        'C+': 65,
        'C': 60
    };
    
    // Get base points from grade
    const basePoints = gradePoints[student.grade] || 50;
    
    // Add points from attendance (remove % sign and convert to number)
    const attendancePoints = parseInt(student.attendance.replace('%', '')) * 2;
    
    return basePoints + attendancePoints;
}

function calculateStudentBadges(student) {
    // Calculate badges based on grade and attendance
    let badges = 0;
    
    // Grade badges
    if (student.grade === 'A+') badges += 2;
    else if (student.grade === 'A') badges += 1;
    
    // Attendance badges
    const attendance = parseInt(student.attendance.replace('%', ''));
    if (attendance >= 95) badges += 2;
    else if (attendance >= 90) badges += 1;
    
    return badges;
}

// Initialize certificates view if no class is selected
if (certificatesSection.style.display === 'block' && !currentClass) {
    updateCertificates('all');
}

function updateStudents(classNumber) {
    const classStudents = {
        '6': [
            { name: 'Aarav Kumar', roll: '01', attendance: '95%', grade: 'A' },
            { name: 'Diya Patel', roll: '02', attendance: '92%', grade: 'A' },
            { name: 'Vihaan Singh', roll: '03', attendance: '88%', grade: 'B+' },
            { name: 'Ananya Sharma', roll: '04', attendance: '94%', grade: 'A' }
        ],
        '7': [
            { name: 'Advait Mehta', roll: '01', attendance: '91%', grade: 'A' },
            { name: 'Zara Khan', roll: '02', attendance: '89%', grade: 'B+' },
            { name: 'Reyansh Das', roll: '03', attendance: '93%', grade: 'A' },
            { name: 'Ishita Verma', roll: '04', attendance: '90%', grade: 'A-' }
        ],
        '8': [
            { name: 'Arjun Reddy', roll: '01', attendance: '94%', grade: 'A' },
            { name: 'Saanvi Gupta', roll: '02', attendance: '92%', grade: 'A' },
            { name: 'Kabir Joshi', roll: '03', attendance: '87%', grade: 'B+' },
            { name: 'Myra Singh', roll: '04', attendance: '91%', grade: 'A-' }
        ],
        '9': [
            { name: 'Dhruv Kapoor', roll: '01', attendance: '93%', grade: 'A' },
            { name: 'Aisha Ahmed', roll: '02', attendance: '90%', grade: 'A-' },
            { name: 'Vivaan Shah', roll: '03', attendance: '89%', grade: 'B+' },
            { name: 'Avni Desai', roll: '04', attendance: '92%', grade: 'A' }
        ],
        '10': [
            { name: 'Shaurya Malhotra', roll: '01', attendance: '95%', grade: 'A+' },
            { name: 'Riya Chatterjee', roll: '02', attendance: '92%', grade: 'A' },
            { name: 'Aryan Kumar', roll: '03', attendance: '88%', grade: 'B+' },
            { name: 'Aadhya Iyer', roll: '04', attendance: '91%', grade: 'A-' }
        ],
        '11': [
            { name: 'Dev Sinha', roll: '01', attendance: '94%', grade: 'A' },
            { name: 'Mira Rajput', roll: '02', attendance: '91%', grade: 'A-' },
            { name: 'Aditya Nair', roll: '03', attendance: '89%', grade: 'B+' },
            { name: 'Kiara Menon', roll: '04', attendance: '93%', grade: 'A' }
        ],
        '12': [
            { name: 'Ishaan Bhat', roll: '01', attendance: '96%', grade: 'A+' },
            { name: 'Sara Ali', roll: '02', attendance: '93%', grade: 'A' },
            { name: 'Rohan Mehra', roll: '03', attendance: '90%', grade: 'A-' },
            { name: 'Neha Sharma', roll: '04', attendance: '92%', grade: 'A' }
        ]
    };

    const studentsGrid = document.querySelector('.students-grid');
    const students = classStudents[classNumber] || [];
    
    // Update section title
    document.querySelector('.students-section h2').textContent = `Class ${classNumber} Students`;
    
    // Clear existing students
    studentsGrid.innerHTML = '';

    // Add new students with animation delay
    students.forEach((student, index) => {
        const studentCard = document.createElement('div');
        studentCard.className = 'student-card';
        studentCard.style.animationDelay = `${index * 0.1}s`;
        
        const initials = student.name.split(' ').map(n => n[0]).join('');
        
        studentCard.innerHTML = `
            <div class="student-avatar">${initials}</div>
            <div class="student-info">
                <div class="student-name">${student.name}</div>
                <div class="student-details">
                    Roll No: ${student.roll} | Attendance: ${student.attendance} | Grade: ${student.grade}
                </div>
            </div>
        `;
        
        // Add click event to show student stats
        studentCard.addEventListener('click', () => showStudentStats(student, classNumber));
        
        studentsGrid.appendChild(studentCard);
    });
}

// Function to initialize the login page
function initializeLoginPage() {
    // Check if user just logged out
    const justLoggedOut = sessionStorage.getItem('justLoggedOut');
    if (justLoggedOut) {
        // Show a success message
        alert('You have been successfully logged out!');
        // Remove the flag
        sessionStorage.removeItem('justLoggedOut');
    }

    // Clear any remaining auth data to ensure clean login state
    localStorage.removeItem('userType');
    localStorage.removeItem('userName');
}

// Check if we're on the login page and initialize it
if (window.location.pathname.includes('index.html')) {
    initializeLoginPage();
}

// Logout function
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear all stored data
        localStorage.removeItem('selectedLanguage');
        localStorage.removeItem('userType');
        localStorage.removeItem('userName');
        sessionStorage.clear();
        
        // Add a logout flag to show a message on the login page
        sessionStorage.setItem('justLoggedOut', 'true');
        
        // Redirect to index.html
        window.location.href = 'index.html';
        localStorage.clear();
        // Redirect to login page or home page
        window.location.href = 'index.html';
    }
}

// Function to update page content with translations
function updatePageTranslations(translations) {
    // Update navigation items
    document.querySelector('li.active a').textContent = translations.dashboard || 'Dashboard';
    document.querySelector('li:nth-child(2) a').textContent = translations.students || 'Students';
    document.querySelector('li:nth-child(3) a').textContent = translations.rewards || 'Rewards';
    
    // Update welcome message
    const welcomeMessage = document.querySelector('.welcome-content h1');
    if (welcomeMessage) {
        const userName = 'Ayush'; // Get this from user data
        welcomeMessage.textContent = `${translations.welcomeBack || 'Welcome Back'}, ${userName}!`;
    }

    // Update other sections
    document.querySelector('.progress-section h2').textContent = translations.overallProgress || 'Overall Progress';
    document.querySelector('.subjects-section h2').textContent = translations.mySubjects || 'My Subjects';
}

// Initialize notifications
function initializeNotifications() {
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const markAllReadBtn = document.querySelector('.mark-all-read');

    if (!notificationBtn || !notificationDropdown) {
        console.log('Notification elements not found');
        return;
    }

    // Toggle notification dropdown
    notificationBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Notification button clicked');
        notificationDropdown.classList.toggle('show');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!notificationDropdown.contains(e.target) && !notificationBtn.contains(e.target)) {
            notificationDropdown.classList.remove('show');
        }
    });

    // Mark all notifications as read
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', () => {
            const unreadNotifications = document.querySelectorAll('.notification-item.unread');
            unreadNotifications.forEach(notification => {
                notification.classList.remove('unread');
            });
            updateNotificationBadge();
        });
    }

    // Handle individual notification clicks
    document.querySelectorAll('.notification-item').forEach(item => {
        item.addEventListener('click', function() {
            if (this.classList.contains('unread')) {
                this.classList.remove('unread');
                updateNotificationBadge();
            }
        });
    });

    // Update notification badge count
    function updateNotificationBadge() {
        const unreadCount = document.querySelectorAll('.notification-item.unread').length;
        const badge = document.querySelector('.notification-badge');
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount === 0 ? 'none' : 'flex';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Document loaded, initializing notifications');
    initializeNotifications();

    // Initialize click particles container
    if (!document.getElementById('click-particles')) {
        const particlesContainer = document.createElement('div');
        particlesContainer.id = 'click-particles';
        particlesContainer.className = 'click-particles';
        document.body.appendChild(particlesContainer);
    }

    // Initialize form elements
    const forms = {
        student: document.querySelector('.student-form'),
        teacher: document.querySelector('.teacher-form'),
        studentReg: document.querySelector('.student-register-form'),
        teacherReg: document.querySelector('.teacher-register-form')
    };

    // Initialize buttons
    const buttons = {
        toggle: document.querySelectorAll('.toggle-button'),
        studentReg: document.querySelector('.student-register'),
        teacherReg: document.querySelector('.teacher-register'),
        backToLogin: document.querySelectorAll('.back-to-login')
    };

    // Show student form by default
    forms.student.classList.add('visible');

    // Handle main toggle buttons (Student/Teacher)
    buttons.toggle.forEach(button => {
        button.addEventListener('click', () => {
            // Update button states
            buttons.toggle.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Hide all forms
            Object.values(forms).forEach(form => form.classList.remove('visible'));

            // Show appropriate form
            if (button.dataset.form === 'student') {
                forms.student.classList.add('visible');
            } else if (button.dataset.form === 'teacher') {
                forms.teacher.classList.add('visible');
            } else {
                forms.teacher.classList.add('visible');
            }

            // Create particle effect
            createParticles(button.offsetLeft + button.offsetWidth / 2, 
                          button.offsetTop + button.offsetHeight / 2);
        });
    });

    // Handle student registration button
    if (buttons.studentReg) {
        buttons.studentReg.addEventListener('click', (e) => {
            e.preventDefault();
            // Hide all forms
            Object.values(forms).forEach(form => form.classList.remove('visible'));
            // Show student registration form
            forms.studentReg.classList.add('visible');
            // Create sparkle effect
            createSparkleEffect(buttons.studentReg);
        });
    }

    // Handle teacher registration button
    if (buttons.teacherReg) {
        buttons.teacherReg.addEventListener('click', (e) => {
            e.preventDefault();
            // Hide all forms
            Object.values(forms).forEach(form => form.classList.remove('visible'));
            // Show teacher registration form
            forms.teacherReg.classList.add('visible');
            // Create sparkle effect
            createSparkleEffect(buttons.teacherReg);
        });
    }

    // Handle back to login buttons
    buttons.backToLogin.forEach(button => {
        button.addEventListener('click', () => {
            // Hide all forms
            Object.values(forms).forEach(form => form.classList.remove('visible'));
            
            // Show appropriate login form
            if (button.dataset.form === 'student') {
                forms.student.classList.add('visible');
                buttons.toggle[0].click();
            } else {
                forms.teacher.classList.add('visible');
                buttons.toggle[1].click();
            }
        });
    });

    // Create particles function
    function createParticles(x, y) {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 10 + 5;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            const angle = (Math.PI * 2 * i) / 8;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            particle.style.left = `${x - size / 2}px`;
            particle.style.top = `${y - size / 2}px`;
            
            document.getElementById('click-particles').appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }
    }

    // Create sparkle effect function
    function createSparkleEffect(element) {
        const rect = element.getBoundingClientRect();
        const sparkles = 10;
        
        for (let i = 0; i < sparkles; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'particle';
            
            const size = Math.random() * 10 + 5;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;
            
            const angle = (Math.PI * 2 * i) / sparkles;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            
            sparkle.style.setProperty('--tx', `${tx}px`);
            sparkle.style.setProperty('--ty', `${ty}px`);
            
            sparkle.style.left = `${rect.left + rect.width / 2}px`;
            sparkle.style.top = `${rect.top + rect.height / 2}px`;
            
            document.getElementById('click-particles').appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }
    }

    // Handle form submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (form.classList.contains('student-form')) {
                const username = form.querySelector('#username').value;
                const password = form.querySelector('#password').value;
                
                if (username === 'harsh@22' && password === '56789') {
                    alert('Login successful! Welcome to Learning Fun!');
                    // Redirect to dashboard
                    window.location.href = 'dashboard.html';
                    createSparkleEffect(form.querySelector('.login-button'));
                } else {
                    alert('Incorrect username or password. Please try again!');
                }
            } else if (form.classList.contains('teacher-form')) {
                const teacherId = form.querySelector('#teacher-id').value;
                const password = form.querySelector('#teacher-password').value;
                
                if (teacherId === '16082004' && password === '123456') {
                    alert('Teacher login successful! Welcome to the Dashboard!');
                    // Redirect to student dashboard
                    window.location.href = 'student_dashboard.html';
                    createSparkleEffect(form.querySelector('.login-button'));
                } else {
                    alert('Incorrect Teacher ID or password. Please try again!');
                }
            }
        });
    });
});

// Function to update subjects based on class
function updateSubjects(classNumber) {
    const classSubjects = {
        '6': [
            { name: 'Mathematics', progress: 70, icon: 'calculator' },
            { name: 'Science', progress: 50, icon: 'flask' },
            { name: 'English', progress: 80, icon: 'book' },
            { name: 'Social Studies', progress: 60, icon: 'clock-history' },
            { name: 'Hindi', progress: 75, icon: 'chat-dots' },
            { name: 'Computer Science', progress: 90, icon: 'laptop' }
        ],
        '7': [
            { name: 'Mathematics', progress: 65, icon: 'calculator' },
            { name: 'Science', progress: 55, icon: 'flask' },
            { name: 'English', progress: 85, icon: 'book' },
            { name: 'Social Studies', progress: 70, icon: 'clock-history' },
            { name: 'Hindi', progress: 80, icon: 'chat-dots' },
            { name: 'Computer Science', progress: 95, icon: 'laptop' }
        ],
        '8': [
            { name: 'Mathematics', progress: 75, icon: 'calculator' },
            { name: 'Science', progress: 60, icon: 'flask' },
            { name: 'English', progress: 90, icon: 'book' },
            { name: 'Social Studies', progress: 65, icon: 'clock-history' },
            { name: 'Hindi', progress: 85, icon: 'chat-dots' },
            { name: 'Computer Science', progress: 80, icon: 'laptop' }
        ],
        '9': [
            { name: 'Mathematics', progress: 60, icon: 'calculator' },
            { name: 'Science', progress: 70, icon: 'flask' },
            { name: 'English', progress: 75, icon: 'book' },
            { name: 'Social Studies', progress: 80, icon: 'clock-history' },
            { name: 'Hindi', progress: 65, icon: 'chat-dots' },
            { name: 'Computer Science', progress: 85, icon: 'laptop' }
        ],
        '10': [
            { name: 'Mathematics', progress: 55, icon: 'calculator' },
            { name: 'Physics', progress: 65, icon: 'lightning' },
            { name: 'Chemistry', progress: 70, icon: 'flask' },
            { name: 'Biology', progress: 75, icon: 'flower1' },
            { name: 'English', progress: 80, icon: 'book' },
            { name: 'Computer Science', progress: 90, icon: 'laptop' }
        ],
        '11': [
            { name: 'Physics', progress: 60, icon: 'lightning' },
            { name: 'Chemistry', progress: 65, icon: 'flask' },
            { name: 'Mathematics', progress: 70, icon: 'calculator' },
            { name: 'Computer Science', progress: 85, icon: 'laptop' },
            { name: 'English', progress: 75, icon: 'book' },
            { name: 'Physical Education', progress: 90, icon: 'bicycle' }
        ],
        '12': [
            { name: 'Physics', progress: 70, icon: 'lightning' },
            { name: 'Chemistry', progress: 75, icon: 'flask' },
            { name: 'Mathematics', progress: 80, icon: 'calculator' },
            { name: 'Computer Science', progress: 95, icon: 'laptop' },
            { name: 'English', progress: 85, icon: 'book' },
            { name: 'Physical Education', progress: 90, icon: 'bicycle' }
        ]
    };

    const subjectsGrid = document.querySelector('.subjects-grid');
    const subjects = classSubjects[classNumber] || classSubjects['6']; // Default to class 6 if not found
    
    // Update overall progress based on subject averages
    const averageProgress = Math.round(subjects.reduce((sum, subject) => sum + subject.progress, 0) / subjects.length);
    const progressCircle = document.querySelector('.progress-circle .progress');
    const progressText = document.querySelector('.progress-circle .progress-text');
    progressCircle.style.setProperty('--progress', averageProgress);
    progressText.textContent = `${averageProgress}%`;

    // Clear existing subjects
    subjectsGrid.innerHTML = '';

    // Add new subjects with animation delay
    subjects.forEach((subject, index) => {
        const subjectCard = document.createElement('div');
        subjectCard.className = 'subject-card';
        subjectCard.style.animationDelay = `${index * 0.1}s`;
        
        subjectCard.innerHTML = `
            <div class="subject-icon ${subject.name.toLowerCase().replace(' ', '-')}">
                <i class="bi bi-${subject.icon}"></i>
            </div>
            <h3>${subject.name}</h3>
            <div class="progress-bar">
                <div class="progress" style="width: ${subject.progress}%"></div>
            </div>
            <span class="progress-text">${subject.progress}%</span>
        `;
        subjectsGrid.appendChild(subjectCard);
    });
}
