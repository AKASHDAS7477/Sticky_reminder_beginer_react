import React, { useState } from 'react'

const NoteForm = ({allContents , setAllContents}) => {
  const [change, setChange] = useState("")
  const submitAction = (e)=>{
    e.preventDefault()
    if (change !== ""){
    const copyContent =[...allContents]
    copyContent.push(change)
    setAllContents(copyContent)
    setChange("")
    }
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitAction(e)
      }} className='flex flex-col justify-center items-center gap-5'>
        <textarea placeholder='Enter your reminder...'  
        className='h-30 w-60 lg:w-120 outline-none resize-none border-3 border-blue-300 text-blue-200 placeholder:caret-blue-200 px-4 py-1.5 text-xl overflow-hidden rounded-2xl'
        value={change}
        onChange={(elm)=>{
          setChange(elm.target.value)
        }}></textarea>
        <button className='bg-blue-700 rounded-2xl cursor-pointer text-2xl font-bold text-blue-50 px-8 py-2 active:bg-blue-800'>Add</button> 
      </form>
    </div>
  )
}

export default NoteForm
