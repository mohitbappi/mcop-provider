import React, { useState, useCallback, useRef } from 'react';
import { useDrag, useDrop, DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { FaqsSection } from '../educationResources/faqsSection/faqsSection';
import { onReorderContent } from '@/lib/redux/eduResourcesSlice/eduResourcesSlice';
import { useDispatch, useSelector } from 'react-redux';
import { StoreType } from '@/lib/redux/store';
import { GlobalStateModel } from '@/lib/models/globalStateModel';
import { hasPermissions } from '@/utils/helpers';
import { ResourceListingData } from '@/lib/models/eduResourceStateModel';

interface DraggableItemProps {
  item: ResourceListingData;
  index: number;
  moveItem: (dragIndex: number, hoverIndex: number) => void;
  selectedIndex: number | null;
  setSelectedIndex: (index: number | null) => void;
  hasReorderPermission: boolean;
  showActionButtons: boolean;
}

const DraggableItem: React.FC<DraggableItemProps> = ({
  item,
  index,
  moveItem,
  selectedIndex,
  setSelectedIndex,
  hasReorderPermission,
  showActionButtons
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const [, drop] = useDrop({
    accept: 'ITEM',
    hover: (draggedItem: { index: number }) => {
      if (!ref.current || !hasReorderPermission) return;

      const dragIndex = draggedItem.index;
      const hoverIndex = index;

      if (dragIndex !== hoverIndex) {
        moveItem(dragIndex, hoverIndex);
        draggedItem.index = hoverIndex;
      }
    },
  });

  const [{ isDragging }, drag] = useDrag({
    type: 'ITEM',
    item: { index },
    canDrag: hasReorderPermission,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  drag(drop(ref));

  return (
    <div
      ref={ref}
      className={`w-full ${isDragging ? 'opacity-50' : 'opacity-100'} mb-6`}
    >
      {isDragging ? (
        <div className='border-dashed border-[2px] rounded-[10px] border-blue-100/40 bg-blue-100/10 flex items-center justify-center h-[88px]'>
          <span className='font-semibold text-base text-blue-100/70'>{`List item ${index + 1}`}</span>
        </div>
      ) : (
        <FaqsSection
          id={item.id}
          ind={index}
          title={item.title}
          content={item.content}
          isDragging={isDragging}
          selectedIndex={selectedIndex}
          setSelectedIndex={setSelectedIndex}
          isSelected={selectedIndex === index}
          showActionButtons={showActionButtons}
        />
      )}
    </div>
  );
};

const DualAxisSortableList: React.FC<{ item: ResourceListingData[] }> = ({ item }) => {
  const [items, setItems] = useState(item);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dispatch = useDispatch();

  const { userData, rolesConfig } = useSelector<StoreType, GlobalStateModel>(
    (state) => state.globalReducer,
  );

  const swapItems = (array: ResourceListingData[], index1: number, index2: number) => {
    const newArray = [...array];
    [newArray[index1], newArray[index2]] = [newArray[index2], newArray[index1]];
    return newArray;
  };

  const moveItem = useCallback(
    (dragIndex: number, hoverIndex: number) => {
      const updatedItems = swapItems(items, dragIndex, hoverIndex);
      setItems(updatedItems);
      dispatch(
        onReorderContent({
          fromContent: items[dragIndex].id,
          toContent: items[hoverIndex].id,
        }),
      );
    },
    [items, dispatch],
  );

  const splitIndex = Math.ceil(items.length / 2);

  const canReorder = hasPermissions(userData?.role, 'reorderFaqItems', rolesConfig)
  const manageOwn = hasPermissions(userData?.role, 'manageOwnER', rolesConfig)

  return (
    <DndProvider backend={HTML5Backend}>
      <div className='grid grid-cols-1 sm:grid-cols-2 p-[10px] xs:gap-0 gap-4'>
        <div className='flex flex-col'>
          {items.slice(0, splitIndex).map((item: ResourceListingData, index: number) => {
            return <DraggableItem
              key={item.id}
              item={item}
              index={index}
              moveItem={moveItem}
              selectedIndex={selectedIndex}
              setSelectedIndex={setSelectedIndex}
              hasReorderPermission={canReorder}
              showActionButtons={manageOwn && userData?.pId == item.uploadedBy}
            />
})}
        </div>
        <div className='flex flex-col'>
          {items.slice(splitIndex).map((item: ResourceListingData, index: number) => (
            <DraggableItem
              key={item.id}
              item={item}
              index={index + splitIndex}
              moveItem={moveItem}
              selectedIndex={selectedIndex}
              setSelectedIndex={setSelectedIndex}
              hasReorderPermission={canReorder}
              showActionButtons={manageOwn && userData?.pId == item.uploadedBy}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
};

export default DualAxisSortableList;
