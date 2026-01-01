export interface Notification {
  id: number;
  metaData: object;
  userInfo: object;
  title: string;
  message: string;
  createdAt: number;
  notifType: string;
  isRead: boolean;
  actionTitle?: 'View';
  actionLink?: '#';
}
