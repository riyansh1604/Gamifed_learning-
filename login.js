document.addEventListener('DOMContentLoaded', () => {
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

    // Initialize click particles container
    if (!document.getElementById('click-particles')) {
        const particlesContainer = document.createElement('div');
        particlesContainer.id = 'click-particles';
        particlesContainer.className = 'click-particles';
        document.body.appendChild(particlesContainer);
    }

    // Show student form by default and hide others
    forms.student.classList.add('visible');
    forms.teacher?.classList.remove('visible');

    // Handle main toggle buttons (Student/Teacher)
    buttons.toggle.forEach(button => {
        button.addEventListener('click', () => {
            console.log('Toggle button clicked:', button.dataset.form);
            
            // Update button states
            buttons.toggle.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Hide all forms
            Object.values(forms).forEach(form => {
                if (form) form.classList.remove('visible');
            });

            // Show appropriate form
            if (button.dataset.form === 'student' && forms.student) {
                forms.student.classList.add('visible');
            } else if (button.dataset.form === 'teacher' && forms.teacher) {
                forms.teacher.classList.add('visible');
            }
        });
    });

    // Handle form submissions
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            console.log('Form submitted:', form.className);
            
            if (form.classList.contains('student-form')) {
                const username = form.querySelector('#username')?.value;
                const password = form.querySelector('#password')?.value;
                
                if (username === 'harsh@22' && password === '56789') {
                    alert('Login successful! Welcome to Learning Fun!');
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Incorrect username or password. Please try again!');
                }
            } else if (form.classList.contains('teacher-form')) {
                const teacherId = form.querySelector('#teacher-id')?.value;
                const password = form.querySelector('#teacher-password')?.value;
                
                if (teacherId === '16082004' && password === '123456') {
                    alert('Teacher login successful! Welcome to the Dashboard!');
                    window.location.href = 'student_dashboard.html';
                } else {
                    alert('Incorrect Teacher ID or password. Please try again!');
                }
            }
        });
    });

    // Handle registration buttons
    if (buttons.studentReg) {
        buttons.studentReg.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Student registration coming soon!');
        });
    }

    if (buttons.teacherReg) {
        buttons.teacherReg.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Teacher registration coming soon!');
        });
    }

    // Handle back to login buttons
    buttons.backToLogin?.forEach(button => {
        button.addEventListener('click', () => {
            Object.values(forms).forEach(form => {
                if (form) form.classList.remove('visible');
            });
            forms.student?.classList.add('visible');
        });
    });

    console.log('Login page initialized');
});