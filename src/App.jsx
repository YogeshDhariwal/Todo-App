import { useState, useEffect } from 'react'
import Navbar from "./components/Navbar"
import "./App.css";
import { FaEdit } from 'react-icons/fa';
import { AiFillDelete } from 'react-icons/ai';
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showfinished, Setshowfinished] = useState(true)

  useEffect(() => {
    let todostring = localStorage.getItem("todos");
    if (todostring) {
      let todos = JSON.parse(localStorage.getItem("todos"))
       setTodos(todos)
    }

   
  }, [])


  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const togglefinished= (e)=> {
    Setshowfinished(!showfinished);
  }

  const handaledit = (e, id) => {
    let t = todos.filter(item => {
      return item.id == id;
    })

    setTodo(t[0].todo)
    let newtodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newtodos);
    saveToLS();

  }

  const handaldelete = (e, id) => {
    let index = todos.findIndex(item => {
      return item.id == id;
    })

    let newtodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newtodos);
    saveToLS();
  }

  const handaladd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isComplete: false }])
    setTodo("")
    saveToLS();
  }

  const handalchange = (e) => {
    setTodo(e.target.value)
  }

  const handalcheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id == id;
    })
    let newtodos = [...todos];
    newtodos[index].isCompleted = !newtodos[index].isCompleted;
    setTodos(newtodos)
    saveToLS();
  }


  return (
    <>
      <Navbar />
      
      <div className="md:container bg-green-300 md:mx-auto my-4 rounded-lg p-4 min-h-[70vh] md:w-2/3 font-serif relative">
         <h1 className='font-bold text-center text-xl'>iTask -Manage your todos at one place</h1>
        <div className="addtodo my-5">
          <h2 className='text-xl font-bold '>Add a Todo</h2>
          <input onChange={handalchange} value={todo} type="text" className='w-2/3 rounded-md bg-slate-200 text-black' />
          <button onClick={handaladd} disabled={todo.length<=3}  className='font-bold text-sm bg-green-600 hover:bg-green-700 p-3 py-1 text-white rounded-md mx-6 cursor-pointer'>Save</button>
        </div>
        <div className='flex gap-5 my-2'>
            <input onClick={togglefinished} type="checkbox" checked={showfinished}/>Show Finished
        </div>
        <div className='h-1 bg-green-900 opac '></div>
      
        <h2 className='text-xl font-bold my-2'>Your Todos</h2>
        <div className="todos">
          {todos.length == 0 && <div className='m-5'>No Todos To Display</div>}
          {todos.map(item => {
            return(showfinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between w-2/3 my-3">

              <div className='flex gap-5'>
                <input onChange={handalcheckbox} type="checkbox" name={item.id} checked={item.isCompleted} id='' />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>

              <div className="button flex h-full">
                <button onClick={(e) => { handaledit(e, item.id) }} className='font-bold text-sm bg-green-600 hover:bg-green-700 p-3 py-1 text-white rounded-md mx-1'><FaEdit/></button>
                <button onClick={(e) => { handaldelete(e, item.id) }} className='font-bold text-sm bg-green-600 hover:bg-green-700 p-3 py-1 text-white rounded-md mx-1'><AiFillDelete/></button>
              </div>
            </div>
          })}

        </div>

      </div>     
      <div className='des  hidden md:block w-[19vw] h-[30vh] bg-yellow-400 rounded-tr-full absolute bottom-0'></div>
     
<div className="yogesh hidden md:flex absolute bottom-0 left-1/2 transform -translate-x-1/2 
  bg-orange-600 font-serif text-gray-900 rounded-t-full font-bold 
  h-[15vh] w-[60vw] lg:w-[40vw] px-4 
  justify-center items-center text-center text-sm sm:text-base md:text-lg lg:text-xl overflow-hidden">
  Designed by Yogesh Dhariwal
</div>


       <div className='des hidden md:block w-[19vw] h-[30vh] bg-yellow-400 rounded-tl-full absolute bottom-0 right-0'></div>
    </>
  )
}

export default App
