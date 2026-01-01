export interface SliderProps {
  value: number | number[];
  keyProp?: string | number;
  onChange: (
    event: Event,
    value: number | number[],
    activeThumb: number,
  ) => void;
  options: Array<number>;
  showPlus?: boolean;
}
