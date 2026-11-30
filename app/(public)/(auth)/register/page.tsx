import { Metadata } from 'next';
import React from 'react'
import RegisterComponent from './RegisterComponent';

export const metadata: Metadata = {
  title: "Register",
  description: "Register user",
};

export default function page() {
  return (
    <RegisterComponent />
  )
}
