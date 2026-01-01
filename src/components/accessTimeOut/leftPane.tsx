'use client';

import Image from 'next/image';
import {
  addTeamIcon,
  copy,
  dropdownArrow,
  email,
  icRecoveryDown,
  icRecoveryUp,
  patientIcon,
  tick,
} from '../../../public/assets/images';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { getAssignedUsers } from '@/utils/editUserUtils';
import { ProfileImageContainer } from '../profileImageContainer';
import {
  appendEllipses,
  copyToClipboard,
  getFirstLettersOfEachWord,
  openEmailClient,
} from '@/utils/helpers';
import { TreatmentStatus, Trend } from '@/utils/enums';
import {
  useIsMobile,
  useIsSmallDesktop,
  useIsTablet,
} from '@/lib/appHooks/useIsMobile';
import { useWindowSize } from '@/lib/appHooks/useWindowSize';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

export interface AssignedPatients {
  patientId: string;
  firstName: string;
  middleName: string;
  lastName: string;
  profileImage: string;
  phoneNumber: string;
  surgeryType: string;
  pod?: number;
  treatmentStatus?: string;
  trajectoryScore?: number;
  lastTrajectoryScore?: number;
}

export interface AssignedProviders {
  providerId: string;
  firstName: string;
  lastName: string;
  profileImage: string;
  email?: string;
  phoneNumber?: string;
  practice?: string;
}

export const LeftPane = () => {
  const t = useTranslations();
  const { isMobile } = useIsMobile();
  const { isTablet } = useIsTablet();
  const { isSmallDesktop } = useIsSmallDesktop();
  const { width } = useWindowSize();

  const [assignedPatients, setAssignedPatients] = useState<AssignedPatients[]>(
    [],
  );
  const [assignedProviders, setAssignedProviders] = useState<
    AssignedProviders[]
  >([]);
  const [loading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isPhysicianCollapsed, setIsPhysicianCollapsed] = useState(true);
  const [isPatientCollapsed, setIsPatientCollapsed] = useState(true);

  const { userData } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const copyClipboard = async (phoneNumber: string) => {
    const isCopied = await copyToClipboard(phoneNumber);
    setCopied(isCopied);

    setTimeout(() => {
      setCopied(false);
    }, 3000);
  };

  const providerId = userData?.userId ?? '';

  useEffect(() => {
    onFetchAssignedUsers();
  }, []);

  const onFetchAssignedUsers = async () => {
    const { patients = [], providers = [] } =
      (await getAssignedUsers(providerId.toString())) || {};

    setIsLoading(false);
    setAssignedPatients(patients);
    setAssignedProviders(providers);
  };

  const renderNoDataView = (message: string) => {
    return (
      <div className='p-4 flex items-center border-[1px] border-borderColor border-solid rounded-2xl bg-white'>
        <span className='font-normal text-sm text-textPrimary-100'>
          {message}
        </span>
      </div>
    );
  };

  return (
    <div
      className={`w-full md:w-1/3 h-screen pl-2 sm:px-6 mx:pl-[38px] pt-[34px] mx:pr-2 ${isMobile || isTablet || isSmallDesktop ? 'relative' : 'fixed'}`}
    >
      <div className='flex flex-col max-h-[400px] lg:max-h-[450px] overflow-y-scroll'>
        <div className='flex justify-between pb-0 pt-0 xs:px-4 mx:pt-4 mx:pb-4 mx:pl-4 sm:px-[124px]'>
          <div className='flex items-center'>
            <Image
              src={addTeamIcon}
              alt='addTeamIcon'
              width={24}
              height={24}
            />
            <span className='font-medium text-lg ml-3'>
              {t('youAreOnCallFor')}
            </span>
          </div>
          {(isMobile || isTablet || isSmallDesktop) && (
            <Image
              src={dropdownArrow}
              alt='toggle-arrow'
              width={24}
              height={24}
              className={`cursor-pointer md:hidden ${!isPhysicianCollapsed && 'transform rotate-180'}`}
              onClick={() => setIsPhysicianCollapsed(!isPhysicianCollapsed)}
            />
          )}
        </div>
        <div
          className={`flex flex-col mt-5 overflow-y-scroll mx:pl-0 mx:pr-[73px] sm:px-[124px] xs:px-2 transition-all duration-300 ease-in-out ${
            isPhysicianCollapsed ? 'max-h-0 overflow-hidden' : 'max-h-[330px]'
          } md:max-h-none`}
        >
          {assignedProviders.length > 0
            ? assignedProviders.map((item) => {
                const providersName: string = `${item.firstName} ${item.lastName}`;
                return (
                  <div className='flex border-solid border-borderColor group bg-white hover:bg-borderColor/30 cursor-pointer border-[1px] rounded-2xl h-[101px] mb-[9px]'>
                    <div className='pt-2 pl-2'>
                      <ProfileImageContainer
                        imageUrl={item?.profileImage}
                        name={item.firstName}
                        height={76}
                        width={76}
                      />
                    </div>

                    <div className='flex flex-col ml-6 pt-[10px] pb-[15px] pr-[14px] flex-1'>
                      <div className='flex items-center'>
                        <span className='font-semibold text-base text-textPrimary-100 mr-3'>
                          {providersName}
                        </span>
                        <span className='font-normal text-xs text-textSecondary-100/70'>
                          {item.practice}
                        </span>
                      </div>
                      <div className='flex items-center justify-between mt-1'>
                        <div className='flex items-center'>
                          <span className='font-exo2 text-sm font-normal text-textSecondary-100 mr-2'>
                            {t('mobile')}
                          </span>
                          <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
                            {item.phoneNumber}
                          </span>
                        </div>
                        <Image
                          className='cursor-pointer group-hover:visible invisible'
                          onClick={() => copyClipboard(item.phoneNumber ?? '')}
                          src={copied ? tick : copy}
                          alt='copy'
                          height={24}
                          width={24}
                        />
                      </div>
                      <div className='flex items-center justify-between flex-1 mt-1'>
                        <div className='flex items-center'>
                          <span className='font-exo2 text-sm font-normal text-textSecondary-100 mr-4'>
                            {t('email')}
                          </span>
                          <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
                            {(width >= 1440 && width <= 1690) || isMobile
                              ? appendEllipses(item.email ?? '', 20)
                              : item.email}
                          </span>
                        </div>
                        <Image
                          src={email}
                          alt='email'
                          height={24}
                          width={24}
                          className='cursor-pointer group-hover:visible invisible'
                          onClick={() => openEmailClient(email)}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            : renderNoDataView(t('noPhysiciansYet'))}
        </div>
      </div>
      <div className='bg-line-gradient h-[7px] w-full my-6 sm:my-10 mx:mt-[30px] mx:mb-[10px] md:my-[40px]' />
      <div className='flex flex-col sm:pb-[90px] mx:pb-0 max-h-[400px] lg:max-h-[450px]'>
        <div className='flex justify-between py-4 mx:pl-4 sm:px-[124px] xs:px-4'>
          <div className='flex items-center'>
            <Image
              src={patientIcon}
              alt='patientIcon'
              width={24}
              height={24}
            />
            <span className='font-medium text-lg ml-3'>
              {t('yourPatients')}
            </span>
          </div>
          {(isMobile || isTablet || isSmallDesktop) && (
            <Image
              src={dropdownArrow}
              alt='toggle-arrow'
              width={24}
              height={24}
              className={`cursor-pointer md:hidden ${!isPatientCollapsed && 'transform rotate-180'}`}
              onClick={() => setIsPatientCollapsed(!isPatientCollapsed)}
            />
          )}
        </div>
        <div
          className={`flex overflow-y-scroll flex-col mt-5 mx:pb-[280px] mx:pl-0 sm:px-[124px] xs:px-2 mx:pr-[73px] transition-all duration-300 ease-in-out ${
            isPatientCollapsed ? 'max-h-0 overflow-hidden' : 'max-h-[400px]'
          } md:max-h-none`}
        >
          {assignedPatients.length > 0
            ? assignedPatients.map((item) => {
                const patientName: string = `${item.firstName} ${item.lastName}`;
                const trend =
                  item.trajectoryScore && item.lastTrajectoryScore
                    ? item.lastTrajectoryScore < item.trajectoryScore
                      ? Trend.increase
                      : Trend.decrease
                    : undefined;
                return (
                  <div className='flex border-solid border-borderColor group bg-white hover:bg-borderColor/30 cursor-pointer border-[1px] rounded-2xl h-[101px] mb-[9px]'>
                    <div className='pt-2 pl-2'>
                      <ProfileImageContainer
                        imageUrl={item?.profileImage}
                        name={item.firstName}
                        height={76}
                        width={76}
                        imageType='PATIENT'
                      />
                    </div>

                    <div className='flex flex-col ml-6 pt-[10px] pb-[15px] pr-[14px] flex-1'>
                      <div className='flex items-center'>
                        <span className='font-semibold text-base text-textPrimary-100 mr-3'>
                          {patientName}
                        </span>
                        <span className='font-normal text-xs text-textSecondary-100/70 text-center'>
                          {getFirstLettersOfEachWord(item.surgeryType)}
                        </span>
                      </div>
                      <div className='flex items-center justify-between'>
                        <div className='flex items-center'>
                          <span className='font-exo2 text-sm font-normal text-textSecondary-100 mr-5'>
                            {t('pod')}
                          </span>
                          <span className='font-exo2 text-sm font-normal text-textPrimary-100'>
                            {item.treatmentStatus === TreatmentStatus.cancelled
                              ? t('cancelled')
                              : `${item.pod ?? '-'} days`}
                          </span>
                        </div>
                      </div>
                      <div className='flex items-center justify-between flex-1 mt-2'>
                        <div className='flex items-center flex-wrap'>
                          <span className='font-exo2 text-sm font-normal text-textSecondary-100 mr-3'>
                            {t('recoveryScore')}
                          </span>
                          <div className='flex items-center'>
                            <span className='font-exo2 text-sm font-normal text-textPrimary-100 mr-[2px]'>
                              {item.trajectoryScore
                                ? `${item.trajectoryScore}%`
                                : '-'}
                            </span>
                            {item.trajectoryScore && (
                              <Image
                                src={
                                  trend === Trend.increase
                                    ? icRecoveryUp
                                    : icRecoveryDown
                                }
                                alt='trend'
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            : renderNoDataView(t('noPatientsAssignedYet'))}
        </div>
      </div>
    </div>
  );
};
