import React from 'react'

function FoodCards(){
  return (
    <div className='h-100 w-80 bg-amber-500 ml-8 rounded-2xl'>
        <div>
            <img className='h-80 w-80 rounded-t-2xl ' src="./pizza.jpg" alt="" />
            
        </div>
        <div>
            <p>Name</p>
            <p>Price</p>
        </div>
    </div>
  )
}

export default FoodCards;