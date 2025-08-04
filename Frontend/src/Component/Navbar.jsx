import React from 'react'

function Navbar() {
    const navlinks=[
        {name:"Home" , href:"/"},
        {name:"About", href:"/about"},
        {name:"Cafe", href:"/cafe"},
        {name:"Blog" , href:"/blog"},
        {name:"Contact",href:"/Contact"}
    ]


  return (

   <div className='flex flex-row justify-between h-20   items-center ml-8 mr-8'>

    <div className="">
        {/* logo */}
        <h3 className='text-red-900 text-4xl font-bold '>UrbanBites.</h3>

    </div>
    <div className='flex flex-row space-x-6 font-medium text-2xl '>
        {/* nav elements */}
        {
            navlinks.map((link)=>(
                <a 
                key={link.name}
                href={link.href}>{link.name}</a>
            ))
        }

    </div>
   </div>
  )
}

export default Navbar;