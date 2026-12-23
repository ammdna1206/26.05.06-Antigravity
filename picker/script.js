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
    const restartBtn = document.getElementById('restart-btn');
    const startLabel = document.getElementById('start-label');
    const drawStatus = document.getElementById('draw-status');

    // Default student list
    const defaultStudents = [
        "學生 1", "學生 2", "學生 3", "學生 4", "學生 5",
        "學生 6", "學生 7", "學生 8", "學生 9", "學生 10",
        "學生 11", "學生 12", "學生 13", "學生 14", "學生 15"
    ];
    let students = [...defaultStudents];

    let shuffleInterval = null;
    let isShuffling = false;

    // Positions in `students` already drawn this round. Positions rather than
    // names, so two students with the same name count as two people.
    let drawn = [];
    const DRAWN_KEY = 'drawnStudents';

    // Load from localStorage if exists
    const savedStudents = localStorage.getItem('studentList');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
        clearListBtn.hidden = false;
    }
    studentInput.value = students.join('\n');

    // Identifies the list a saved round belongs to, without storing names again
    function listId() {
        let hash = 0;
        for (const ch of JSON.stringify(students)) {
            hash = (hash * 31 + ch.codePointAt(0)) | 0;
        }
        return `${students.length}:${hash}`;
    }

    // The round survives a page reload but ends when the tab is closed
    function saveRound() {
        sessionStorage.setItem(DRAWN_KEY, JSON.stringify({ list: listId(), drawn }));
    }

    function loadRound() {
        const saved = JSON.parse(sessionStorage.getItem(DRAWN_KEY) || 'null');
        if (saved && saved.list === listId()) drawn = saved.drawn;
    }

    function resetRound() {
        drawn = [];
        sessionStorage.removeItem(DRAWN_KEY);
        updateStatus();
    }

    function remaining() {
        return students.map((_, i) => i).filter(i => !drawn.includes(i));
    }

    function updateStatus() {
        const left = students.length - drawn.length;
        drawStatus.textContent = left === 0
            ? `已全部抽完（共 ${students.length} 人）`
            : `剩餘 ${left} 人／共 ${students.length} 人`;
        startLabel.textContent = left === 0 ? '再抽一輪' : '開始抽點';
        restartBtn.hidden = drawn.length === 0;
    }

    // Show a random student who has not been drawn yet, and return their position
    function updateName() {
        const pool = remaining();
        const index = pool[Math.floor(Math.random() * pool.length)];
        nameDisplay.textContent = students[index];
        return index;
    }

    function startShuffling() {
        if (students.length === 0) {
            alert('請先輸入學生名單！');
            return;
        }

        if (remaining().length === 0) resetRound();

        isShuffling = true;
        nameDisplay.classList.remove('selected');
        nameDisplay.classList.add('shuffling');
        
        startBtn.style.display = 'none';
        stopBtn.style.display = 'flex';

        // Fast shuffle
        shuffleInterval = setInterval(updateName, 50);
    }

    function endShuffle() {
        isShuffling = false;
        clearInterval(shuffleInterval);
        
        nameDisplay.classList.remove('shuffling');
        
        stopBtn.style.display = 'none';
        startBtn.style.display = 'flex';
    }

    function stopShuffling() {
        if (!isShuffling) return;
        endShuffle();
        nameDisplay.classList.add('selected');
        
        // Ensure we pick one final random name clearly
        drawn.push(updateName());
        saveRound();
        updateStatus();
    }

    startBtn.addEventListener('click', startShuffling);
    stopBtn.addEventListener('click', stopShuffling);

    // Put everyone back in and start a new round
    restartBtn.addEventListener('click', () => {
        if (isShuffling) endShuffle();
        resetRound();
        nameDisplay.textContent = '準備開始';
        nameDisplay.classList.remove('selected');
    });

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
        if (isShuffling) endShuffle();
        const changed = JSON.stringify(inputLines) !== JSON.stringify(students);
        students = inputLines;
        if (changed) resetRound();
        localStorage.setItem('studentList', JSON.stringify(students));
        clearListBtn.hidden = false;
        settingsModal.classList.remove('open');
        nameDisplay.textContent = "名單已更新";
        nameDisplay.classList.remove('selected');
    });

    // Remove the saved list from this browser and go back to the defaults
    clearListBtn.addEventListener('click', () => {
        if (isShuffling) endShuffle();
        localStorage.removeItem('studentList');
        students = [...defaultStudents];
        resetRound();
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

    loadRound();
    updateStatus();

    // Initialize Icons
    if (window.lucide) {
        lucide.createIcons();
    }
});
