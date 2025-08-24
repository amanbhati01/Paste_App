import React from 'react'
import { useState  } from 'react';
import {useSelector} from "react-redux"
import {useParams} from 'react-router-dom'

const View = () => {

  const {id} = useParams();

  const allpastes = useSelector((state)=>state.paste.pastes);


  const paste = allpastes.filter((p)=>p._id===id)[0];

   const [title, setTitle] = useState('');
    const [value, setvalue] = useState('');
  return (
    <div className='mt-5 px-4 max-w-screen-xl mx-auto w-full'>
      <div className='flex flex-row gap-7 place-content-between'>
       <input
          className='pl-5 w-150 rounded-md mt-7 bg-white h-15 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400'
          type="text"
          placeholder='Enter Title Here'
          value={paste.title}
          disabled
          onChange={(e) => setTitle(e.target.value)}
         
        />
      </div>
      <div className='mt-8'>
        <textarea className='mt-4 w-full max-w-xl h-40 p-4 text-base text-white bg-gray-800 border border-gray-600 rounded-lg resize-y shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400'
        value={paste.content} id=""
        placeholder='enter content here' disabled onChange={(e)=>setvalue.apply(e.taget.value)}></textarea>

      </div>
    </div>
  )
}

export default View