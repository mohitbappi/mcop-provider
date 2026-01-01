import { useTranslations } from "next-intl";

export interface DailyPromptHeadingProps {
    promptTextSize: string;
    label: string;
}
export const DailyPromptHeading = (props: DailyPromptHeadingProps) => {
    const {promptTextSize, label} = props;
    return (
        <span
        className={`font-exo2 ${promptTextSize} font-bold text-textPrimary-100 mb-5`}
      >
        {label}
      </span>
    );
  };
  