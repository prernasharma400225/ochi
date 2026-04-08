import React from 'react'

function Cards() {
  return (
    <div className="w-full h-screen flex items-center gap-5 bg-zinc-100 px-14">
        <div className="cardcontainer relative h-[50vh] w-1/2">
        <div className="card relative flex items-center justify-center rounded-xl w-full h-full bg-[#004d43] ">
          <img className="w-32" src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
          <button className="absolute left-6 bottom-6 border-2 rounded-full px-3 border-[#f5fa50] text-[#f5fa50]">©2019-2022</button>
        </div>
        
        </div>

        <div className="cardcontainer relative flex gap-5 w-1/2 h-[50vh]">
        <div className="card relative flex items-center justify-center rounded-xl w-1/2 h-full bg-black ">
        <img className="w-32" src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
          <button className="absolute left-6 bottom-6 border-2 rounded-full px-3  text-white">RATING 5.0 ON CLUTCH</button>
        </div>
        <div className="card relative flex items-center justify-center rounded-xl w-1/2 h-full bg-black ">
        <img className="w-32" src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
          <button className="absolute left-6 bottom-6 border-2 rounded-full px-3  text-white">BUSINESS BOOTCAMP ALUMNI</button>
        </div>
        </div>
    </div>
  )
}

export default Cards;