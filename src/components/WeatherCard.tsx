import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';


export default function WeatherCard() {

const[count, setCount] = useState(0)

 const [zipCode, setZipCode] = useState('');

  const isZipEntered = zipCode.trim().length >= 5;


return (

<div className='main-app bg-[#FCFBF4]'>
    
    <div className='header-div py-5 flex justify-between items-center'> 
        <button className='step-button shrink-0 font-dot bg-[#723480] text-white rounded-[20px] py-4 
       px-15 ml-3 '>
        Step 1: Weather Analysis

       
      </button> 
      <Link to='/'>
        <button className='mr-5 no-underline hover:underline'> Back to Home </button>
        </Link>
        
    </div>

    <div className='weathercard-headings flex flex-col items-center py-7'>
        <h1 className='text-6xl font-dot'>
            Today's Date is Date
        </h1>
        <p className='py-10'> 
            We are in the blank season, where temperatures range from. 
        </p>
        <br></br>
        <p className='text-[#808034]'> Please enter your zipcode for weather location </p>
    </div>

    <div className='zipcode-input flex flex-col items-center py-10'>
    
    <input 
     id="zip-input"
     type="text"
     maxLength={5}
     value={zipCode}
     onChange={(e) => setZipCode(e.target.value)}
     placeholder=" Enter Zipcode e.g. 10453"
     className=' rounded-4xl py-3 px-55 border-2 border-[#723480] hover:border-[#723480] active:border-[#723480] transition-colors'
    />

    
        <div className={`mt-3 transition-all duration-300 ease-out ${
          isZipEntered
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-2 pointer-events-none'
        }`}>
        <p className='success_location_response text-2xl font-dot flex flex-col items-center py-10'>
            You are currently in City, State
        </p>

        <h3 className='success_temp_response text-3xl font-sans text-[#808034] font-semibold flex flex-col items-center'>
            Today's temperature will be blank degrees F. 
        </h3>

        <p className='font-semibold py-10 success_step2'> Step 2: Color Analysis </p>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 success_arrow1">
  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5 12 21m0 0-7.5-7.5M12 21V3" />

</svg>
</div>



    </div>



</div>


)
}







