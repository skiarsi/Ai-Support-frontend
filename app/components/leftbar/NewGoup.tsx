'use client';

import React, { useState } from 'react';
import axios from 'axios';
import api from '../../lib/api';

export interface TicketGroup {
  id: number;
  slug: string;
  title: string;
  description?: string;
}

interface NewGroupProps {
  onGroupCreated?: (newGroup: TicketGroup) => void;
}

export default function NewGroup({ onGroupCreated }: NewGroupProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await api.post<{ message: string; group: TicketGroup }>('/ticketgrp/group', {
        title,
        description,
      });

      setTitle('');
      setDescription('');
      setIsOpen(false);

      if (onGroupCreated) {
        onGroupCreated(res.data.group);
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || 'Error on create new group');
      } else {
        setError('UnExpected error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <p
        onClick={() => setIsOpen(true)}
        className="text-center py-3 cursor-pointer select-none text-gray-900 hover:text-gray-700 font-medium"
      >
        + New Group
      </p>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Create New Ticket Group</h2>

            {error && (
              <div className="mb-3 rounded bg-red-50 p-2 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 focus:border-sky-900 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-800">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-gray-900 focus:border-sky-900 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-md bg-sky-950 px-4 py-2 text-sm text-white hover:bg-sky-900 disabled:opacity-50 cursor-pointer"
                >
                  {loading ? 'Creating...' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}