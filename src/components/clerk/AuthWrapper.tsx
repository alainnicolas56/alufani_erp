import React from 'react'
import Image from 'next/image'

type WrapperProps = {
    children : React.ReactNode
}

const AuthWrapper = ({children} : WrapperProps ) => {
  return (
    <div className='w-full h-screen grid grid-cols-2'>
      <Image
        src={"/img/bg-Clerk.png"}
        alt='background clerk'
        fill
        className='object-cover w-full h-full opacity-20 bg-no-repeat'
      />
      <div className='relative flex h-[100vh] items-center justify-center'>
        <Image
          alt="background"
          src="/images/illustrations/auth/v2-login-light.png"
          width={900}
          height={200}
          className="absolute inset-0 h-full w-full object-contain opacity-80"
        />
        <div className='hidden lg:relative lg:block lg:p-12'>
          <h2 className='mb-6 text-3xl font-bold text-slate-700 sm:text-4xl md:text-5xl'>
            Bienvenue chez ALUFANI
          </h2>
          <p className="mt-4 leading-relaxed text-xl font-semibold text-green-900">
            La plateforme de management.
          </p>
        </div>
      </div>
      <div className='flex items-center justify-center relative overflow-hidden'>
          {children}
      </div>
    </div>
  )
}

export default AuthWrapper
