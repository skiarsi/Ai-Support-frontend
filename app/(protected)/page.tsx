import { Metadata } from 'next';
import React from 'react'
import Navbar from '../components/navbar/Navbar';
import Header from '../components/header/Header';
import Ticketbar from '../components/leftbar/Ticketbar';

export const metadata: Metadata = {
  title: "MyBot Ai Assistent",
  description: "Ask from MyBot if you need help",
};

export default function page() {
  return (
    <div className='flex flex-col h-screen overflow-hidden w-screen'>
      <Navbar />
      
      <Header />
      
      <div className='bg-white py-0.5 flex-1 flex w-screen min-h-0 overflow-hidden'>
        <Ticketbar />
        <div className='flex-1 pt-3 ps-3'>&nbsp;</div>
      </div>
    </div>
  )
}
