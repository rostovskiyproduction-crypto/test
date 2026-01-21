export interface GameState {
    score: number;
    highScore: number;
}

export interface ClickerProps {
    onClick: () => void;
    score: number;
}