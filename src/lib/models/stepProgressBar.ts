export interface StepProgressBarProps {
  steps: string[];
  currentStep: number;
  filledStep: number;
  onChangeStep: (ind: number) => void;
}
