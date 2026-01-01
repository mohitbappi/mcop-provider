'use client';

import { useTranslations } from 'next-intl';
import {
  FaqFormDataType,
  faqsResourceSchema,
} from '../resourceForms/validationSchema/schema';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch } from 'react-redux';
import React, { useEffect, useState } from 'react';
import { InputField } from '@/components/inputField';
import { FormButton } from '../../formButton';
import { useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import {
  EduResourceStateModel,
  ResourceListingData,
} from '@/lib/models/eduResourceStateModel';
import {
  onAddResource,
  onUpdateResource,
} from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { EduResourceTypes } from '@/utils/enums';

interface FaqsFormProps {
  resourceData?: ResourceListingData | null;
  isEdit?: boolean;
  onCancel: () => void;
}

export const FaqsForm = (props: FaqsFormProps) => {
  const { resourceData, onCancel, isEdit } = props || {};
  const t = useTranslations();
  const dispatch = useDispatch();
  const { isAddLoading } = useSelector<StoreType, EduResourceStateModel>(
    (state) => state.eduResourcesReducer,
  );
  const [id, setId] = useState(0);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    getValues,
  } = useForm<FaqFormDataType>({
    resolver: zodResolver(faqsResourceSchema),
  });

  useEffect(() => {
    if (isEdit) {
      const { id = 0, title = '', content = '' } = resourceData || {};

      setValue('title', title);
      setValue('description', content);
      setId(id);
    }
  }, [resourceData, isEdit]);

  const onSubmit: SubmitHandler<FaqFormDataType> = (
    credentials: FaqFormDataType,
  ) => {
    if (credentials) {
      const { description, title } = credentials || {};

      const payload = {
        description,
        title,
        type: 'STATIC',
        category: EduResourceTypes.faqs,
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

  return (
    <div className='flex flex-col justify-between pb-6'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col'
      >
        <div className='flex flex-col my-7'>
          <InputField
            label={t('question')}
            onChange={(val: string) => {}}
            value={watch('title')}
            name='title'
            register={register}
            errorMsg={t(errors.title?.message)}
            size='medium'
            maxLength={100}
          />
          <div className='mt-6' />
          <div className='flex flex-col'>
            <InputField
              label={t('detailedAnswerToQuestion')}
              onChange={(val: string) => {}}
              value={watch('description')}
              multiline
              name='description'
              register={register}
              maxLength={500}
              errorMsg={t(errors.description?.message)}
              size='medium'
            />
            <span className='font-normal text-base text-textPrimary-100/50 mt-1'>
              {`${(getValues().description ?? '').length}/500`}
            </span>
          </div>
        </div>
        <FormButton
          isLoading={isAddLoading}
          submitLabel={isEdit ? 'saveChanges' : 'add'}
          onCancel={onCancel}
        />
      </form>
    </div>
  );
};
