import { Metadata } from 'next';
import React from 'react'
import LoginComponent from './LoginComponent';

export const metadata: Metadata = {
  title: "Login",
  description: "Login user",
};

export default function page() {
  return (
    <LoginComponent />
  )
}
