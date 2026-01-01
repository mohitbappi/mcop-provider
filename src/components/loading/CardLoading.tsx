import { Skeleton } from '@mui/material';

interface CardLoadingProps {
  cardCount: number;
  orientation?: 'vertical' | 'horizontal' | 'grid';
  footer?: boolean;
  header?: boolean;
  maxCountPerRow?: number;
}

interface HeaderFooterProps {
  show: boolean;
}

interface CardGridProps {
  cardCount: number;
  maxCountPerRow: number;
}

interface CardListProps {
  cardCount: number;
  orientation: 'vertical' | 'horizontal';
}

function Header({ show }: HeaderFooterProps) {
  return show ? (
    <div className='flex justify-between mb-4'>
      <Skeleton className='h-[60px] w-[400px]' />
    </div>
  ) : null;
}

function Footer({ show }: HeaderFooterProps) {
  return show ? <Skeleton className='h-4 w-full mt-4' /> : null;
}

function Card() {
  return (
    <div className='flex flex-col space-y-3'>
      <Skeleton className='h-[150px] w-full rounded-xl' />
      <Skeleton className='h-4 w-full' />
    </div>
  );
}

function CardGrid({ cardCount, maxCountPerRow }: CardGridProps) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-${maxCountPerRow} gap-4 mt-4`}
    >
      {Array.from({ length: cardCount }).map((_, i) => (
        <Card key={i} />
      ))}
    </div>
  );
}

function CardList({ cardCount, orientation }: CardListProps) {
  return (
    <div
      className={`w-full flex ${orientation === 'horizontal' ? 'flex-row flex-wrap space-x-4' : 'flex-col space-y-4 mt-4'}`}
    >
      {Array.from({ length: cardCount }).map((_, i) => (
        <Card key={i} />
      ))}
    </div>
  );
}

export default function CardLoading(props: CardLoadingProps) {
  const {
    cardCount,
    orientation = 'vertical',
    footer = false,
    header = false,
    maxCountPerRow = 3,
  } = props;

  if (cardCount === 1) {
    return (
      <div className='w-full'>
        <Header show={header} />
        <Card />
        <Footer show={footer} />
      </div>
    );
  }

  if (cardCount === 2) {
    return (
      <div className='w-full'>
        <Header show={header} />
        <CardList
          cardCount={cardCount}
          orientation={orientation as 'vertical' | 'horizontal'}
        />
        <Footer show={footer} />
      </div>
    );
  }

  if (cardCount === 3) {
    return (
      <div className='w-full'>
        <Header show={header} />
        <CardList
          cardCount={1}
          orientation='vertical'
        />
        <CardList
          cardCount={2}
          orientation={orientation as 'vertical' | 'horizontal'}
        />
        <Footer show={footer} />
      </div>
    );
  }

  if (cardCount > 3 && cardCount <= 5 && orientation !== 'grid') {
    return (
      <div className='w-full'>
        <Header show={header} />
        <CardList
          cardCount={cardCount}
          orientation={orientation as 'vertical' | 'horizontal'}
        />
        <Footer show={footer} />
      </div>
    );
  }

  if (orientation === 'grid' || cardCount > 5) {
    return (
      <div className='w-full'>
        <Header show={header} />
        <CardGrid
          cardCount={cardCount}
          maxCountPerRow={maxCountPerRow}
        />
        <Footer show={footer} />
      </div>
    );
  }

  return null;
}
