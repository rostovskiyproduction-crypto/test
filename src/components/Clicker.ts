class Clicker {
    private score: number;
    private clickValue: number;
    private autoclickers: number;
    private autoclickerIntervalId: number | null;

    constructor() {
        this.score = 0;
        this.clickValue = 1;
        this.autoclickers = 0;
        this.autoclickerIntervalId = null;
    }

    incrementScore(): void {
        this.score += this.clickValue;
        this.updateDisplay();
    }

    resetScore(): void {
        this.score = 0;
        this.updateDisplay();
    }

    getScore(): number {
        return this.score;
    }

    getClickValue(): number {
        return this.clickValue;
    }

    buyUpgrade(factor: number, cost: number): boolean {
        if (this.score < cost) return false;
        this.score -= cost;
        this.clickValue *= factor;
        this.updateDisplay();
        return true;
    }

    buyAutoclicker(cost: number): boolean {
        if (this.score < cost) return false;
        this.score -= cost;
        this.autoclickers += 1;
        if (this.autoclickerIntervalId === null) {
            this.autoclickerIntervalId = window.setInterval(() => {
                this.score += this.autoclickers;
                this.updateDisplay();
            }, 1000) as unknown as number;
        }
        this.updateDisplay();
        return true;
    }

    getAutoclickersCount(): number {
        return this.autoclickers;
    }

    resetUpgrades(cost: number): boolean {
        if (this.score < cost) return false;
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

    private updateDisplay(): void {
        const scoreDisplay = document.getElementById('score');
        if (scoreDisplay) {
            scoreDisplay.innerText = `Score: ${this.score}`;
        }
    }
}

export default Clicker;