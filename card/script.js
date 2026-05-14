document.addEventListener('DOMContentLoaded', () => {
    // 處理進場動畫
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        reveals.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, index * 200); // 延遲進場，製造層次感
        });
    };

    // 初始載入時觸發
    revealOnScroll();

    // 簡單的點擊回饋
    const buttons = document.querySelectorAll('.social-btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1.02)';
        });
    });

    // 可以在這裡加入更多互動邏輯，例如點擊頭像放大等
    const avatar = document.querySelector('.avatar');
    if (avatar) {
        avatar.addEventListener('click', () => {
            avatar.style.transition = 'transform 0.5s ease';
            avatar.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                avatar.style.transform = 'rotate(0deg)';
            }, 500);
        });
    }
});
