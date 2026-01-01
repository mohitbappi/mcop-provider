import { openClient } from '@/lib/api/apolloConfig';
import { validateProviderInvitationMutation } from '@/lib/api/graphqlQueries/onboardingGql';
import { getValidateUserCodeParser } from '@/lib/redux/onboardingSlice/parser';

export const validateUserInvitation = async (inviteCode: string) => {
  try {
    const res = await openClient.mutate({
      mutation: validateProviderInvitationMutation,
      variables: {
        invite_code: inviteCode,
      },
      fetchPolicy: 'network-only',
    });

    if (res.data) {
      const { apiToken, provider, secretUrl } = getValidateUserCodeParser(
        res.data?.validateProviderInvitation,
      );

      return {
        apiToken,
        firstName: provider.firstName,
        lastName: provider.lastName,
        role: provider.role,
        inviteCode,
        secretUrl,
        bio: provider.bio,
        email: provider.email,
      };
    } else {
      return {
        apiToken: '',
        firstName: '',
        lastName: '',
        role: '',
        inviteCode: '',
        secretUrl: '',
        bio: '',
        email: '',
      };
    }
  } catch (error) {
    throw error;
  }
};

export const pushProfilePhotoToS3 = async (
  presignedUrl: string,
  profileImage: File | null,
) => {
  const myHeaders = new Headers({ 'Content-Type': 'image/*' });

  const response = await fetch(presignedUrl, {
    method: 'PUT',
    headers: myHeaders,
    body: profileImage,
  });
};
