export interface ProfileImageContainerProps {
  width?: number;
  height?: number;
  imageUrl: string;
  textSize?: string;
  rounded?: string;
  name: string;
  imageType?: 'default' | 'PROVIDER' | 'PATIENT';
  textColor?: string;
  localImageUrl?: string;
  onClick?: () => void;
  imageAlreadyFetchedFromS3?: boolean;
  profileDecoration?: string;
}
