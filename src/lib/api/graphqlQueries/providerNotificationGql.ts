import { gql } from '@apollo/client';

export const getProviderNotificationsQuery = gql`
  query providerNotifications {
    getProviderNotifications {
      id
      provider_id
      notifType: notif_type
      title
      message
      isRead: is_read
      timestamp
      metaData: meta_data
      userInfo: user_info
    }
  }
`;

export const unreadProviderNotifications = gql`
  mutation unreadProviderNotifications($notificationIds: [Int]!) {
    unreadProviderNotifications(notification_ids: $notificationIds)
  }
`;

export const deleteProviderNotificationsMutation = gql`
  mutation deleteNotification($notificationIds: [Int]!) {
    deleteProviderNotifications(notification_ids: $notificationIds)
  }
`;
