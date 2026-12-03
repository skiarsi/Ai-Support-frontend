import { cache } from 'react';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Header from '@/app/components/header/Header';
import Ticketbar from '@/app/components/leftbar/Ticketbar';
import Navbar from '@/app/components/navbar/Navbar';
import TicketgrpTickets from '@/app/components/ticketgrpscontain/TicketgrpTickets';

export const instant = false;

export interface Ticket {
  id: number;
  subject: string;
  slug: string;
  status: 'open' | 'pending' | 'resolved' | 'closed';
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

type Props = {
  params: Promise<{ slug: string }>;
};

// Cached server fetch so generateMetadata and Page share a single API request
const getTicketGroup = cache(
  async (slug: string): Promise<TicketGroupDetails | null> => {
    const cookieStore = await cookies();
    const token = cookieStore.get('access_token')?.value;

    if (!token) return null;

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/ticketgrp/${slug}`,
      {
        headers: {
          Cookie: `access_token=${token}`,
          Accept: 'application/json',
        },
        cache: 'no-store',
      }
    );

    if (!res.ok) return null;

    const data = await res.json();
    return data.group ?? data;
  }
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const group = await getTicketGroup(slug);

  if (!group) {
    return {
      title: 'Ticket Group Not Found | MyBot AI Assistant',
    };
  }

  return {
    title: `${group.title} | MyBot AI Assistant`,
    description: group.description || `Open tickets in ${group.title}`,
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const group = await getTicketGroup(slug);

  if (!group) {
    notFound();
  }

  return (
    <div className="flex flex-col h-screen overflow-hidden w-screen">
      <Navbar />
      <Header />

      <div className="bg-white py-0.5 flex-1 flex w-screen min-h-0 overflow-hidden">
        <Ticketbar />
        <TicketgrpTickets group={group} />
      </div>
    </div>
  );
}