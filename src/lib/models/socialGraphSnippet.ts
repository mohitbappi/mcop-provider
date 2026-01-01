export interface SnippetPopperItemsModel {
  profileImage?: SnippetProfileSelector;
  name: string;
}

export interface SnippetPopperDataModel {
  title?: string;
  items?: Array<SnippetPopperItemsModel>;
}

export interface SnippetProfileSelector {
  imageUrl: string;
  imageType: 'default' | 'PROVIDER' | 'PATIENT';
}

export interface SnippetItemModel {
  id: string;
  title?: string;
  subTitle?: string;
  profileImage?: SnippetProfileSelector;
  size?: 'sm' | 'md';
  count?: number;
  isActive?: boolean;
  isHoverDisabled?: boolean;
  popperData?: SnippetPopperDataModel;
}

export interface SocialGraphSnippetProps {
  title?: string;
  snippetData: Array<SnippetItemModel>;
  isPaginationLoading?: boolean;
  isLoading?: boolean;
  handleScrollEnd?: (id: string) => void;
}

export interface ProfileContainerProps {
  snippetItem?: SnippetItemModel;
}

export interface ProfileLabelProps {
  snippetItem?: SnippetItemModel;
}

export interface ProfileCardProps {
  snippetItem?: SnippetItemModel;
  isPaginationLoading?: boolean;
  handleScrollEnd?: (id: string) => void;
}
