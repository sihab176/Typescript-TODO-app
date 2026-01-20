import React from 'react'
import Todo from './Todo'

type TodoType = {
  id: number;
  title: string;
  description: string;
}

const Todos = ({todoData, handelDeleteTodo}: {todoData: TodoType[], handelDeleteTodo: (id: number) => void}) => {
  return (
    <div className='max-w-7xl mx-auto'>
        <h2 className='text-4xl text-center font-black text-orange-600 my-4'>Todo List</h2>
        <div className='grid grid-cols-3 gap-4'>
           {todoData.map((todo)=>(
            <Todo key={todo.id} todo={todo} handelDeleteTodo={handelDeleteTodo}/>
           ))}
        </div>
    </div>
  )
}

export default Todos