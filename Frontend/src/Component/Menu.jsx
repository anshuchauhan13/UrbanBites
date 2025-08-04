import React from 'react'
import FeaturedProduct from './FeaturedProduct'
import Dishes from './Dishes'
import FoodCards from './Cards'


const productsCategory = [
    {
        name: "Noodles",
        img: "./noodles.jpg"
    },
    {
        name: "Pizza",
        img: "./pizza.jpg"
    },
    {
        name: "Burger",
        img: "./burger.jpg"
    },
    {
        name: "Fries",
        img: "./fries.jpg"
    },
    {
        name: "Sandwich",
        img: "./sandwich.jpg"
    },

]

function Menu() {
    return (
        <div>
            <div className=' px-10 text-3xl font-semibold py-4 '>
                <h1>Explore Our Menu  </h1>
            </div >
          <div className='flex flex-row space-x-3'>
              {
                productsCategory.map((p) => (
                    <FeaturedProduct
                        name={p.name}
                        img={p.img}
                    ></FeaturedProduct>


                ))



            }
          </div>
          <Dishes ></Dishes>
          <FoodCards></FoodCards>





        </div>
    )
}

export default Menu