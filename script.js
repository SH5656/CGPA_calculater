document.addEventListener('DOMContentLoaded', () => {
    const subjectList = document.getElementById('subject-list');
    const addBtn = document.getElementById('add-btn');
    const resetBtn = document.getElementById('reset-btn');
    const template = document.getElementById('row-template');
    // Result Elements
    const cgpaValue = document.getElementById('cgpa-value');
    const cgpaGauge = document.getElementById('cgpa-gauge');
    const totalCreditsEl = document.getElementById('total-credits');
    const totalPointsEl = document.getElementById('total-points');
    const gradeFeedback = document.getElementById('grade-feedback');
    // Initialize with 4 subjects
    for (let i = 0; i < 4; i++) {
        addSubjectRow();
    }
    // Event Listeners
    addBtn.addEventListener('click', () => addSubjectRow());
    resetBtn.addEventListener('click', () => {
        subjectList.innerHTML = '';
        for (let i = 0; i < 4; i++) {
            addSubjectRow();
        }
        calculateCGPA();
    });
    // Delegate events for inputs and remove buttons
    subjectList.addEventListener('input', (e) => {
        if (e.target.matches('.credit-input') || e.target.matches('.grade-select')) {
            calculateCGPA();
        }
    });
    subjectList.addEventListener('click', (e) => {
        if (e.target.closest('.remove-btn')) {
            const row = e.target.closest('.subject-row');
            // Animate removal
            row.style.opacity = '0';
            row.style.transform = 'translateY(10px)';
            setTimeout(() => {
                row.remove();
                calculateCGPA();
            }, 200);
        }
    });
    function addSubjectRow() {
        const clone = template.content.cloneNode(true);
        subjectList.appendChild(clone);
        // Trigger calculation in case we have defaults (though inputs are empty/default)
        calculateCGPA();
    }
    function calculateCGPA() {
        const rows = document.querySelectorAll('.subject-row');
        let totalCredits = 0;
        let totalPoints = 0;
        let validSubjects = 0;
        rows.forEach(row => {
            const gradeSelect = row.querySelector('.grade-select');
            const creditInput = row.querySelector('.credit-input');
            const grade = parseFloat(gradeSelect.value);
            const credits = parseFloat(creditInput.value);
            if (!isNaN(grade) && !isNaN(credits) && credits > 0) {
                totalPoints += grade * credits;
                totalCredits += credits;
                validSubjects++;
            }
        });
        const cgpa = totalCredits === 0 ? 0 : (totalPoints / totalCredits);
        updateDisplay(cgpa, totalCredits, totalPoints);
    }
    function updateDisplay(cgpa, credits, points) {
        // Update Numbers
        const cgpaFormatted = cgpa.toFixed(2);
        cgpaValue.textContent = cgpaFormatted;
        totalCreditsEl.textContent = credits;
        totalPointsEl.textContent = points.toFixed(0); // Points are usually integers if credits and grades are integers
        // Update Gauge
        // Map 0-10 to 0-360 degrees, or percentage for conic-gradient
        const percentage = (cgpa / 10) * 100;
        cgpaGauge.style.background = `conic-gradient(var(--primary) ${percentage}%, transparent ${percentage}%)`;
        // Update Color based on score
        let color = '#4f46e5'; // Default
        let message = 'Add subjects to see your status';
        const icon = '🎓';
        if (credits > 0) {
            if (cgpa >= 9) {
                color = '#10b981'; // Green
                message = `${icon} Outstanding Performance!`;
            } else if (cgpa >= 8) {
                color = '#3b82f6'; // Blue
                message = `${icon} Excellent Work!`;
            } else if (cgpa >= 6) {
                color = '#f59e0b'; // Orange
                message = `${icon} Good Effort!`;
            } else {
                color = '#ef4444'; // Red
                message = `${icon} Keep Pushing!`;
            }
        }
        document.documentElement.style.setProperty('--primary', color);
        document.documentElement.style.setProperty('--primary-gradient', `linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -20)} 100%)`);
        gradeFeedback.innerHTML = message;
        gradeFeedback.style.color = color;
        gradeFeedback.style.background = `${color}15`; // 15 = hex opacity approx 8%
    }
    // Helper to darken color for gradient
    function adjustColor(color, amount) {
        return '#' + color.replace(/^#/, '').replace(/../g, color => ('0' + Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
    }
});
