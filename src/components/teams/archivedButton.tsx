import { log } from "console"
import { Button } from "../button"
import Image from 'next/image';
import { archive } from "../../../public/assets/images"
import { useTranslations } from "next-intl";
import { useRouter, useSearchParams } from "next/navigation";

export const ArchivedButton = ({}) => {
    const t = useTranslations();
    const router = useRouter();
    const searchParams = useSearchParams();

    const navigationArchivedView = () => {
        const params = new URLSearchParams(searchParams);
        params.set('is_archived', 'true');
    
        router.push(`/en/clinic/1/teams?${params.toString()}`);
    };

    return (
    <Button 
        variant='outlined'
        className='bg-white border-none rounded-lg py-[17px] px-[16px]'
        textColor='text-blue-100'
        label={t('viewArchivedPatients')}
        onClick={navigationArchivedView}
        startIcon={
            <Image
              src={archive}
              alt='archive'
            />
          }
    ></Button>
    )
}