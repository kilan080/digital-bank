'use client';

import React from 'react';
import Navbar from '@/components/navbar/navbar';
import Phones from '@/components/phones/phones';
import Why from '@/components/why/why';
import Articles from '@/components/articles/Articles';
import Footer from '@/components/footer/footer';

export default function Page() {
  return (
    <div>
        <Navbar />
        <Phones />
        <Why />
        <Articles />
        <Footer />
    </div>
  )
}

