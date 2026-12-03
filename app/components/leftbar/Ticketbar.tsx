'use client';

import { useEffect, useState } from 'react';
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import api from '../../lib/api';
import { SortableGroupItem } from './SortableGroupItem';
import NewGroup from './NewGoup';


export interface TicketGroup {
  id: number;
  slug: string;
  title: string;
  description?: string;
}

export default function Ticketbar() {
  const [groups, setGroups] = useState<TicketGroup[]>([]);
  const [loading, setLoading] = useState(true);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    })
  );

  useEffect(() => {
    api.get('/ticketgrp/all')
      .then((res) => setGroups(res.data))
      .finally(() => setLoading(false));
  }, []);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = groups.findIndex((g) => g.id === active.id);
      const newIndex = groups.findIndex((g) => g.id === over.id);

      const reordered = arrayMove(groups, oldIndex, newIndex);
      setGroups(reordered);

      try {
        const payload = reordered.map((item, index) => ({
          id: item.id,
          position: index,
        }));
        await api.post('/ticketgrp/reorder', { items: payload });
      } catch (error) {
        console.error('Failed to save order:', error);
      }
    }
  };

  return (
    <div className="hidden lg:flex lg:flex-col bg-gray-100 border-r border-gray-300 lg:w-90 lg:ps-20 h-full overflow-hidden">
      <h1 className="text-xl font-bold p-3 border-b border-gray-200 shrink-0">Ticket</h1>

      <div className="flex flex-col flex-1 min-h-0 overflow-y-auto">
       

        {!loading && (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis, restrictToParentElement]}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={groups.map((g) => g.id)}
              strategy={verticalListSortingStrategy}
            >
              {groups.map((group) => (
                <SortableGroupItem key={group.id} group={group} />
              ))}
            </SortableContext>
          </DndContext>
        )}

        <NewGroup onGroupCreated={(newGroup) => setGroups((prev) => [...prev, newGroup])} />
      </div>
    </div>
  );
}