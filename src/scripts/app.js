import Clicker from '../components/Clicker.js';

document.addEventListener('DOMContentLoaded', () => {
    const clicker = new Clicker();
    const scoreDisplay = document.getElementById('score');
    const clickButton = document.getElementById('click-button');
    const resetButton = document.getElementById('reset-button');

    if (!scoreDisplay) {
        console.error('Score display element not found: #score');
        return;
    }

    function updateScoreDisplay() {
        scoreDisplay.innerText = `Score: ${clicker.getScore()}`;
    }

    if (clickButton) {
        clickButton.addEventListener('click', () => {
            clicker.incrementScore();
            updateScoreDisplay();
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

    updateScoreDisplay();
});
