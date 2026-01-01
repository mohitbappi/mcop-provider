'use client';

import { useTranslations } from 'next-intl';
import {
  ArticleFormDataType,
  articleResourceSchema,
} from '../resourceForms/validationSchema/schema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { InputField } from '@/components/inputField';
import { Dropdown } from '@/components/dropdown';
import { Option, ValuesType } from '@/lib/models/dropdown';
import { CustomDropdown } from '@/components/customDropdown';
import { Checkbox } from '@/components/checkbox';
import { UploadFile } from '@/components/uploadFile';
import { StoreType } from '@/lib/redux/store';
import {
  EduResourceStateModel,
  ResourceListingData,
} from '@/lib/models/eduResourceStateModel';
import {
  onAddResource,
  onCreateTag,
  onUpdateResource,
} from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { DEFAULT_ARTICLE_TAGS, DEFAULT_CLINIC_NAME } from '@/utils/constants';
import { FormButton } from '../../formButton';
import { EduResourceTypes } from '@/utils/enums';
import { GlobalStateModel } from '@/lib/models/globalStateModel';

interface ArticleFormProps {
  onSearchTags: any;
  resourceData?: ResourceListingData | null;
  isEdit?: boolean;
  onCancel: () => void;
}

export const ArticleForm = (props: ArticleFormProps) => {
  const { onSearchTags, resourceData, isEdit = false, onCancel } = props;
  const defaultTags = DEFAULT_ARTICLE_TAGS;
  const t = useTranslations();
  const dispatch = useDispatch();
  const [isFeatured, setIsFeatured] = useState(true);
  const [id, setId] = useState(0);

  const {
    searchTags = [],
    isAddLoading,
    currentTab,
  } = useSelector<StoreType, EduResourceStateModel>(
    (state) => state.eduResourcesReducer,
  );
  const { userData } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );
  const [formSelectedTags, setFormSelectedTags] = useState<Option[]>([]);

  useEffect(() => {
    setValue('postedBy', userData?.fullName ?? '');
  }, []);

  useEffect(() => {
    if (isEdit) {
      const {
        author = '',
        content = '',
        title = '',
        tags = [],
        myArticle = false,
        id = 0,
        url = '',
      } = resourceData || {};

      setValue('postedBy', author);
      setValue('description', content);
      setValue('title', title);
      setValue('tags', tags?.map((e) => ({ id: e, label: e })) ?? []);
      setValue(
        'category',
        currentTab === EduResourceTypes.preOp
          ? [{ id: 'PREOP', label: t('preOp') }]
          : [{ id: 'POSTOP', label: t('postOp') }],
      );
      setValue('files', url);
      setIsFeatured(myArticle);
      setFormSelectedTags(tags?.map((e) => ({ id: e, label: e })) ?? []);
      setId(id);
    }
  }, [resourceData, isEdit]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    getValues,
  } = useForm<ArticleFormDataType>({
    resolver: zodResolver(articleResourceSchema),
  });

  const onSubmit = (credentials: ArticleFormDataType) => {
    if (credentials) {
      const { postedBy, files, title, description, tags, category } =
        credentials || {};

      const tagsData = tags.map((e) => e?.id);
      const payload = {
        author: postedBy,
        category: category[0]?.id,
        description,
        title,
        type: 'STATIC',
        url: files,
        is_featured: isFeatured,
      };

      if (isEdit) {
        dispatch(
          onUpdateResource({
            contentId: id,
            payload,
            tags: tagsData,
          }),
        );
      } else {
        dispatch(
          onAddResource({
            payload,
            tags: tagsData,
          }),
        );
      }
    }
  };

  const handleTagClick = (tag: string) => {
    if (tag) {
      dispatch(onCreateTag(tag));
    }
  };

  useEffect(() => {
    if (!isFeatured) {
      setValue('postedBy', DEFAULT_CLINIC_NAME);
    } else {
      setValue('postedBy', userData?.fullName ?? '');
    }
  }, [isFeatured]);

  return (
    <div className='flex flex-col h-full pr-4 overflow-y-auto'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='flex flex-col'
      >
        <div className='flex flex-col my-7'>
          <div className='flex justify-between xs:flex-wrap'>
            <div className='flex flex-col mb-4'>
              <InputField<ArticleFormDataType>
                label={t('postedBy')}
                onChange={(val: string) => {}}
                value={watch('postedBy')}
                maxLength={40}
                register={register}
                errorMsg={t(errors?.postedBy?.message)}
                name='postedBy'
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
            <CustomDropdown
              label={t('selectArticleCategory')}
              defaultValues={getValues().category}
              options={[
                { id: 'PREOP', label: t('preOp') },
                { id: 'POSTOP', label: t('postOp') },
                { id: 'BOTH', label: t('both') },
              ]}
              onSelectOption={(value: Option[]) => {
                setValue('category', value, {
                  shouldValidate: true,
                });
              }}
              width='w-[21.25rem]'
              height='h-16'
              placeholderColor='text-textPrimary-100/50'
              errorMsg={t(errors?.category?.message)}
            />
          </div>
          <div className='mt-6' />
          <InputField<ArticleFormDataType>
            label={t('titleOfTheArticle')}
            onChange={(val: string) => {}}
            value={watch('title')}
            name='title'
            register={register}
            errorMsg={t(errors?.title?.message)}
            size='medium'
            maxLength={100}
          />
          <div className='flex flex-col mt-6 mb-6'>
            <InputField<ArticleFormDataType>
              label={t('description')}
              onChange={(val: string) => {}}
              value={watch('description')}
              multiline
              name='description'
              register={register}
              maxLength={500}
              errorMsg={t(errors?.description?.message)}
              size='medium'
            />
            <span className='font-normal text-base text-textPrimary-100/50 mt-1'>
              {`${(getValues().description ?? '').length}/500`}
            </span>
          </div>
          <Dropdown
            placeholder={
              formSelectedTags?.length > 0 ? '' : t('addTagsForContent')
            }
            multiple
            hasSearch
            onSelectOption={(value: ValuesType) => {
              setFormSelectedTags(value as Option[]);
              setValue('tags', (value ?? []) as any[], {
                shouldValidate: true,
              });
            }}
            label={formSelectedTags?.length > 0 ? t('tags') : ''}
            onSearch={onSearchTags}
            options={searchTags}
            selectedValues={formSelectedTags}
            onHitEnter={(val) => {
              setFormSelectedTags([
                ...formSelectedTags,
                { id: val, label: val },
              ]);
              setValue(
                'tags',
                [...formSelectedTags, { id: val, label: val }] as any[],
                {
                  shouldValidate: true,
                },
              );
              handleTagClick(val);
            }}
            limitTags={10}
            errorMsg={t(errors?.tags?.message)}
            hasArrow={false}
          />
          <div className='flex pt-1 space-x-1'>
            <span className='font-exo2 font-normal text-xs text-textSecondary-100 pl-1'>
              {t('defaultTags')}
            </span>
            {defaultTags.map((tag) => (
              <div
                onClick={() => {
                  if (formSelectedTags.findIndex((e) => e.id === tag) === -1) {
                    setFormSelectedTags([
                      ...formSelectedTags,
                      { id: tag, label: tag },
                    ]);
                    setValue(
                      'tags',
                      [...formSelectedTags, { id: tag, label: tag }] as any[],
                      {
                        shouldValidate: true,
                      },
                    );
                  }
                }}
                className={`w-auto p-2 h-5 rounded-full flex items-center border-solid border-[1px] cursor-pointer border-borderColor bg-textSecondary-100/10 text-textPrimary-100'
              }`}
              >
                <span className='font-exo2 text-xs font-normal'>{tag}</span>
              </div>
            ))}
          </div>
          {!isEdit && (
            <>
              <div className='mt-6' />
              <UploadFile
                title={t('dragAndDropFiles')}
                fileType={'pdf'}
                errorMsg={t(errors?.files?.message)}
                type={
                  getValues().category?.[0]?.id === 'PREOP'
                    ? EduResourceTypes.preOp
                    : EduResourceTypes.postOp
                }
                onUploadFile={(path) =>
                  setValue('files', path, {
                    shouldValidate: true,
                  })
                }
              />
            </>
          )}
        </div>
        <FormButton
          isLoading={isAddLoading}
          onCancel={onCancel}
          submitLabel={isEdit ? 'saveChanges' : 'upload'}
        />
      </form>
    </div>
  );
};
