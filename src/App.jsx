import React, { useState } from 'react'

const App = () => {

  const [title,setTitle]=useState('')
  const[detail,setDetail]=useState('')
  const[task,setTask]=useState([])

  const submitHandler=(e)=>{
    e.preventDefault()
    
    const copyTask=[...task]
    copyTask.push({title,detail})
    setTask(copyTask)
  console.log(copyTask)

    setTitle('')
    setDetail('')
  }

  const deleteNote=(idx)=>{
    console.log('task deleted');
    
    const copyTask=[...task]
   copyTask.splice(idx,1)
   setTask(copyTask)
    
  }
  return (
    <div className='lg:flex bg-black  text-white h-screen'>
   
       <form onSubmit={(e)=>{
        submitHandler(e)
       }} className='flex gap-4  lg:1/2 p-10 w-1/2  flex-col items-start  '>
        <h1 className='text-5xl  font-bold'>Add Notes</h1>
        <input className='w-full px-8 h-16 mt-5 border-2 py-5 text-lg outline-none' 
        type="text" 
        placeholder='Enter Notes Heading'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        
        />
        <textarea className='w-full h-40 mt-5 border-2 text-lg px-8 py-5 outline-none' 
        name="" 
        id="" 
        value={detail}
        onChange={(e)=>{
          setDetail(e.target.value)
        }}
        placeholder='Enter Your Details'></textarea>
        <button className='w-full border bg-white active:bg-black active:text-white active:scale-95 text-black px-8 mt-7 py-5'>Add Note</button>
      </form>
       <div className=' lg:1/2 lg:border-l-2 p-20'>
       <h1 className='text-4xl font-bold'>Your Notes:-</h1>
        <div className=' flex flex-wrap justify-start items-start  gap-5 mt-5  overflow-auto  '>
          {task.map(function(elem,idx){
            return <div key={idx} className=' flex justify-between flex-col items-start h-72 w-64 text-black p-6 overflow-auto rounded-xl bg-cover bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
             <div>
               <h3 className='leading-tight font-bold text-2xl text-center'>{elem.title}</h3>
              <p className=' mt-2  leading-tight font-medium text-gray-600'>{elem.detail}</p>
             </div>
             <button onClick={()=>{
              deleteNote(idx)
             }} className='bg-red-500  active:scale-95 w-full text-xs cursor-pointer px-5 py-2'>Delete</button>
            </div>
            
          })}
          
        </div>
      
   </div>
     
    </div>
  )
}

export default App
