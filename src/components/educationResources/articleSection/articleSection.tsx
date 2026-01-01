import React from 'react';
import { ArticleCard } from './articleCard';
import { ResourceListingData } from '@/lib/models/eduResourceStateModel';
import { useTranslations } from 'next-intl';

interface ArticleSectionProps {
  title: string;
  articles: ResourceListingData[];
  showActionButton: boolean;
}

export const ArticleSection: React.FC<ArticleSectionProps> = ({
  title,
  articles,
  showActionButton = false
}) => {
  const t = useTranslations();
  return (
    <div className='flex flex-col rounded-2xl h-full flex-1 mb-4'>
      <span className='font-exo2 text-textPrimary-100 font-semibold mb-4 text-xl'>
        {title}
      </span>
      {articles?.length > 0 ? (
        <div className='grid gap-6 grid-cols-1 mx:grid-cols-3 sm:grid-cols-2'>
          {articles.map((article, index) => (
            <ArticleCard
              key={index}
              showActionButton={showActionButton}
              {...article}
            />
          ))}
        </div>
      ) : (
        <span className='font-semibold text-base text-textSecondary-100'>
          {t('noMatchesFoundSection')}
        </span>
      )}
    </div>
  );
};
