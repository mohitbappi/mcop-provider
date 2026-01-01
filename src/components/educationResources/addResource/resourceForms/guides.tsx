'use react';

import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import {
  GuidesFormDataType,
  guidesResourceSchema,
} from '../resourceForms/validationSchema/schema';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import { Checkbox } from '@/components/checkbox';
import { InputField } from '@/components/inputField';
import { UploadFile } from '@/components/uploadFile';
import { FormButton } from '../../formButton';
import { EduResourceTypes } from '@/utils/enums';
import {
  onAddResource,
  onUpdateResource,
} from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import {
  EduResourceStateModel,
  ResourceListingData,
} from '@/lib/models/eduResourceStateModel';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { DEFAULT_CLINIC_NAME } from '@/utils/constants';

interface GuidesFormProps {
  resourceData?: ResourceListingData | null;
  isEdit?: boolean;
  onCancel: () => void;
}

export const GuidesForm = (props: GuidesFormProps) => {
  const { resourceData, onCancel, isEdit } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const [isFeatured, setIsFeatured] = useState(true);
  let { isAddLoading } = useSelector<StoreType, EduResourceStateModel>(
    (state) => state.eduResourcesReducer,
  );
  const { userData } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const [id, setId] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    setError,
  } = useForm<GuidesFormDataType>({
    resolver: zodResolver(guidesResourceSchema),
  });

  useEffect(() => {
    if (isEdit) {
      const {
        author = '',
        title = '',
        myArticle = false,
        id = 0,
        url = '',
      } = resourceData || {};

      setValue('author', author);
      setValue('title', title);
      setValue('files', url);
      setIsFeatured(myArticle);
      setId(id);
    }
  }, [resourceData, isEdit]);

  const onSubmit: SubmitHandler<GuidesFormDataType> = (credentials) => {
    if (credentials) {
      const { files, title, author } = credentials || {};

      const payload = {
        author,
        title,
        type: 'STATIC',
        url: files,
        is_featured: isFeatured,
        category: EduResourceTypes.guides,
      };

      if (isEdit) {
        dispatch(
          onUpdateResource({
            contentId: id,
            payload,
          }),
        );
      } else {
        dispatch(
          onAddResource({
            payload,
          }),
        );
      }
    }
  };

  useEffect(() => {
    if (!isFeatured) {
      setValue('author', DEFAULT_CLINIC_NAME);
    } else {
      setValue('author', userData?.fullName ?? '');
    }
  }, [isFeatured]);

  return (
    <div className='flex flex-col h-full overflow-y-auto'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col'
      >
        <div className='flex flex-col my-7'>
          <div className='flex flex-col'>
            <InputField
              label={t('postedBy')}
              onChange={(val: string) => {}}
              value={watch('author')}
              maxLength={40}
              register={register}
              errorMsg={t(errors.author?.message)}
              name='author'
              width='w-[21.25rem]'
              size='medium'
              disabled
            />
            <div className='mb-2' />
            <Checkbox
              label={t('postOnClinicBehalf')}
              onChange={(_e, val) => setIsFeatured(!val)}
              labelTextColor='text-textPrimary-100/50'
              checked={!isFeatured}
            />
          </div>
          <div className='mt-6' />
          <InputField
            label={t('titleOfTheGuide')}
            onChange={(val: string) => {}}
            value={watch('title')}
            name='title'
            register={register}
            errorMsg={t(errors.title?.message)}
            size='medium'
            maxLength={100}
          />
          {!isEdit && (
            <>
              <div className='mt-6' />
              <UploadFile
                title={t('dragAndDropVideo')}
                fileType={'video'}
                type={EduResourceTypes.guides}
                errorMsg={t(errors.files?.message)}
                onUploadFile={(path) =>
                  setValue('files', path, {
                    shouldValidate: true,
                  })
                }
                onSetError={() =>
                  setError('files', { message: 'fileSizeCannotExceed' })
                }
              />
            </>
          )}
          <FormButton
            isLoading={isAddLoading}
            onCancel={onCancel}
            submitLabel={isEdit ? 'saveChanges' : 'upload'}
          />
        </div>
      </form>
    </div>
  );
};
