'use client'
import React from 'react'
import Image from 'next/image'

export default function Phones() {
  return (
    <div className='overflow-hidden'>
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center md:justify-between px-6 md:px-20 py-16 md:py-24">
        
        {/* Left Text Section */}
        <div className="text-center md:text-left max-w-md">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-[#9ca3af] leading-tight">
            Next generation digital banking
            </h1>
            <p className="text-gray-500 mb-6">
            Take your financial life online. Your Digitalbank account will be a one-stop-shop 
            for spending, saving, budgeting, investing, and much more.
            </p>
            <button className="text-white bg-[#4fd1c7] px-6 py-3 rounded-full cursor-pointer hover:bg-[#3bb9ae] transition">
            Request Invite
            </button>
        </div>

        {/* Right Image Section */}
        <div className="relative w-full md:w-1/2 flex justify-center mb-10 md:mb-0">
            {/* Background shape for Desktop */}
            <div className="absolute -top-20 md:-top-40 -right-32 md:-right-48 w-[600px] md:w-[800px] -z-10 hidden md:block">
            <Image
                src="/bg-intro-desktop.svg"
                alt="background shape desktop"
                width={800}
                height={800}
                className="w-full h-auto overflow-hidden"
                priority
            />
            </div>

            {/* Background shape for Mobile */}
            <div className="absolute -top-10 left-0 w-full -z-10 block md:hidden">
            <Image
                src="/bg-intro-mobile.svg"
                alt="background shape mobile"
                width={400}
                height={500}
                className="w-full h-auto"
                priority
            />
            </div>

            {/* Mockup phones */}
            <Image
            src="/image-mockups.png"
            alt="phone mockups"
            width={500}
            height={500}
            className="relative w-[300px] md:w-[500px] h-auto"
            priority
            />
        </div>
        </div>
    </div>
  )
}

