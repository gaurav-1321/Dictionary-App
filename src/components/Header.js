import React, { useContext, useState } from 'react';
import { inputcontext } from '../App';

const Header = () => {
  const [value,setvalue]=useState("");
  const {inputvalue,setinputvalue}=useContext(inputcontext);

  const handleinputchange = e=>setvalue(e.target.value);
  const handlesubmit=()=>{
    setinputvalue(value);
    setvalue("");

  }
  const handleinputkeydown=(e)=>{
  if(e.key==='Enter'){
    setinputvalue(value);
    setvalue("");
  }
  }
  return (
    <div class="bg-gray-700">
      <div class="container mx-auto py-8">
        <h1 className='text-4xl font-bold text-center text-white'>Word Hunt</h1>
        <p className="text-center mt-1 mb-10 text-slate-300 text-large">Find defination for word</p>
      <div className='flex items-center justify-center mt-5'>
        <div className='flex-border-2 border-gray-200 rounded'>
      <input className='px-4 py-2 md:w-80' type="text" placeholder='search....'
      onChange={handleinputchange}  onKeyDown={handleinputkeydown}/>
        <button className='bg-blue-500 border-l px-4 py-2 text-white' onClick={handlesubmit}>Search</button>
        </div>

        </div>
      {inputvalue &&(
        <h3 className='text-gray-50 text-center mt-4'>Result For: <span className='text-white font-bold'>{inputvalue}</span>  </h3>
  )}
      </div>

      </div>
  
  )
}

export default Header
