'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import Link from 'next/link';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <section id='home'>
            <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
                <div className="flex flex-row justify-between items-center w-full h-[60px] px-4 md:px-20 py-4">
                    
                    {/* Logo */}
                    <Image src='/logo-dark.svg' width={160} height={40} alt="Logo" />

                    {/* Desktop Menu (≥768px) */}
                    <div className="hidden md:flex h-[inherit] text-[#6b7280] gap-6 items-center">
                        <Link className='pb-2 flex items-center h-[60px] hover:border-b-2 hover:border-[#4fd1c7] transition' href="/">Home</Link>
                        <Link className='pb-2 flex items-center h-[60px] hover:border-b-2 hover:border-[#4fd1c7] transition' href="/">About</Link>
                        <Link className='pb-2 flex items-center h-[60px] hover:border-b-2 hover:border-[#4fd1c7] transition' href="/">Contacts</Link>
                        <Link className='pb-2 flex items-center h-[60px] hover:border-b-2 hover:border-[#4fd1c7] transition' href="/">Blog</Link>
                        <Link className='pb-2 flex items-center h-[60px] hover:border-b-2 hover:border-[#4fd1c7] transition' href="/">Careers</Link>
                    </div>
                    <button className="hidden md:flex text-white bg-[#4fd1c7] px-4 py-2 rounded-full cursor-pointer hover:bg-[#3bb9ae] transition">
                        Request Invite
                    </button>

                    <button 
                        onClick={toggleMenu}
                        className="flex md:hidden z-50 relative"
                    >
                        {isMenuOpen ? (
                            <HiX size={28} className="text-gray-700" />
                        ) : (
                            <HiOutlineMenuAlt3 size={28} className="text-gray-700" />
                        )}
                    </button>
                </div>
                {isMenuOpen && (
                    <>
                        <div 
                            className="fixed inset-0  bg-opacity-50 z-40 md:hidden"
                            onClick={toggleMenu}
                        ></div>
                        
                        {/* Dropdown */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-white shadow-lg rounded-lg z-50 w-80 md:hidden">
                            <div className="flex flex-col items-center py-4">
                                <Link href="/" className="px-6 py-3 text-gray-800 text-lg hover:bg-gray-100 transition-colors" onClick={toggleMenu}>Home</Link>
                                <Link href="/" className="px-6 py-3 text-gray-800 text-lg hover:bg-gray-100 transition-colors" onClick={toggleMenu}>About</Link>
                                <Link href="/" className="px-6 py-3 text-gray-800 text-lg hover:bg-gray-100 transition-colors" onClick={toggleMenu}>Contacts</Link>
                                <Link href="/" className="px-6 py-3 text-gray-800 text-lg hover:bg-gray-100 transition-colors" onClick={toggleMenu}>Blog</Link>
                                <Link href="/" className="px-6 py-3 text-gray-800 text-lg hover:bg-gray-100 transition-colors" onClick={toggleMenu}>Careers</Link>
                            </div>
                        </div>
                    </>
                )}
            </nav>
        </section>
    )
}
