"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { UserButton } from "@clerk/nextjs";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import { FiMenu } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";
import { AiOutlineClose } from "react-icons/ai";
import HomeImage from "../../../public/icons/home.png";
import DashboardImage from "../../../public/icons/dashboard.png";
import OverviewImage from "../../../public/icons/collaboration.png";
import AnalyticsImage from "../../../public/icons/analytics.png";
import SettingsImage from "../../../public/icons/setting.png";
import PricingImage from "../../../public/icons/exchange.png";
import ContactImage from "../../../public/icons/contact.png";
import EmailImage from "../../../public/icons/email.png";
import TermsImage from "../../../public/icons/terms.png";
import PrivacyImage from "../../../public/icons/privacy-policy.png";
import AddressImage from "../../../public/icons/address.png";
import WorkspaceImage from "../../../public/icons/workspace.png";
import UsersImage from "../../../public/icons/users.png";
import TransactionsImage from "../../../public/icons/transactions.png";
import TeamWorksImage from "../../../public/icons/teamworks.png";

import type { StaticImageData } from "next/image";

type NavItem = {
  label: string;
  href?: string;
  iconImage?: StaticImageData;
  children?: NavItem[];
};

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    iconImage: HomeImage,
  },
  {
    label: "L'équipe",
    href: "/team",
    iconImage: TeamWorksImage,
  },
  {
    label: "Contact",
    href: "/contact",
    iconImage: ContactImage,
    children: [
      {
        label: "Email",
        href: "/contact/emailContact",
        iconImage: EmailImage,
      },
      {
        label: "Adresse",
        href: "/contact/addressContact",
        iconImage: AddressImage,
      },
    ],
  },
];

export default function Navbar() {
  const [animationParent] = useAutoAnimate();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed h-16 mt-7 rounded-full w-11/12 top-0 backdrop-blur-lg z-50 left-1/2 -translate-x-1/2 max-w-8xl px-3 shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
      <section
        ref={animationParent}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg-:px-8"
      >
        <div className="flex justify-between items-center h-16">
          {/* Navbar Logo */}
          <div>
            <Link
              href="/"
              className="flex items-center space-x-2"
            >
              <Image
                src="/svg/alufani.svg"
                alt="Logo Alufani"
                width={100}
                height={40}
              />
            </Link>
          </div>

          {/* Navbar Items */}
          <div className="hidden md:flex items-center space-x-6 transition-all duration-300 ease-in-out">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group text-md font-semibold text-slate-400 hover:text-blue-500"
              >
                <Link
                  href={item.href || "#"}
                  className="flex items-center space-x-2 text-gray-700 dark:text-gray-200 hover:text-blue-500"
                >
                  <Image
                    src={item.iconImage ?? "/svg/alufani.svg"}
                    alt={item.label}
                    width={24}
                    height={24}
                  />
                  <span>{item.label}</span>
                  {item.children && (
                    <IoIosArrowDown className=" rotate-180 transition-all group-hover:rotate-0 w-4 h-4 text-slate-400 font-semibold group-hover:text-blue-500" />
                  )}
                </Link>
                {item.children && (
                  <div className="absolute left-0 mt-0 w-50 bg-white dark:bg-gray-800 rounded-lg shadow-lg hidden group-hover:block">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href || "#"}
                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-500 hover:text-white"
                      >
                        <Image
                          src={child.iconImage ?? "/svg/alufani.svg"}
                          alt={child.label}
                          width={20}
                          height={20}
                          className="inline-block mr-2"
                        />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Toggle dark-light & UserButton by Clerk */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <UserButton />
            <button
              className="md:hidden text-2xl"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <AiOutlineClose /> : <FiMenu />}
            </button>
          </div>
        </div>
      </section>
    </nav>
  );
}
