// app.ts - Entry point for the clicker game
import Clicker from '../components/Clicker.js';

document.addEventListener('DOMContentLoaded', () => {
    const clicker = new Clicker();
    const scoreDisplay = document.getElementById('score');
    const multiplierDisplay = document.getElementById('multiplier');
    const clickButton = document.getElementById('click-button') as HTMLButtonElement | null;
    const resetButton = document.getElementById('reset-button') as HTMLButtonElement | null;
    const buyX2 = document.getElementById('buy-x2') as HTMLButtonElement | null;
    const buyX4 = document.getElementById('buy-x4') as HTMLButtonElement | null;
    const buyX10 = document.getElementById('buy-x10') as HTMLButtonElement | null;
    const buyAutoclicker = document.getElementById('buy-autoclicker') as HTMLButtonElement | null;
    const resetUpgradesBtn = document.getElementById('reset-upgrades') as HTMLButtonElement | null;

    if (!scoreDisplay) {
        console.error('Score display element not found: #score');
        return;
    }

    function updateScoreDisplay() {
        (scoreDisplay as HTMLElement).innerText = `Score: ${clicker.getScore()}`;
        if (multiplierDisplay) {
            multiplierDisplay.innerText = `Click value: ${clicker.getClickValue()}`;
        }
        const autoclickersDisplay = document.getElementById('autoclickers');
        if (autoclickersDisplay) autoclickersDisplay.innerText = `Autoclickers: ${clicker.getAutoclickersCount()}`;
    }

    if (clickButton) {
        clickButton.addEventListener('click', () => {
            clicker.incrementScore();
            updateScoreDisplay();
            // animate the click button and score and spawn particles
            animatePurchase(clickButton);
            animatePurchase(scoreDisplay as HTMLElement | null);
            spawnParticles(clickButton, 6);
        });
    } else {
        console.warn('Click button not found: #click-button');
    }

    if (resetButton) {
        resetButton.addEventListener('click', () => {
            clicker.resetScore();
            updateScoreDisplay();
        });
    } else {
        console.warn('Reset button not found: #reset-button');
    }

    function tryBuy(factor: number, cost: number) {
        if (!clicker.buyUpgrade(factor, cost)) {
            alert(`Not enough score to buy x${factor} (cost ${cost})`);
            return;
        }
        updateScoreDisplay();
    }

    if (buyX2) buyX2.addEventListener('click', () => tryBuy(2, 100));
    if (buyX4) buyX4.addEventListener('click', () => tryBuy(4, 500));
    if (buyX10) buyX10.addEventListener('click', () => tryBuy(10, 1000));
    if (buyAutoclicker) buyAutoclicker.addEventListener('click', () => {
        if (!clicker.buyAutoclicker(2000)) {
            alert('Not enough score to buy autoclicker (cost 2000)');
            return;
        }
        updateScoreDisplay();
    });

    if (resetUpgradesBtn) resetUpgradesBtn.addEventListener('click', () => {
        if (!clicker.resetUpgrades(5000)) {
            alert('Not enough score to reset upgrades (cost 5000)');
            return;
        }
        updateScoreDisplay();
    });

    // Animation helper: add class briefly to show purchase
    function animatePurchase(el: HTMLElement | null) {
        if (!el) return;
        const node = el as HTMLElement;
        node.classList.add('purchase-anim');
        node.classList.add('flash-score');
        function cleanup() {
            node.classList.remove('purchase-anim');
            node.classList.remove('flash-score');
            node.removeEventListener('animationend', cleanup);
        }
        node.addEventListener('animationend', cleanup);
        // Fallback remove in case animationend not fired
        setTimeout(cleanup, 600);
    }

    // Create small particle bursts near the button for nicer visual feedback
    function spawnParticles(target: HTMLElement | null, count = 8) {
        if (!target) return;
        const rect = target.getBoundingClientRect();
        for (let i = 0; i < count; i++) {
            const p = document.createElement('span') as HTMLElement;
            p.className = 'particle';
            // random color from palette
            const colors = ['#ffd54f', '#ff8a65', '#81c784', '#64b5f6', '#ba68c8'];
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            // position near center of the element
            const x = rect.left + rect.width / 2 + (Math.random() - 0.5) * rect.width * 0.6;
            const y = rect.top + rect.height / 2 + (Math.random() - 0.5) * rect.height * 0.3;
            p.style.left = `${x}px`;
            p.style.top = `${y}px`;
            // randomize particle trajectory by adjusting animation with inline transform (will be combined with keyframes)
            const tx = (Math.random() - 0.5) * 120; // x offset
            const rotate = Math.random() * 360;
            p.style.transform = `translateX(0px) translateY(0px) rotate(${rotate}deg)`;
            document.body.appendChild(p);
            // tweak CSS animation by setting a custom transform on animationend
            setTimeout(() => {
                // apply a secondary transform to give varied direction
                p.style.transform = `translateX(${tx}px) translateY(-60px) rotate(${rotate}deg) scale(0.6)`;
            }, 10);
            // cleanup
            setTimeout(() => { p.remove(); }, 750);
        }
    }

    // Trigger animation when purchase succeeds
    if (buyX2) buyX2.addEventListener('click', () => { if (clicker.buyUpgrade(2,100)) { updateScoreDisplay(); animatePurchase(buyX2); } else alert('Not enough score (100)'); });
    if (buyX4) buyX4.addEventListener('click', () => { if (clicker.buyUpgrade(4,500)) { updateScoreDisplay(); animatePurchase(buyX4); } else alert('Not enough score (500)'); });
    if (buyX10) buyX10.addEventListener('click', () => { if (clicker.buyUpgrade(10,1000)) { updateScoreDisplay(); animatePurchase(buyX10); } else alert('Not enough score (1000)'); });
    if (buyAutoclicker) buyAutoclicker.addEventListener('click', () => { if (clicker.buyAutoclicker(2000)) { updateScoreDisplay(); animatePurchase(buyAutoclicker); } else alert('Not enough score (2000)'); });
    if (resetUpgradesBtn) resetUpgradesBtn.addEventListener('click', () => { if (clicker.resetUpgrades(5000)) { updateScoreDisplay(); animatePurchase(resetUpgradesBtn); } else alert('Not enough score (5000)'); });

    // Initialize the score display
    updateScoreDisplay();
});