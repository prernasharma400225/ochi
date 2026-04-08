import React from 'react'
import { motion } from "framer-motion"
function Marqee() {
  motion
  return (
    <div data-scroll data-scroll-section  data-scroll-speed=".2" className="w-full  py-24 bg-emerald-950 rounded-tl-3xl rounded-tr-3xl mt-[-14vw]">
        <div className="text border-t-2 border-b-2 border-zinc-400 flex whitespace-nowrap pr-10 overflow-hidden">
            <motion.h1 initial={{x:"0"}} animate={{x: "-100%"}} transition={{ease: "linear", repeat: Infinity,duration:5}} className="text-[22vw] leading-none  font-semibold text-white -mt-12">WE ARE OCHI</motion.h1>
            <motion.h1 initial={{x:"0"}} animate={{x: "-100%"}} transition={{ease: "linear", repeat: Infinity,duration:5}}  className="text-[22vw] leading-none font-semibold text-white -mt-12"> WE ARE OCHI</motion.h1>
            <motion.h1 initial={{x:0}} animate={{x: "-100%"}} transition={{ease: "linear", repeat: Infinity,duration:5}}  className="text-[22vw] leading-none font-semibold text-white -mt-12 pt-10 -mb-[7vw]"> WE ARE OCHI</motion.h1>
        </div>
    </div>
  )
}

export default Marqee