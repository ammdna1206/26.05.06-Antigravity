document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Set Current Date
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        dateElement.textContent = `日期：${year}-${month}-${day}`;
    }

    // Optional: Add hover sound or haptic feedback logic here if needed
});
