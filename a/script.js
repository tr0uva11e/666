document.addEventListener('DOMContentLoaded', () => {
    // 建立 Intersection Observer 來觸發時間軸動畫
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // 當元素 20% 進入畫面時觸發
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 加入 visible class 來觸發 CSS 動畫
                entry.target.classList.add('visible');
                // 觸發後即停止觀察，讓動畫只播放一次
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 選取所有時間軸項目並加入觀察
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        // 可以加上一點延遲效果讓動畫更有層次
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
});
