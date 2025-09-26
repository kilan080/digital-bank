
'use client'
import React from 'react'
import Image from 'next/image'

export default function Why() {
  const reasons = [
    {
      src: '/icon-online.svg',
      title: 'Online Banking',
      text: 'Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.',
    },
    {
      src: '/icon-budgeting.svg',
      title: 'Simple Budgeting',
      text: `See exactly where your money goes each month. Receive notifications when you’re close to hitting your limits.`,
    },
    {
      src: '/icon-onboarding.svg',
      title: 'Fast Onboarding',
      text: `We don’t do branches. Open your account in minutes online and start taking control of your finances right away.`,
    },
    {
      src: '/icon-api.svg',
      title: 'Open API',
      text: `Manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.`,
    },
  ]

  return (
    <div className="flex flex-col bg-[#f3f4f6] px-4 sm:px-6 md:px-12 lg:px-20 py-10">
      <div className="max-w-7xl mx-auto w-full">
        <h1 className="text-3xl font-semibold mb-4 text-[#9ca3af] text-center md:text-left">
          Why choose Digitalbank?
        </h1>
        <p className="text-gray-600 mb-10 max-w-xl text-center md:text-left mx-auto md:mx-0">
          We leverage Open Banking to turn your bank account into your financial hub. 
          Control your finances like never before.
        </p>

        {/* Grid for reasons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, idx) => (
            <div key={idx} className="flex flex-col items-center text-center md:text-left md:items-start">
              <Image
                src={reason.src}
                alt={reason.title}
                width={72}
                height={72}
                className="mb-4"
              />
              <h2 className="text-lg font-semibold text-gray-800 mb-2">{reason.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
