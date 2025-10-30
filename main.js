import { Button } from "@/components/ui/button"
import Navbar from "@/components/base/Navbar"
import HeroSection from "@/components/base/HeroSection"
import FeatureCard from "@/components/base/FeatureCard"
import FeatureSection from "@/components/base/FeatureSection"
import UserReviews from "@/components/base/UserReviews"
import Footer from "@/components/base/Footer"
import { getServerSession } from "next-auth"
import { authOption, CustomSession } from "./api/auth/[...nextauth]/options"

export default async function Home() {

  const session:CustomSession | null = await getServerSession(authOption)

  return (
    <div className="min-h-screen flex flex-col ">
      {/* Header */}
      <Navbar user={session?.user} />
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <FeatureSection />

      {/* User Reviews Section */}
      <UserReviews />

      {/* Footer */}
      <Footer />
    </div>
  )
}
import { AuthOptions, ISODateString } from "next-auth";
import GoogleProvider from "next-auth/providers/google"

export interface CustomSession {
    user?: CustomUser;
    expries: ISODateString
}

export interface CustomUser {
    id?: string | null;
    name?: string | null
    email?: string | null
    image?: string | null
    provider?: string | null
    token?: string | null
}

export const authOption: AuthOptions = {
    pages: {
        signIn: "/"

    },
    callbacks: {
        async signIn({ user, account }) {
            console.log("The user data is", user)
            console.log("This account is", account)
            return true
        },


        async session({ session, user, token }: { session: CustomSession, user: CustomUser, token: JWT }) {
            session.user = token.user as CustomUser
            return session
        },
        async jwt({ token, user }) {
            if (user) {
                token.user = user
            }
            return token
        }
    }
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
            authorization: {
                params: {
                    prompt: "consent",
                    access_type: "offline",
                    response_type: "code"
                }
            }

        })
    ]
}

import { authOption } from "./options"
import NextAuth from "next-auth";

const NextAuth = NextAuth(authOption)
export { nextAuth as GET, nextAuth as POST}

"use client"

import React from 'react'
import Image from 'next/image'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function LoginModal() {
  return (
    <Dialog>
  <DialogTrigger asChild>
    <Button>Getting Started</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle className='text-2xl'>Welcome to QuickChat</DialogTitle>
      <DialogDescription>
        QuickChat makes it effortless to create secure chat links and start conversations in seconds.
      </DialogDescription>
    </DialogHeader>
    <Button variant="outline">
        <Image 
          src="/images/google.png"
          className='mr-4' width={25} height={25}
          alt='google-logo'
        />
        Continue with Google 
    </Button>
  </DialogContent>
</Dialog>
  )
}
"use client";
import React from "react";
import Link from "next/link";
import { Button } from "../ui/button";
import LoginModal from "../auth/LoginModal";
import { CustomUser } from "@/app/api/auth/[...nextauth]/options";

export default function Navbar({user}:{user:CustomUser}) {
  return (
    <nav className="p-6 flex justify-between items-center bg-white shadow-sm">
      <h1 className="text-xl md:text-2xl font-extrabold">QuickChat</h1>
      <div className="flex items-center space-x-2 md:space-x-6 text-gray-700">
        <Link href="/">Home</Link>
        <Link href="#features">Features</Link>
        {/* <Link href="/dashboard"><Button>Dashboard</Button></Link> */}
        {!user ? (
          <LoginModal />
        ) : (
          <Link href="/dashboard">
            <Button>Dashboard</Button>
          </Link>
        )}
      </div>
    </nav>
  );
}
