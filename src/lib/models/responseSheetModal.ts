import { SheetData } from './aiChatHistoryResponse';

export interface ResponseSheetModalProps {
  userName: string;
  responseSheetData: SheetData;
}

export interface ResponseList {
  title: string;
  content: any;
}
