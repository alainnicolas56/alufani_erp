"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/moving-border'
import logo from '../../../public/svg/alufani.svg'
import { FloatingDock } from "@/components/ui/floating-dock";
import {
  IconBrandGithub,
  IconBrandX,
  IconBrandLinkedin,
  IconBrandFacebook,
} from "@tabler/icons-react";

const Footer = () => {
    const links = [
        {
          title: "Home",
          icon: (
            <Image
                src="/svg/icon-home.svg"
                alt="logo home"
                width={40}
                height={40}
                className="h-full w-full dark:text-neutral-300"
            />
          ),
          href: "/",
        },
     
        {
          title: "Facebook",
          icon: (
            <IconBrandFacebook className="h-full w-full text-[#1877F2] dark:text-neutral-300" />
          ),
          href: "#",
        },
        {
          title: "Linkedin",
          icon: (
            <IconBrandLinkedin className="h-full w-full text-[#0077B5] dark:text-neutral-300" />
          ),
          href: "#",
        },
        {
          title: "Instagram",
          icon: (
            <Image 
                src="/svg/icon-instagram.svg"
                alt="logo instagram"	
                width={40}
                height={40}
                className="h-full w-full dark:text-neutral-300" 
            />
          ),
          href: "#",
        },
     
        {
          title: "Twitter",
          icon: (
            <IconBrandX className="h-full w-full text-[#000000] dark:text-neutral-300" />
          ),
          href: "#",
        },
        {
          title: "GitHub",
          icon: (
            <IconBrandGithub className="h-full w-full text-[#000000] dark:text-neutral-300" />
          ),
          href: "#",
        },
        {
            title: "GitHub Copilot",
            icon: (
                <Image
                    src="/svg/icon-copilot.svg"
                    alt="logo copilot"
                    width={40}
                    height={40}
                    className="h-full w-full dark:text-neutral-300" 
                />
            ),
            href: "#",
          },
      ];
  
  return (
    <footer className="left-1/2 bottom-0 z-50 w-11/12 max-w-8xl flex mb-7 items-center justify-between backdrop-blur-lg p-3 h-[45vh] text-gray-800 shadow-xl rounded-xl mx-auto mt-8 md:mt-10 lg:mt-16 xl:mt-20">
      <div className="w-full px-4 md:px-5 lg:px-8 py-5 md:py-8">
        <div className="flex flex-col items-center justify-center gap-3">
          <FloatingDock
            mobileClassName="translate-y-20"
            items={links} // only for demo, remove for production              items={links}
          />
        <div className='flex items-center justify-center gap-4 p-4'>
          <Button 
            borderRadius="1.75rem"
            className="bg-white dark:bg-slate-900 text-black dark:text-white border-neutral-200 dark:border-slate-800">
              <p className="text-[#636892] font-semibold text-xs">Copyright &copy; {`${new Date().getFullYear()}`}{' '} developed with &#x1F495; by </p>
                <Image 
                  src={logo}
                  alt='logo alufani'
                  width={60}
                  height={10} 
                />
              <p className='text-xs text-[#636892] font-semibold'><span> | | </span>  hosted with &#x1F510; by </p>
                <Image 
                  src="/img/ovh.png"
                  alt='logo ovh'
                  width={50}
                  height={10} 
                />
          </Button>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-5 items-center justify-between pt-4">
        <div className="flex flex-col gap-4 items-center lg:items-start ">
          <ul className="flex gap-4 md:gap-5 text-indigo-600 font-bold">
            <li className="hover:text-purple-400">
              <Link href="/Cookies">		
                Cookies
              </Link>
            </li>
            <li className="hover:text-purple-400"><Link href="#">Terms & Policy</Link></li>
            <li className="hover:text-purple-400"><Link href="#">Terms & Conditions</Link></li>
            <li className="hover:text-purple-400"><Link href="#">Contact Us</Link></li>
            <li className="hover:text-purple-400"><Link href="#">FAQs</Link></li>
          </ul>
        </div>
        <div className="flex flex-row gap-4">
          <Link href="#" className="p-2 sm:p-3 border border-slate-300 rounded-lg flex gap-2 items-center text-white font-semibold">
              <Image className="w-6 md:w-8 h-auto" src="/icons/google.png" alt="logo google" width={40} height={10} />
            <div className="text-slate-600">
              <span className="text-xxs sm:text-xs">Get It On</span>
                <p className="text-slate-500">Google Play</p>
            </div>
          </Link>
          <Link href="#" className="p-2 sm:p-3 border border-slate-300 rounded-lg flex gap-2 items-center">
            <Image className="w-6 md:w-8 h-auto" src="/icons/apple.png" alt="logo apple" width={40} height={10}/>
              <div className="text-slate-600">
                <span className="text-xxs sm:text-xs">Download On</span>
                <p className="text-slate-500">Apple Store</p>
              </div>
          </Link>
        </div>
      </div>
    </div>
</footer>
  )
}

export default Footer
