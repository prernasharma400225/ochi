import { motion, useAnimation } from 'framer-motion'
import React, { useState } from 'react'

function Featured() {
    const cards = [useAnimation(), useAnimation()];

    const handleHover = (index)=>{
        cards[index].start({y:"0"})
    }

    const handleHoverEnd = (index)=>{
        cards[index].start({y:"100%"})
    }
   
  return (
    <div data-scroll data-scroll-section className="w-full py-20 bg-zinc-100">
        <div className="w-full px-20 border-b-[1px] border-zinc-200 pb-20">
            <h1 className="text-5xl tracking-tight ">Featured projects</h1>
        </div>
       <div className='px-20'>

       <div className="flex ">
            <div className="flex items-center mt-12"><div className="w-3 h-3 bg-gray-900 mx-4 rounded-full "></div><h1>CARDBOARD SPACESHIP</h1></div>
            <div className="flex  items-center mt-12"><div className="w-3 h-3 bg-gray-900 mx-4 rounded-full ml-[33vw]"></div><h1>AH2 & MATT HORN</h1></div>
       </div>
       <div className="card w-full flex gap-10 mt-10 ">
            
            <motion.div
                    onHoverStart={()=>handleHover(0)}
                    onHoverEnd={()=> handleHoverEnd(0)} 
                    className=" cardcontainer relative  w-1/2 h-[75vh]  ">
                            <h1 className="absolute flex font-semibold right-0 translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl overflow-hidden ">
                                    {"CARDBOARD SPACESHIP" .split("").map((item, index)=>(
                                    <motion.span 
                                            initial={{y: "100%"}}
                                            animate={cards[0]}
                                            transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}} 
                                            className="inline-block " >{item}
                                    </motion.span >))}
                            </h1>
                        <div className="card w-full h-full rounded-xl overflow-hidden">
                            <img className="w-full h-full bg-cover" src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-663x551.png" alt="" />
                        </div>
                    
            </motion.div>

            <motion.div
                    onHoverStart={()=>handleHover(1)}
                    onHoverEnd={()=> handleHoverEnd(1)} 
                    className=" cardcontainer relative rounded-xl  w-1/2 h-[75vh] ">
                            <h1 className="absolute flex font-semibold right-full translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl overflow-hidden">
                            {"AH2 & MATT HORN" .split("").map((item, index)=>(
                            <motion.span 
                                    initial={{y: "100%"}}
                                    animate={cards[1]}
                                    transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}} 
                                    className="inline-block " >{item}
                            </motion.span >))}
                            </h1>
                        <div className="card w-full h-full ">
                            <img className="w-full h-full bg-cover rounded-xl"  src="https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-663x551.png" alt="" />
                            
                        </div>
                        
                </motion.div>
                
        </div>
                <div className="flex -mt-6">
                        <button  className="items-center px-4 py-1  mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">Branded template </button>
                        <button  className="items-center px-4 py-1 mx-5 mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">sales deck </button>
                        <button  className="items-center px-4 py-1  mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">social media templates </button>
                        <button  className="  items-center px-4 py-1  mt-10 mb-10 ml-40 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">pitch deck </button>
                        
                </div>
       </div>

       {/* second */}

       <div className='px-20'>

       <div className="flex ">
            <div className="flex items-center mt-12"><div className="w-3 h-3 bg-gray-900 mx-4 rounded-full "></div><h1>FYDE</h1></div>
            <div className="flex  items-center mt-12"><div className="w-3 h-3 bg-gray-900 mx-4 rounded-full ml-[41vw]"></div><h1>VISE</h1></div>
       </div>
       <div className="card w-full flex gap-10 mt-3 ">
            
                <motion.div 
                 onHoverStart={()=>handleHover(0)}
                 onHoverEnd={()=> handleHoverEnd(0)} 
                 className=" cardcontainer relative  w-1/2 h-[75vh]  ">
                         <h1 className="absolute flex font-semibold right-0 translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl overflow-hidden ">
                                 {"FYDE" .split("").map((item, index)=>(
                                 <motion.span 
                                         initial={{y: "100%"}}
                                         animate={cards[0]}
                                         transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}} 
                                         className="inline-block " >{item}
                                 </motion.span >))}
                         </h1>
                    <div className="card w-full h-full rounded-xl overflow-hidden">
                        <img className="w-full h-full bg-cover" src="https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png" alt="" />
                    </div>
                </motion.div>


                <motion.div 
                onHoverStart={()=>handleHover(1)}
                onHoverEnd={()=> handleHoverEnd(1)} 
                className=" cardcontainer relative rounded-xl  w-1/2 h-[75vh] ">
                        <h1 className="absolute flex font-semibold right-full translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl overflow-hidden">
                        {"VISE" .split("").map((item, index)=>(
                        <motion.span 
                                initial={{y: "100%"}}
                                animate={cards[1]}
                                transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}} 
                                className="inline-block " >{item}
                        </motion.span >))}
                        </h1>
                <div className="card w-full h-full overflow-hidden">
                
                    <img className="w-full h-full bg-cover rounded-xl"  src="https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg" alt="" />
                    
                </div>
                
                </motion.div>
                
                
                </div>
                <div className="flex -mt-6">
                        <button  className="items-center px-4 py-1  mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">AUDIT </button>
                        <button  className="items-center px-4 py-1 mx-5 mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">COPYWRITING </button>
                        <button  className="items-center px-4 py-1  mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">SALES DECK </button>
                        <button  className="items-center px-4 py-1  mt-10 mb-10 ml-5 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">SLIDES DESIGN </button>



                        <button  className="  items-center px-4 py-1  mt-10 mb-10 ml-48 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">AGENCY </button>
                        <button  className="  items-center px-4 py-1  mt-10 mb-10 ml-5 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">COMPANY PRESENTATION </button>
                        
                </div>
       </div>

       {/* third */}

       <div className='px-20'>

<div className="flex ">
     <div className="flex items-center mt-12"><div className="w-3 h-3 bg-gray-900 mx-4 rounded-full "></div><h1>TRAWA</h1></div>
     <div className="flex  items-center mt-12"><div className="w-3 h-3 bg-gray-900 mx-4 rounded-full ml-[41vw]"></div><h1>PREMIUM BLEND</h1></div>
</div>
<div className="card w-full flex gap-10 mt-3 ">
     
         <motion.div 
                onHoverStart={()=>handleHover(0)}
                 onHoverEnd={()=> handleHoverEnd(0)} 
                 className=" cardcontainer relative  w-1/2 h-[75vh]  ">
                         <h1 className="absolute flex font-semibold right-0 translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl overflow-hidden ">
                                 {"TRAWA" .split("").map((item, index)=>(
                                 <motion.span 
                                         initial={{y: "100%"}}
                                         animate={cards[0]}
                                         transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}} 
                                         className="inline-block " >{item}
                                 </motion.span >))}
                         </h1>
         <div className="card w-full h-full rounded-xl overflow-hidden">
             <img className="w-full h-full bg-cover" src="https://ochi.design/wp-content/uploads/2023/08/Frame-3875-663x551.jpg" alt="" />
         </div>
        
         </motion.div>


         {/* second img*/}


         <motion.div onHoverStart={()=>handleHover(1)}
                onHoverEnd={()=> handleHoverEnd(1)} 
                className=" cardcontainer relative rounded-xl  w-1/2 h-[75vh] ">
                        <h1 className="absolute flex font-semibold right-full translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl overflow-hidden">
                        {"PREMIUM BLEND" .split("").map((item, index)=>(
                        <motion.span 
                                initial={{y: "100%"}}
                                animate={cards[1]}
                                transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}} 
                                className="inline-block " >{item}
                        </motion.span >))}
                        </h1>
         <div className="card w-full h-full ">
             <img className="w-full h-full bg-cover rounded-xl"  src="https://ochi.design/wp-content/uploads/2022/12/PB-Front-4-663x551.png" alt="" />
             
         </div>
         
         </motion.div>
         
         
         </div>
         <div className="flex -mt-6">
                 <button  className="items-center px-4 py-1  mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">GRAND IDENTITY </button>
                 <button  className="items-center px-4 py-1 mx-5 mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">DESIGN RESEARCH </button>
                 <button  className="items-center px-4 py-1  mt-10 mb-10 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">INVESTOR DECK </button>
                 
                <button  className="  items-center px-4 py-1  mt-10 mb-10 ml-52 bg-zinc-100 rounded-full text-zinc-700 border-[2px] border-zinc-600 uppercase">BRANDED TEMPLATE </button>
                 
                 
         </div>
        </div>
        <button  className=" flex gap-8 items-center px-8 py-4  my-20 bg-zinc-900 rounded-full text-white ml-[40%]">VIEW ALL CASE STUDIES<div className="w-3 h-3 bg-zinc-100 rounded-full "></div></button>
    </div>
  )
}

export default Featured

// import { motion } from "framer-motion";
// import React, { useState } from "react";

// const ProjectCard = ({ title, imgSrc, animationText }) => {
//   const [isHovering, setHovering] = useState(false);

//   return (
//     <div
//       className="cardcontainer relative w-1/2 h-[75vh]"
//       onMouseEnter={() => setHovering(true)}
//       onMouseLeave={() => setHovering(false)}
//     >
//       <h1 className="absolute font-semibold left-full -translate-x-1/2 top-1/2 -translate-y-1/2 text-[#f5fa50] z-[9] tracking-tight leading-none text-8xl">
//         {animationText.split("").map((item, index) => (
//           <motion.span
//             key={index}
//             initial={{ y: "100%" }}
//             animate={isHovering ? { y: "0" } : { y: "100%" }}
//             transition={{ ease: "easeInOut", delay: index * 0.1 }}
//             className="inline-block translate-y-full"
//           >
//             {item}
//           </motion.span>
//         ))}
//       </h1>
//       <div className="card w-full h-full rounded-xl overflow-hidden">
//         <img className="w-full h-full bg-cover" src={imgSrc} alt={`${title} preview`} />
//       </div>
//     </div>
//   );
// };

// function Featured() {
//   const projects = [
//     {
//       title: "CARDBOARD SPACESHIP",
//       imgSrc: "https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-663x551.png",
//       animationText: "CARDBOARD&SPACESHIP",
//     },
//     {
//       title: "AH2 & MATT HORN",
//       imgSrc: "https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-663x551.png",
//       animationText: "AH2&MATTHORN",
//     },
//     {
//       title: "FYDE",
//       imgSrc: "https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-663x551.png",
//       animationText: "FYDE",
//     },
//     {
//       title: "VISE",
//       imgSrc: "https://ochi.design/wp-content/uploads/2022/09/Vise_front2-663x551.jpg",
//       animationText: "VISE",
//     },
//   ];

//   return (
//     <div className="w-full py-10">
//       <div className="w-full px-20 border-b-[1px] border-zinc-200 pb-20">
//         <h1 className="text-5xl tracking-tight">Featured Projects</h1>
//       </div>

//       <div className="px-20">
//         <div className="card w-full flex gap-10 mt-3">
//           {projects.map((project, index) => (
//             <ProjectCard
//               key={index}
//               title={project.title}
//               imgSrc={project.imgSrc}
//               animationText={project.animationText}
//             />
//           ))}
//         </div>
//       </div>

//       <button className="flex gap-8 items-center px-8 py-4 my-20 bg-zinc-900 rounded-full text-white ml-[40%]">
//         VIEW ALL CASE STUDIES
//         <div className="w-3 h-3 bg-zinc-100 rounded-full"></div>
//       </button>
//     </div>
//   );
// }

// export default Featured;
