import React from 'react'

const AddTodo = () => {
  return (
    <div className='max-w-7xl mx-auto bg-slate-600 py-10 px-20 mt-3'>
<form action="" className='flex flex-col  max-w-4xl mx-auto   gap-5'>
            <div className='flex gap-2 w-full' >
                <input name="title" type="text" placeholder="Title" className='border bg-gray-300 py-1 px-2 flex-1' />
                <input name="title" type="text" placeholder="category" className='border bg-gray-300 py-1 px-2 flex-1' />
            </div>
            <textarea name="description" placeholder='Description' id="" className='border bg-gray-300 py-2 px-2'/>
            <button className='bg-black px-4 py-1 rounded text-white w-28 self-end text-nowrap' type="submit">Add Todo</button>
        </form>
    </div>
  )
} 

export default AddTodo