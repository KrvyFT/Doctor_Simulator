function loadExternalCaseData() {
    return new Promise((resolve, reject) => {
        // 优先尝试加载 data/cases.js，该文件将 window.CASES_DATA 赋值为完整病例对象
        const script = document.createElement('script');
        script.src = 'data/cases.js';
        script.onload = () => {
            if (window.CASES_DATA) {
                resolve(window.CASES_DATA);
            } else {
                reject(new Error('CASES_DATA not defined'));
            }
        };
        script.onerror = () => {
            reject(new Error('data/cases.js 加载失败'));
        };
        document.head.appendChild(script);
    });
}

// 初始化游戏
async function initGame() {
    try {
        const data = await loadExternalCaseData();
        window.CASES_DATA = data;
        gameState.caseDataLoaded = Object.keys(data).length > 0;
    } catch (e) {
        console.error('病例数据加载失败', e);
        window.CASES_DATA = {};
        gameState.caseDataLoaded = false;
    }
    loadGame();
    renderScreen();
    // 页面点击关闭缩写弹窗
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.abbrev-tip') && !e.target.closest('.abbrev-popover')) {
            closeAbbrevPopover();
        }
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (document.querySelector('.abbrev-popover')) {
                closeAbbrevPopover();
            } else if (document.querySelector('.modal-backdrop')) {
                closeModal();
            }
            return;
        }
        if (event.key !== 'Tab') return;
        const modal = document.querySelector('.modal-panel');
        if (!modal) return;
        const focusable = Array.from(modal.querySelectorAll(
            'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])'
        )).filter(element => !element.classList.contains('hidden'));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    });
}

document.addEventListener('DOMContentLoaded', initGame);
