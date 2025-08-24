import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/Pasteslice';

const Home = () => {
  const [title, setTitle] = useState('');
  const [value, setvalue] = useState('');
  const [searchParams, setsearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();
  const allpastes = useSelector((state) => state.paste.pastes);

  useEffect(() => {
    if (pasteId) {
      const paste = allpastes.find((p) => p._id === pasteId)
      setTitle(paste.title);
      setvalue(paste.content);

    }
  }, [pasteId])

  function createpaste() {
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };



    if (pasteId) {
      // update
      dispatch(updateToPastes(paste));
    } else {
      // create
      dispatch(addToPastes(paste));
    }

    // after creation or updation
    setTitle('');
    setvalue('');
    setsearchParams({}); // ✅ fixed from searchParams({}) → setsearchParams({})
  }

  return (
    <div className='mt-5 px-4 max-w-screen-xl mx-auto w-full'>
      <div className='flex flex-row gap-7 place-content-between '>
        <input
          className='pl-5 rounded-md mt-2 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400'
          type="text"
          placeholder='Enter Title Here'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className='p-2 rounded-2xl mt-2' onClick={createpaste}>
          {pasteId ? "Update My Paste" : "Create My Paste"}
        </button>
      </div>

      <div>
        <textarea
          className='mt-4 w-full max-w-xl h-40 p-4 text-base text-white bg-gray-800 border border-gray-600 rounded-lg resize-y shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-400'
          value={value}
          placeholder='enter content here'
          onChange={(e) => setvalue(e.target.value)}
        ></textarea>
      </div>
    </div>
  )
}

export default Home
