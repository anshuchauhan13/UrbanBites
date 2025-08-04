import React from 'react';

function Hero() {
    return (
        <div className="relative h-[500px] w-full px-8">
          
            <div className="relative h-full w-full rounded-2xl overflow-hidden">

       
                <img
                    className="absolute inset-0 w-full h-full object-cover brightness-75"
                    src="./herosection.jpg"
                    alt="herosection"
                />

         
                <div className="absolute inset-0 bg-black/50" />

          
                <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
                    <h1 className="text-4xl md:text-5xl font-bold">
                        Delicious moments, delivered fresh!
                    </h1>
                    <p className="text-lg md:text-xl mt-4">
                        Savor every bite with our chef-crafted delights.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;
