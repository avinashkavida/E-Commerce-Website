import React from 'react';
import hoodie1 from "../images/ml1.jpg"


const Hero = () => {
  return (
    <div className='h-screen flex flex-col items-center bg-white'>
      <div className='flex flex-col md:flex-row items-center justify-between w-full max-w-6xl px-4 py-8'>
        {/* Left side */}
        <div className='max-w-1/2 mt-12'>
          <h2 className='text-3xl font-semibold'>Where Designs Meet Couture</h2>
          <h1 className='text-6xl font-bold mt-3 leading-tight'>Effortlessly Style Yourself With Our Collection</h1>
          <p className='text-lg text-gray-500 mt-4'>From everyday wear to special occasion outfits, we have something for everyone.</p>
        </div>

        {/* Right side */}
        <div className='max-w-1/2'>
          <img src={hoodie1} alt="" className='w-260 h-125 object-contain mt-3' />
        </div>
      </div>
    </div>
  );
};

export default Hero;
