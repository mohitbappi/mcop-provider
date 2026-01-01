// lib/api/inviteProvider.ts
import { providerClient } from '@/lib/api/apolloConfig';
import { reInviteProvider } from '@/lib/api/graphqlQueries/teamsGql';
import {
  hideLoader,
  hideToast,
  showLoader,
  showToast,
} from '@/components/events/actions';
import { store } from '@/lib/redux/store'; // Assuming your Redux store is properly typed and set up

interface InviteProviderResponse {
  data?: {
    reInviteProvider: any; // Replace `any` with the actual type if available
  };
  error?: any;
}

function dispatchToast(message: string, type: any) {
  store.dispatch(showToast(message, type));
  // Auto-hide toast after 3 seconds
  setTimeout(() => {
    store.dispatch(hideToast());
  }, 3000);
}

export const inviteProvider = async (
  provider_id?: string,
): Promise<InviteProviderResponse> => {
  try {
    // Dispatch action to show loader
    store.dispatch(showLoader());

    if (provider_id) {
      const res = await providerClient.mutate({
        mutation: reInviteProvider,
        variables: {
          provider_id: provider_id,
        },
        fetchPolicy: 'network-only',
      });

      if (res.data) {
        // Dispatch success toast
        dispatchToast('providerReInvited', 'success');

        return {
          data: res.data.reInviteProvider,
        };
      } else {
        return {
          error: {
            message: res.errors,
          },
        };
      }
    }
  } catch (error) {
    return {
      error: error,
    };
  } finally {
    // Dispatch action to hide loader after the API call completes
    store.dispatch(hideLoader());
  }
  return {
    error: 'Missing Provider Id',
  };
};
