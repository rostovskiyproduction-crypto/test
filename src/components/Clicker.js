export default class Clicker {
    constructor() {
        this.score = 0;
        this.clickValue = 1;
        this.autoclickers = 0;
        this.autoclickerIntervalId = null;
    }

    incrementScore() {
        this.score += this.clickValue;
        this.updateDisplay();
    }

    resetScore() {
        this.score = 0;
        this.updateDisplay();
    }

    getScore() {
        return this.score;
    }

    getClickValue() {
        return this.clickValue;
    }

    buyUpgrade(factor, cost) {
        if (this.score < cost)
            return false;
        this.score -= cost;
        this.clickValue *= factor;
        this.updateDisplay();
        return true;
    }

    buyAutoclicker(cost) {
        if (this.score < cost)
            return false;
        this.score -= cost;
        this.autoclickers += 1;
        if (this.autoclickerIntervalId === null) {
            this.autoclickerIntervalId = setInterval(() => {
                this.score += this.autoclickers;
                this.updateDisplay();
            }, 1000);
        }
        this.updateDisplay();
        return true;
    }

    getAutoclickersCount() {
        return this.autoclickers;
    }

    resetUpgrades(cost) {
        if (this.score < cost)
            return false;
        this.score -= cost;
        this.clickValue = 1;
        this.autoclickers = 0;
        if (this.autoclickerIntervalId !== null) {
            clearInterval(this.autoclickerIntervalId);
            this.autoclickerIntervalId = null;
        }
        this.updateDisplay();
        return true;
    }

    updateDisplay() {
        const scoreDisplay = document.getElementById('score');
        if (scoreDisplay) {
            scoreDisplay.innerText = `Score: ${this.score}`;
        }
    }
}
