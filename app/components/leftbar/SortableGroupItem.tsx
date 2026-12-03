'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export interface TicketGroup {
  id: number;
  slug: string;
  title: string;
  description?: string;
}

export function SortableGroupItem({ group }: { group: TicketGroup }) {
  const router = useRouter();
  const wasDraggingRef = useRef(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: group.id });

  useEffect(() => {
    if (isDragging) {
      wasDraggingRef.current = true;
    } else if (wasDraggingRef.current) {
      const timer = setTimeout(() => {
        wasDraggingRef.current = false;
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isDragging]);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 50 : 'auto',
    position: 'relative' as const,
  };

  const handleClick = () => {
    if (isDragging || wasDraggingRef.current) return;
    router.push(`/ticketgrp/${group.slug}`);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={handleClick}
      className="flex gap-3 w-full p-3 bg-gray-100 hover:bg-white border-b border-gray-200 select-none cursor-grab active:cursor-grabbing"
    >
      <div className='flex items-center align-middle'>
        <svg xmlns={"http://www.w3.org/2000/svg"} className={"icon"} style={{"verticalAlign": "middle", "fill": "currentcolor", "overflowX": "hidden", "overflowY": "hidden"}} version={"1.1"} viewBox={"0 0 1024 1024"} width={"1em"} height={"1em"} aria-hidden={"true"} focusable={"false"}>
         <path d={"M362.24 298.24a64 64 0 1 0 0-128 64 64 0 0 0 0 128z m0 277.312a64 64 0 1 0 0-128 64 64 0 0 0 0 128z m64 213.376a64 64 0 1 1-128 0 64 64 0 0 1 128 0z m234.688-490.688a64 64 0 1 0 0-128 64 64 0 0 0 0 128z m64 213.312a64 64 0 1 1-128 0 64 64 0 0 1 128 0z m-64 341.376a64 64 0 1 0 0-128 64 64 0 0 0 0 128z"} fill={"#1A202E"} />
        </svg>
      </div>
      <div className='flex flex-col'>
        <p className="font-bold text-gray-700">{group.title}</p>
        {group.description && (
          <span className="font-light text-sm text-gray-400">
            {group.description}
          </span>
        )}
      </div>
    </div>
  );
}