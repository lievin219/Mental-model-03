import React from 'react'
import { useState,useCallback } from 'react'




export function useFetchPost ()  {
    const [posts,setPosts]=useState([])
const [err,setError]=useState('')
const [load,setLoad]=useState(false)

 const fetchPosts=useCallback(async(url)=>{

    setLoad(true);
    setError(null)
    try{
     const users=await fetch(url)
     if(!users.ok){
        setError(users.message||"something went wrong")
         
     }
   const result=   await users.json()
    setPosts(result)
    }
    catch(err){
          setError(err.message||"there is something wrong in this!!")
    }
    finally{
         setLoad(false)
    }
    
 },[])
  return {
   posts,err,load,fetchPosts
}
}
