import React from 'react'
import { useState } from 'react'
import { useFetchPost } from './useFetchPost'

export const Fetch = () => {
     const [url,setUrl]=useState('')
     const [page,setCurrentPage]=useState(1)
     const{posts,err,load,fetchPosts}=useFetchPost()

     function handleFetch(){
   if(!url.trim())return;
   setCurrentPage(1)
   fetchPosts(url)


         
     }
  return (
    <div className='bg-white text-gray-950 mt-auto'>
        <h1> Post Fetcher</h1>
        <p className='text-gray-700'>Enter the url  to fetch  and display posts</p>
        <div>
            <h1> Fetch Posts</h1>
            <p>Enter url of Api endpoint to fetch posts from </p>
            <div className='flex flex-row'>
            <input type="" placeholder='' value={url} onChange={(e)=>setUrl(e.target.value)}className='bg-white border-b-gray-600'/>
            <button className='bg-black text-white gap-4' onClick={handleFetch}>Fetch</button>
            {load && <p>Loading...</p>}
            {err && (
        <div className='text-red-500 mt-2'>
          <p>{err}</p>
          <button
            className='bg-red-600 text-white px-2 py-1 mt-1'
            onClick={() => fetchPosts(url)}
          >
            Retry
          </button>
        </div>
      )}
            <div>
            
            {!load && posts.length > 0 && (
        <ul className='mt-4'>
          {posts.slice((page - 1) * 10, page * 10).map((post) => (
            <li key={post.id} className='border p-2 mb-2'>
              <h3 className='font-bold'>{post.title}</h3>
              <p>{post.body}</p>
            </li>
          ))}
          </ul>)}
 
            </div>
            </div>
        </div>
    </div>
  )
}
