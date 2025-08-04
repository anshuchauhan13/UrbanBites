import React from 'react'

function FeaturedProduct({name,img}) {
  return (


    //cards ayenge bht sare aur ek text neeche uska 
    <div className=' ml-8 '>
        <div>
            <img className="rounded-full  h-40 w-40" src={img} alt="" />
        </div>
        <div className='text-lg px-10 font-semibold  mt-3'>{name}</div>
    </div>
  )
}

export default FeaturedProduct;