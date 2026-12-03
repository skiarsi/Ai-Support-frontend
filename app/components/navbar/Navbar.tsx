
import { RectangleGroupIcon, TicketIcon } from '@heroicons/react/24/outline'
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image'
import Link from 'next/link';
import React from 'react'

export default function Navbar() {
  return (
    <div className='hidden lg:flex z-100 flex-col gap-5 items-center pt-3 fixed h-screen w-20 left-0 top-0 bg-blue-500 hover:w-28 transition-[width] duration-300 ease-in-out'>
      <div className='flex flex-col select-none'>
        <Image
          src="/logo.gif"
          className='mx-auto block'
          width={40}
          height={40}
          alt="logo" />
        <span className='text-xs text-white font-bold mt-2'>Ai Assistant</span>
      </div>

      <Link href="/">
        <div className='flex flex-col select-none justify-center items-center'>
          <RectangleGroupIcon className='text-white w-9' />
          <span className='text-xs text-white font-bold mt-1'>Dashboard</span>
        </div>
      </Link>


      <div className='flex flex-col select-none justify-center items-center'>
        <TicketIcon className='text-white w-10' />
        <span className='text-xs text-white font-bold mt-1'>Tickets</span>
      </div>

      <div className='flex flex-col select-none justify-center items-center'>
        <ChatBubbleLeftRightIcon className='text-white w-10' />
        <span className='text-xs text-white font-bold mt-1'>Messages</span>
      </div>
    </div>
  )
}
