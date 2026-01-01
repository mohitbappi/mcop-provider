import { EduResourceTypes } from '@/utils/enums';
import { Option } from './dropdown';

export interface EduResourceStateModel {
  currentTab: EduResourceTypes;
  selectedTags: string[];
  addResourceInitialState: AddResourceStateModel;
  isLoading: boolean;
  offset: number;
  limit: number;
  totalCount: number;
  tags: string[];
  searchTags: Option[];
  resourceListingData: ResourceListingData[];
  tagsLoading: boolean;
  searchVal: string;
  updateLoading: boolean;
  isArchivedDone: boolean;
  isUnarchivedDone: boolean;
  isDeleteDone: boolean;
  resourceFile: string | null;
  isAddLoading: boolean;
  isResourceCreated: boolean;
  resourceDetails?: ResourceListingData | null;
}
export interface AddResourceStateModel {
  author: string;
  title: string;
  description: string;
  url: string;
  category: string;
  type: string;
  is_featured: boolean;
}

export interface GuidesStateModel {
  author: string;
  title: string;
  url: string;
  type: string;
  is_featured: boolean;
}

export interface FaqStateModel {
  description: string;
  title: string;
  type: string;
}

export interface ResourceListingData {
  title: string;
  id: number;
  content: string;
  thumbnail?: string;
  url?: string;
  author?: string;
  myArticle?: boolean;
  date?: string;
  uploadedBy?: number;
  tags?: string[];
  showActionButton?: boolean;
}
