import { useState, useCallback } from 'react';
import { ChatRolesType } from '@/utils/enums';
import { generateClient } from 'aws-amplify/api';
import {
  GeneratedSubscription,
  SubscriptionArgs,
  SubscriptionCallbackPayload,
} from '../api/graphqlQueries/communicationGql';

export const useGqlSubscription = () => {
  const [data, setData] = useState<any>();
  const [error, setError] = useState<any>();

  const startSubscription = useCallback(
    (
      selectedRole: string,
      patientId: number | string,
      fetchMessageSubscription: GeneratedSubscription<
        SubscriptionArgs,
        SubscriptionCallbackPayload
      >,
    ) => {
      const client = generateClient({});

      const createSub = client
        .graphql({
          query: fetchMessageSubscription,
          variables:
            selectedRole !== ChatRolesType.ai
              ? {
                  user_id: patientId,
                  chat_type: selectedRole,
                }
              : { channel: patientId },
        })
        .subscribe({
          next: ({ data }: { data: any }) =>
            setData(
              selectedRole !== ChatRolesType.ai
                ? data?.onMessageAdded
                : data?.onStreamAdded,
            ),
          error: (error) => setError(error),
        });

      return () => createSub.unsubscribe();
    },
    [],
  );

  return { startSubscription, data, error };
};
