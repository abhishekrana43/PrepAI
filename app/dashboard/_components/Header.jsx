"use client"

import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'
import React, { useEffect } from 'react'
import { usePathname } from 'next/navigation'


function Header() {

    const path=usePathname();
    useEffect(()=>{
        console.log(path)
    }, [])
  return (
    <div className='flex p-4 items-center justify-between bg-secondary shadow-sm'>
      <Image src ={'/logoipsum-406.svg'} width={160} height={100} alt='logo'></Image>
      <ul className='hidden md:flex gap-6'>
        <li className={`hover:text-blue-600 hover:font-bold transition-all
        cursor-pointer
        ${path=='/dashboard'&&'text-blue-600 font-bold'}`}>Dashboard</li>
         <li className={`hover:text-blue-600 hover:font-bold transition-all
        cursor-pointer
        ${path=='/dashboard/questions'&&'text-blue-600 font-bold'}`}>Questions</li>
         
          <li className={`hover:text-blue-600 hover:font-bold transition-all
        cursor-pointer
        ${path=='/dashboard/upgrade'&&'text-blue-600 font-bold'}`}>Upgrade</li>
           <li className={`hover:text-blue-600 hover:font-bold transition-all
        cursor-pointer
        ${path=='/dashboard/how'&&'text-blue-600 font-bold'}`}>How it Works?</li>
      </ul>
      <UserButton></UserButton>
    </div>
  )
}

export default Header
