import { notificationClient } from '@/lib/api/apolloConfig';
import {
  deleteProviderNotificationsMutation,
  getProviderNotificationsQuery,
  unreadProviderNotifications,
} from '@/lib/api/graphqlQueries/providerNotificationGql';
import { Notification } from '@/lib/models/notifications';

export const fetchNotifications = async () => {
  try {
    const res = await notificationClient.query({
      query: getProviderNotificationsQuery,
    });

    if (res.data) {
      return {
        notifications: res.data.getProviderNotifications as Notification[],
      };
    } else {
      return {
        error: null,
      };
    }
  } catch (error) {
    return {
      error: error,
    };
  }
};

export const unreadNotifications = async (notificationIds: number[]) => {
  try {
    const res = await notificationClient.mutate({
      mutation: unreadProviderNotifications,
      variables: {
        notificationIds: notificationIds,
      },
    });

    if (res.data) {
      return {
        success: res.data.unreadProviderNotifications,
      };
    } else {
      return {
        error: null,
      };
    }
  } catch (error) {
    return {
      error: error,
    };
  }
};

export const deleteNotifications = async (notificationIds: number[]) => {
  try {
    const res = await notificationClient.mutate({
      mutation: deleteProviderNotificationsMutation,
      variables: {
        notificationIds: notificationIds,
      },
    });

    if (res.data) {
      return {
        success: res.data.deleteProviderNotificationsMutation,
      };
    } else {
      return {
        error: null,
      };
    }
  } catch (error) {
    return {
      error: error,
    };
  }
};
