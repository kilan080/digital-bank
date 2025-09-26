'use client';

import React from 'react';
import Image  from 'next/image';
import Link from 'next/link';
import { FaFacebookSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { SiIndeed } from "react-icons/si";

export default function Footer() {
  return (
        <div className='flex flex-col items-center gap-6 md:flex-row justify-evenly bg-[#2d3748] h-[auto] w-full px-6 md:px-20 py-6'>
            <div className='flex flex-col items-center md:flex-col gap-4 '>
                <Image src='/logo-light.svg' alt='light-logo' width={200} height={100} />
                <div className='flex flex-row gap-3.5 text-white  md:flex-row cursor-pointer'>
                    <FaFacebookSquare size={24} />
                    <FaYoutube  size={24}/>
                    <FaTwitter  size={24}/>
                    <FaInstagram  size={24}/>
                    <SiIndeed  size={24}/>
                </div>
            </div>
            <div className='flex flex-col items-center justify-between md:flex-col gap-4 text-white'>
                <Link className='hover:text-[#4fd1c7]' href='/'>Careers</Link>
                <Link className='hover:text-[#4fd1c7]' href='/'>About Us</Link>
                <Link className='hover:text-[#4fd1c7]' href='/'>Contacts</Link>
            </div>
            <div className='flex flex-col items-center justify-between md:flex-col gap-4 text-white'>
                <Link className='hover:text-[#4fd1c7]' href='/'>Blog</Link>
                <Link className='hover:text-[#4fd1c7]' href='/'>Careers</Link>
                <Link className='hover:text-[#4fd1c7]' href='/'>privacy Policy</Link>
            </div>
            <div className='flex flex-col text-white md:flex-col gap-4'>
                <button className=' bg-[#4fd1c7] p-2 rounded-xl cursor-pointer hover:bg-cyan-300'>Request Invite</button>
                <p>© Digitalbank. All Rights Reserved</p>
            </div>
        </div>
  )
}
