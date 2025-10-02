// 

'use client';
import React from 'react'
import Image from 'next/image';

export default function Articles() {
  const articles = [
    {
      src: '/image-currency.jpg',
      alt: 'currency',
      author: 'By Claire Robinson',
      title: 'Receive money in any currency with no fees',
      text: `The world is getting smaller and we’re becoming more mobile. So why should you be forced to only receive money in a single …`
    },
    {
      src: '/image-restaurant.jpg',
      alt: 'restaurant',
      author: 'By Wilson Hutton',
      title: 'Treat yourself without worrying about money',
      text: 'Our simple budgeting feature allows you to separate out your spending and set realistic limits each month. That means you …'
    },
    {
      src: '/image-plane.jpg',
      alt: 'plane',
      author: 'By Wilson Hutton',
      title: 'Take your Digitalbank card wherever you go',
      text: `We want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …`
    },
    {
      src: '/image-confetti.jpg',
      alt: 'confetti',
      author: 'By Claire Robinson',
      title: 'Our invite-only Beta accounts are now live!',
      text: `After a lot of hard work by the whole team, we're excited to launch our closed beta. It&apos;s easy to request an invite through the site …`
    }
  ];

  return (
    <div className="flex flex-col bg-[#fafafa] px-4 sm:px-6 md:px-12 lg:px-20 py-10">
        <div className="max-w-7xl mx-auto w-full">
            <h1 className="text-center md:text-left text-3xl mb-6 text-[#9ca3af]">Latest Articles</h1>

            {/* Cards wrapper */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
              {articles.map((article, idx) => (
                <div
                  key={idx}
                  className="flex flex-col bg-white rounded-md shadow-sm overflow-hidden w-full max-w-sm"
                >
                  <Image
                    src={article.src}
                    alt={article.alt}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover"
                  />
                  <div className="flex flex-col p-4">
                    <p className="text-gray-500 text-sm">{article.author}</p>
                    <h2 className="font-semibold hover:text-[#4fd1c7] text-lg mt-1 mb-2 cursor-pointer text-[#9ca3af]">
                      {article.title}
                    </h2>
                    <p className="text-gray-600 text-sm">{article.text}</p>
                  </div>
                </div>
              ))}
            </div>
        </div>
    </div>
  )
}

