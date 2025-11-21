import React from 'react'
import { SignIn } from "@clerk/nextjs";
import AuthWrapper from '@/components/clerk/AuthWrapper';

export default function page() {
  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <AuthWrapper>
        <SignIn />
      </AuthWrapper>
    </div>
  )
}
