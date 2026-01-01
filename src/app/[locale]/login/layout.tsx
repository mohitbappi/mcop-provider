import Logger from '@/lib/logger';
import { ClinicProvider } from '@/lib/appHooks/useClinic';
import { autoSignIn } from 'aws-amplify/auth';

const logger = Logger.createLogger('LoginLayout');

async function getRedirectUrl(params: any) {
  try {
    const signInOutput = await autoSignIn();
    logger.log(signInOutput);
    return `/login?returnUrl=${ encodeURIComponent(`/clinic/${ params['clinicId'] }/join`) }`;
  } catch (error) {
    logger.log(error);
    return `/login`;
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {

  return (
    <div className="">
      <ClinicProvider>
        <div>{ children }</div>
      </ClinicProvider>
    </div>
  );
}
