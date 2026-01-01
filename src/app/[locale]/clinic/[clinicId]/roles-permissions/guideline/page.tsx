'use client';
import { Container, Paper, Typography } from '@mui/material';
import { exclaimationIcon } from '../../../../../../../public/assets/images';
import Image from 'next/image';
import { CommonHeader } from '@/components/commonHeader';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { ROLES_PERMISSION_DATA } from '@/utils/constants';

const RolesAndPermissionsGuidelinePagePage = () => {
  const t = useTranslations();
  const router = useRouter();
  return (
    <div className='flex flex-col w-full'>
      <CommonHeader
        hasBack
        title={t('guidelines')}
        paddingHorizontal='px-7'
        onBackClick={() => router.back()}
      />
      <Container>
        <div className='mt-8'>
          <Typography
            variant='h4'
            className='font-semibold mb-4'
          ></Typography>
          <Paper
            elevation={3}
            className='p-4 mb-4'
          >
            <div className='bg-blue-50 p-4 rounded mb-6'>
              <Typography>
                <strong className='block'>
                  <Image
                    src={exclaimationIcon}
                    alt='exclaimationIcon'
                  />{' '}
                  Important:
                </strong>{' '}
                Before modifying roles and granting access to any clinic or
                patient information, please review the permission list to
                understand the levels of access you will be providing to the
                user.
              </Typography>
            </div>
            <div>
              <div className='flex pb-8 border-solid border-borderColor border-t-0 border-l-0 border-r-0 border-b-[1px]'>
                <span className='font-bold w-[330px]'>Roles</span>
                <span className='font-bold'>Permission</span>
              </div>
              {ROLES_PERMISSION_DATA.map((roleItem, index) => (
                <div
                  key={index}
                  className='mb-6 flex pt-8'
                >
                  <Typography className='font-exo2 mb-2 w-[280px]'>
                    {roleItem.role}
                  </Typography>
                  <ul className='list-disc ml-6 mt-0'>
                    {roleItem.permissions.map((permission, idx) => (
                      <li key={idx}>
                        <Typography>{permission}</Typography>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Paper>
        </div>
      </Container>
    </div>
  );
};

export default RolesAndPermissionsGuidelinePagePage;
