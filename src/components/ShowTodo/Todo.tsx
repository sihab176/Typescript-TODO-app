import React from 'react'

type TodoType = {
  id: number;
  title: string;
  description: string;
}
const Todo = ({todo,handelDeleteTodo}:{todo: TodoType,handelDeleteTodo:(id:number)=>void}) => {


  return (
    <div className='border border-gray-300 p-10 bg-gray-300 rounded-lg mb-4 '>
      <h2 className='text-xl mb-2'>{todo.title}</h2>
      <p>{todo.description}</p>
      <div className='flex justify-end mt-3 gap-4'>
        <button className='bg-green-400 text-white px-4 py-1 rounded'>Edit</button>
      <button onClick={()=>{handelDeleteTodo(todo.id)}} className='bg-red-500 text-white px-4 py-1 rounded'>Delete</button>
      </div>
    </div>
  )
}

export default Todo