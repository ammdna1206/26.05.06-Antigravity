document.addEventListener('DOMContentLoaded', () => {
    const nameDisplay = document.getElementById('name-display');
    const startBtn = document.getElementById('start-btn');
    const stopBtn = document.getElementById('stop-btn');
    const openSettingsBtn = document.getElementById('open-settings');
    const settingsModal = document.getElementById('student-list-modal');
    const cancelSettingsBtn = document.getElementById('cancel-settings');
    const saveSettingsBtn = document.getElementById('save-settings');
    const studentInput = document.getElementById('student-input');
    const clearListBtn = document.getElementById('clear-list');

    // Default student list
    const defaultStudents = [
        "學生 1", "學生 2", "學生 3", "學生 4", "學生 5",
        "學生 6", "學生 7", "學生 8", "學生 9", "學生 10",
        "學生 11", "學生 12", "學生 13", "學生 14", "學生 15"
    ];
    let students = [...defaultStudents];

    let shuffleInterval = null;
    let isShuffling = false;

    // Load from localStorage if exists
    const savedStudents = localStorage.getItem('studentList');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
        clearListBtn.hidden = false;
    }
    studentInput.value = students.join('\n');

    function updateName() {
        const randomIndex = Math.floor(Math.random() * students.length);
        nameDisplay.textContent = students[randomIndex];
    }

    function startShuffling() {
        if (students.length === 0) {
            alert('請先輸入學生名單！');
            return;
        }

        isShuffling = true;
        nameDisplay.classList.remove('selected');
        nameDisplay.classList.add('shuffling');
        
        startBtn.style.display = 'none';
        stopBtn.style.display = 'flex';

        // Fast shuffle
        shuffleInterval = setInterval(updateName, 50);
    }

    function stopShuffling() {
        isShuffling = false;
        clearInterval(shuffleInterval);
        
        nameDisplay.classList.remove('shuffling');
        nameDisplay.classList.add('selected');
        
        stopBtn.style.display = 'none';
        startBtn.style.display = 'flex';
        
        // Ensure we pick one final random name clearly
        updateName();
    }

    startBtn.addEventListener('click', startShuffling);
    stopBtn.addEventListener('click', stopShuffling);

    // Modal logic
    openSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.add('open');
    });

    cancelSettingsBtn.addEventListener('click', () => {
        settingsModal.classList.remove('open');
        studentInput.value = students.join('\n'); // Reset to current list
    });

    saveSettingsBtn.addEventListener('click', () => {
        const inputLines = studentInput.value.split('\n').map(s => s.trim()).filter(s => s !== '');
        if (inputLines.length === 0) {
            alert('學生名單不能為空！');
            return;
        }
        students = inputLines;
        localStorage.setItem('studentList', JSON.stringify(students));
        clearListBtn.hidden = false;
        settingsModal.classList.remove('open');
        nameDisplay.textContent = "名單已更新";
        nameDisplay.classList.remove('selected');
    });

    // Remove the saved list from this browser and go back to the defaults
    clearListBtn.addEventListener('click', () => {
        if (isShuffling) stopShuffling();
        localStorage.removeItem('studentList');
        students = [...defaultStudents];
        studentInput.value = students.join('\n');
        nameDisplay.textContent = '已清除';
        nameDisplay.classList.remove('selected');
        clearListBtn.hidden = true;
    });

    // Close modal on click outside
    settingsModal.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            settingsModal.classList.remove('open');
        }
    });

    // Initialize Icons
    if (window.lucide) {
        lucide.createIcons();
    }
});
