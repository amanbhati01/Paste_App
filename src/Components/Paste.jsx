import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from '../redux/Pasteslice';
import toast from 'react-hot-toast';
import {Link} from 'react-router-dom'
const Paste = () => {

  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const [searcheTerm, setsearchterm] = useState("");

  const filterdata = pastes.filter((paste) => paste.title.toLowerCase().includes(searcheTerm.toLowerCase()))

  function handledelete(pasteId){
    dispatch(removeFromPaste(pasteId));
  }
  function formatDate(isoString) {
  return new Date(isoString).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

  function handleshare(pasteId) { 
  const shareURL = `${window.location.origin}/pastes/${pasteId}`; // ✅ fixed
  navigator.clipboard.writeText(shareURL)
    .then(() => toast.success("Share link copied to clipboard!"))
    .catch(() => toast.error("Failed to copy link."));
}


  return (
    <div>
      <input className='pl-5 mt-10 h-15 w-150 rounded-md mt-2 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400' type="search" placeholder='search here' value={searcheTerm} onChange={(e) => setsearchterm(e.target.value)} />
      <div className='flex flex-col gap-5 mt-5'>
        {
          filterdata.length > 0 &&
          filterdata.map(
            (paste)=>{
              return(
                <>
                <div className='bg-gray-800 text-white p-4 rounded-xl shadow-md hover:shadow-lg transition' key={paste?._id}>
                 <div className='font-semibold text-lg'>
                  {paste.title}
                  </div> 
                  <div className='text-gray-300 line-clamp-2'>
                    {paste.content}
                  </div>
                  <div className='flex gap-8 mt-3 place-content-evenly'>
                    <button className="px-3 py-1 bg-blue-600 rounded-lg text-white hover:bg-blue-700">
                      <Link to={`/?pasteId=${paste?._id}`}>
                      Edit
                      </Link>
                    </button>
                    <button className="px-3 py-1 bg-green-600 rounded-lg text-white hover:bg-green-700">
                      <Link to={`/pastes/${paste?._id}`}>
                       View</Link>
                     
                    </button>
                    <button onClick={()=>handledelete(paste?._id)} className="px-3 py-1 bg-red-600 rounded-lg text-white hover:bg-red-700">
                      Delete
                    </button>
                    <button onClick={()=>{
                      navigator.clipboard.writeText(paste?.content)
                      toast.success("copied to clipboard")
                    }}>
                      Copy
                    </button>
                    <button onClick={()=>{
                      handleshare(paste?._id)
                    }}>
                      Share
                    </button>
                  </div>
                  <div>{formatDate(paste.createdAt)}</div>
                </div>
                </>
              )
            }
          )
        }
      </div>
    </div>
  )
}

export default Paste