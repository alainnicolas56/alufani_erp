import React from 'react'
import { UserProfile } from "@clerk/nextjs";
import AuthWrapper from '@/components/clerk/AuthWrapper';

export default function page() {
  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <AuthWrapper>
        <UserProfile path="/user-profile" />
      </AuthWrapper>
    </div>
  )
}