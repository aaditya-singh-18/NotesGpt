import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ViewPaste = () => {
  const { id } = useParams();
  
  const allPaste = useSelector((state) => state.paste.pastes);
  
  const data = allPaste.find((p) => p._id === id)
  return (
    <div className="flex flex-col justify-center   items-center mt-19 ">
      <div className='border  max-w-[568px] bg-[#693d69] transition-colors duration-300  min-h-[400px] rounded-2xl'>
        <h1 className='p-5 text-black '><span className='font-medium text-xl'>Title</span> : <span className='text-white'>{data.title}</span></h1>
        <p className='px-4 text-amber-100'>{data.content}</p>
      </div>
    </div>
  )
}

export default ViewPaste