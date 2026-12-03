'use client';

import Link from 'next/link';

export type TicketStatus = 'open' | 'pending' | 'resolved' | 'closed';

export interface Ticket {
  id: number;
  subject: string;
  slug: string;
  status: TicketStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  handled_by: 'ai' | 'human';
  is_starred: boolean;
  created_at: string;
}

export interface TicketGroupDetails {
  id: number;
  title: string;
  slug: string;
  description?: string;
  tickets: Ticket[];
}

interface TicketgrpTicketsProps {
  group: TicketGroupDetails;
}

type ColumnKey = 'urgent' | TicketStatus;

interface BoardColumn {
  key: ColumnKey;
  label: string;
  badgeClass: string;
  headerClass: string;
  tickets: Ticket[];
}

export default function TicketgrpTickets({ group }: TicketgrpTicketsProps) {
  if (!group) return null;

  const tickets = group.tickets ?? [];

  const allColumns: BoardColumn[] = [
    {
      key: 'urgent',
      label: 'Urgent',
      badgeClass: 'bg-red-100 text-red-900',
      headerClass: 'bg-red-50 border-red-200',
      tickets: tickets.filter(
        (t) =>
          t.priority === 'urgent' &&
          (t.status === 'open' || t.status === 'pending')
      ),
    },
    {
      key: 'open',
      label: 'Open',
      badgeClass: 'bg-sky-100 text-sky-900',
      headerClass: 'bg-gray-100 border-gray-200',
      tickets: tickets.filter((t) => t.status === 'open'),
    },
    {
      key: 'pending',
      label: 'Pending',
      badgeClass: 'bg-amber-100 text-amber-900',
      headerClass: 'bg-gray-100 border-gray-200',
      tickets: tickets.filter((t) => t.status === 'pending'),
    },
    {
      key: 'resolved',
      label: 'Resolved',
      badgeClass: 'bg-emerald-100 text-emerald-900',
      headerClass: 'bg-gray-100 border-gray-200',
      tickets: tickets.filter((t) => t.status === 'resolved'),
    },
    {
      key: 'closed',
      label: 'Closed',
      badgeClass: 'bg-gray-200 text-gray-800',
      headerClass: 'bg-gray-100 border-gray-200',
      tickets: tickets.filter((t) => t.status === 'closed'),
    },
  ];

  // Render only non-empty columns
  const visibleColumns = allColumns.filter((col) => col.tickets.length > 0);

  return (
    <div className="flex-1 flex flex-col min-h-0 p-6 overflow-hidden">
      {/* Group Header */}
      <div className="mb-6 border-b border-gray-200 pb-4 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{group.title}</h1>
          {group.description && (
            <p className="text-sm text-gray-500 mt-1">{group.description}</p>
          )}
        </div>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-900">
          {tickets.length} Total Tickets
        </span>
      </div>

      {/* Empty Group State */}
      {visibleColumns.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-500">
          No tickets in this group yet.
        </div>
      ) : (
        /* Dynamic Columns Board */
        <div className="flex-1 flex gap-4 min-h-0 overflow-x-auto pb-2">
          {visibleColumns.map((column) => (
            <div
              key={column.key}
              className="w-80 shrink-0 flex flex-col bg-gray-50 rounded-lg border border-gray-200 min-h-0 overflow-hidden"
            >
              {/* Column Header */}
              <div
                className={`p-3 border-b flex items-center justify-between shrink-0 ${column.headerClass}`}
              >
                <h2 className="font-semibold text-sm text-gray-800">
                  {column.label}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${column.badgeClass}`}
                >
                  {column.tickets.length}
                </span>
              </div>

              {/* Column Tickets List */}
              <div className="flex-1 p-3 space-y-3 overflow-y-auto">
                {column.tickets.map((ticket) => (
                  <Link
                    key={`${column.key}-${ticket.id}`}
                    href={`/tickets/${ticket.slug}`}
                    className="block rounded-lg border border-gray-200 bg-white p-3.5 shadow-xs hover:border-sky-800 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-sm text-gray-900 line-clamp-2">
                        {ticket.is_starred && (
                          <span className="text-amber-500 mr-1">★</span>
                        )}
                        {ticket.subject}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] pt-1">
                      {/* AI or Human Handler Badge */}
                      <span
                        className={`rounded px-2 py-0.5 font-medium ${
                          ticket.handled_by === 'ai'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {ticket.handled_by === 'ai' ? 'AI' : 'Human'}
                      </span>

                      {/* Priority Badge */}
                      <span
                        className={`rounded px-2 py-0.5 uppercase ${
                          ticket.priority === 'urgent'
                            ? 'bg-red-100 text-red-800 font-semibold'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {ticket.priority}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}