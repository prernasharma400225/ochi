import { motion } from 'framer-motion';
import React from 'react'
import { BsArrowUpRight } from "react-icons/bs";
function LandingPage() {
   motion
  return (
    <div data-scroll data-scroll-section data-scroll-speed="-.3" className="w-full h-screen bg-zinc-100  ">
        <div className="textstructure mt-36 px-10">
            {["we create","eye opening","presentaions"].map((item, index)=>{return <div className="masker ">
                <div className="w-fit flex items-center overflow-hidden">
                    {index === 1 && (<motion.div initial={{width:0}} animate={{width:"7.5vw"}} transition={{ease:[0.76,0,0.24,1], duration:1}} className="w-[7vw] h-[4.9vw] relative top-[0.5vw] bg-green-500 rounded-xl overflow-hidden"><img className="w-[8vw] h-[4.9vw]" src="https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg" alt="" /></motion.div>)}
                        <h1 className="uppercase text-[6.5vw] h-full leading-[6vw]  font-semibold">{item}</h1>
                </div>
                
            </div>})}
            
        </div>
        <div className="border-t-[1px] border-zinc-400 mt-32 flex justify-between items-center py-5 px-20 font">
            {["for public and private companies", "from the frist pitch to the last pitch to IPO"].map((item, index)=>(<p className="text-md tracking-tighter leading-none text-zinc-700 font-medium text-base capitalize">{item}</p>))}
            <div className="start flex items-center gap-4">
            <div className="px-5 py-1 border-[2px] border-zinc-500 rounded-full uppercase text-zinc-600 font-medium text-sm">start the project</div>
            <div className="w-7 h-7 border-[2px] border-zinc-700 rounded-full flex justify-center items-center">
            <BsArrowUpRight />
            </div>
            </div>
        </div>
    </div>
  )
}

export default LandingPage