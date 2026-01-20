import React, { FormEvent } from 'react'

const AddTodo = ({handleAddTodo}:{handleAddTodo:(id:number,title:string ,description:string,category:string)=>void}) => {

  const handleSubmit=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
   const formData= new FormData(e.currentTarget)
   const id=Date.now() as number
   const title=formData.get("title") as string
   const catagory=formData.get("category") as string
   const description=formData.get("description") as string
   console.log({id,title,catagory,description})
   e.currentTarget.reset()
   handleAddTodo(id,title,description,catagory)
  }

  return (
    <div className='max-w-7xl mx-auto bg-slate-600 py-10 px-20 mt-3'>
<form onSubmit={handleSubmit} action="" className='flex flex-col  max-w-4xl mx-auto   gap-5'>
            <div className='flex gap-2 w-full' >
                <input name="title" type="text" placeholder="Title" className='border bg-gray-300 py-1 px-2 flex-1' />
                <input name="category" type="category" placeholder="category" className='border bg-gray-300 py-1 px-2 flex-1' />
            </div>
            <textarea name="description" placeholder='Description' id="" className='border bg-gray-300 py-2 px-2'/>
            <button className='bg-black px-4 py-1 rounded text-white w-28 self-end text-nowrap' type="submit">Add Todo</button>
        </form>
    </div>
  )
} 

export default AddTodo