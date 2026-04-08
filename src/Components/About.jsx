import { motion } from 'framer-motion'
import React from 'react'

function About() {
  motion
  return (
    <div   className="w-full bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl"> 
          <h1 className="text-[3.8vw] p-12 pr-40 leading-[4vw] tracking-tight">Ochi is a strategic presentation agency for forward-thinking businesses that need to <u>raise funds, sell prod­ucts, ex­plain com­plex ideas,</u> and <u>hire great peo­ple</u>.</h1> 
    <div className=" w-full border-t-[1px] border-[#11130a] px-12">
    <div className="flex justify-between">
      <div className="w-1/2 flex items-start">
        <p className="text-lg p-5 text-gray-800">What you can expect:</p></div>
      <div className="w-1/2 flex items-start justify-center">
        <div className="w-1/2 pt-5 px-8">
          <p className="text-[1.10vw]  text-gray-800">We create tailored presentations to help you persuade your colleagues, clients, or investors. Whether it’s live or digital, delivered for one or a hundred people.</p>
        <p className=" pt-10  text-[1.09vw] text-gray-800">We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.</p>
        </div>
        <div className="w-1/2  p-28 px-32 text-gray-800 text-lg"><p>S:</p>
        <h1 className="relative ::after ">
              <ul><li><a href="">Instagram</a></li></ul>
              <ul><li><a href="">Balance</a></li></ul>
              <ul><li><a href="">Facebook</a></li></ul>
              <ul><li><a href="">Linkedin</a></li></ul>
        </h1>
        </div>
      </div>
    </div>
    </div>

    <div className="w-full flex border-t-[1px] py-10 mt-20 px-10  border-[#11130a]">
    <div className='w-1/2 '>
        <h1 className=' text-5xl'>Our approch:</h1>
            <button  className=" flex gap-8 items-center px-8 py-3  mt-10 bg-zinc-900 rounded-full text-white">Read More 
              <div className="w-3 h-3 bg-zinc-100 rounded-full "></div>
            </button>
    </div>
    <div className="w-1/2  rounded-2xl ">
    <img className="rounded-xl" src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-663x469.jpg" alt="" /></div>
    </div>
    </div>
  )
}

export default About



