"use client"
import AddTodo from "@/components/AddTodo";
import Navbar from "@/components/Navbar";
import Todos from "@/components/ShowTodo/Todos";
import { useState } from "react";

const todoDataArray=[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread, fruits",
    "category": "shopping"
  },
  {
    "id": 2,
    "title": "Finish project report",
    "description": "Complete the quarterly project analysis",
    "category": "work"
  },
  {
    "id": 3,
    "title": "Call mom",
    "description": "Check in and wish happy birthday",
    "category": "personal"
  },
  {
    "id": 4,
    "title": "Gym workout",
    "description": "Leg day - squats and lunges",
    "category": "health"
  },
  {
    "id": 5,
    "title": "Read book",
    "description": "Atomic Habits - Chapter 5",
    "category": "learning"
  },
  {
    "id": 6,
    "title": "Pay electricity bill",
    "description": "Online payment via bank app",
    "category": "finance"
  },
  {
    "id": 7,
    "title": "Plan weekend trip",
    "description": "Book hotel and plan itinerary",
    "category": "travel"
  },
  {
    "id": 8,
    "title": "Dentist appointment",
    "description": "Regular checkup at 3 PM",
    "category": "health"
  },
  {
    "id": 9,
    "title": "Update resume",
    "description": "Add recent project achievements",
    "category": "work"
  },
  {
    "id": 10,
    "title": "Clean garage",
    "description": "Organize tools and discard old items",
    "category": "home"
  }
]




export default function Home() {
  const [todoData, setTodoData] = useState(todoDataArray);
  const handleAddTodo=(id:number,title:string,description:string,category:string)=>{
    const newTodo={id,title,description,category}
    setTodoData([...todoData , newTodo])
  }

  // handle delete 
  const handelDeleteTodo=(id:number)=>{
    console.log("app id", id)
    const updatedTodoData=todoData.filter((todo)=>todo.id !==id)
    setTodoData(updatedTodoData)
  }

  return (
   <section>
    <Navbar/>
    <AddTodo handleAddTodo={handleAddTodo}/>
    <Todos todoData={todoData} handelDeleteTodo={handelDeleteTodo} />
    
   </section>
  );
}
