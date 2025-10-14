// import { useState, useEffect } from 'react'
// import Navbar from "./components/Navbar"
// import "./App.css";
// import { FaEdit } from 'react-icons/fa';
// import { AiFillDelete } from 'react-icons/ai';
// import { v4 as uuidv4 } from 'uuid';


// function App() {

//   const [todo, setTodo] = useState("")
//   const [todos, setTodos] = useState([])
//   const [showfinished, Setshowfinished] = useState(true)

//   useEffect(() => {
//     let todostring = localStorage.getItem("todos");
//     if (todostring) {
//       let todos = JSON.parse(localStorage.getItem("todos"))
//        setTodos(todos)
//     }

   
//   }, [])


//   const saveToLS = () => {
//     localStorage.setItem("todos", JSON.stringify(todos))
//   }

//   const togglefinished= (e)=> {
//     Setshowfinished(!showfinished);
//   }

//   const handaledit = (e, id) => {
//     let t = todos.filter(item => {
//       return item.id == id;
//     })

//     setTodo(t[0].todo)
//     let newtodos = todos.filter(item => {
//       return item.id !== id;
//     });
//     setTodos(newtodos);
//     saveToLS();

//   }

//   const handaldelete = (e, id) => {
//     let index = todos.findIndex(item => {
//       return item.id == id;
//     })

//     let newtodos = todos.filter(item => {
//       return item.id !== id;
//     });
//     setTodos(newtodos);
//     saveToLS();
//   }

//   const handaladd = () => {
//     setTodos([...todos, { id: uuidv4(), todo, isComplete: false }])
//     setTodo("")
//     saveToLS();
//   }

//   const handalchange = (e) => {
//     setTodo(e.target.value)
//   }

//   const handalcheckbox = (e) => {
//     let id = e.target.name;
//     let index = todos.findIndex(item => {
//       return item.id == id;
//     })
//     let newtodos = [...todos];
//     newtodos[index].isCompleted = !newtodos[index].isCompleted;
//     setTodos(newtodos)
//     saveToLS();
//   }


//   return (
//     <>
//       <Navbar />
      
//       <div className="md:container bg-green-300 md:mx-auto my-4 rounded-lg p-4 min-h-[70vh] md:w-2/3 font-serif relative">
//          <h1 className='font-bold text-center text-xl'>iTask -Manage your todos at one place</h1>
//         <div className="addtodo my-5">
//           <h2 className='text-xl font-bold '>Add a Todo</h2>
//           <input onChange={handalchange} value={todo} type="text" className='w-2/3 rounded-md bg-slate-200 text-black' />
//           <button onClick={handaladd} disabled={todo.length<=3}  className='font-bold text-sm bg-green-600 hover:bg-green-700 p-3 py-1 text-white rounded-md mx-6 cursor-pointer'>Save</button>
//         </div>
//         <div className='flex gap-5 my-2'>
//             <input onClick={togglefinished} type="checkbox" checked={showfinished}/>Show Finished
//         </div>
//         <div className='h-1 bg-green-900 opac '></div>
      
//         <h2 className='text-xl font-bold my-2'>Your Todos</h2>
//         <div className="todos">
//           {todos.length == 0 && <div className='m-5'>No Todos To Display</div>}
//           {todos.map(item => {
//             return(showfinished || !item.isCompleted) && <div key={item.id} className="todo flex justify-between w-2/3 my-3">

//               <div className='flex gap-5'>
//                 <input onChange={handalcheckbox} type="checkbox" name={item.id} checked={item.isCompleted} id='' />
//                 <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
//               </div>

//               <div className="button flex h-full">
//                 <button onClick={(e) => { handaledit(e, item.id) }} className='font-bold text-sm bg-green-600 hover:bg-green-700 p-3 py-1 text-white rounded-md mx-1'><FaEdit/></button>
//                 <button onClick={(e) => { handaldelete(e, item.id) }} className='font-bold text-sm bg-green-600 hover:bg-green-700 p-3 py-1 text-white rounded-md mx-1'><AiFillDelete/></button>
//               </div>
//             </div>
//           })}

//         </div>

//       </div>     
//       <div className='des  hidden md:block w-[19vw] h-[30vh] bg-yellow-400 rounded-tr-full absolute bottom-0'></div>
     
// <div className="yogesh hidden md:flex absolute bottom-0 left-1/2 transform -translate-x-1/2 
//   bg-orange-600 font-serif text-gray-900 rounded-t-full font-bold 
//   h-[15vh] w-[60vw] lg:w-[40vw] px-4 
//   justify-center items-center text-center text-sm sm:text-base md:text-lg lg:text-xl overflow-hidden">
//   Designed by Yogesh Dhariwal
// </div>


//        <div className='des hidden md:block w-[19vw] h-[30vh] bg-yellow-400 rounded-tl-full absolute bottom-0 right-0'></div>
//     </>
//   )
// }

// export default App

import { useState, useEffect } from 'react'
import Navbar from "./components/Navbar"
import "./App.css";
import { FaEdit, FaPlus, FaSave, FaTrashAlt } from 'react-icons/fa';
import { AiFillDelete } from 'react-icons/ai';
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [title, setTitle] = useState("")
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState("all") // all | active | completed
  const [editingId, setEditingId] = useState(null)
  const [priority, setPriority] = useState("medium")
  const [dueDate, setDueDate] = useState("")

  useEffect(() => {
    const todostring = localStorage.getItem("todos");
    if (todostring) {
      setTodos(JSON.parse(todostring))
    }
  }, [])

  // Persist todos whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])


  const resetForm = () => {
    setTitle("")
    setEditingId(null)
    setPriority("medium")
    setDueDate("")
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimTitle = title.trim()
    if (trimTitle.length < 1) return

    if (editingId) {
      // update
      setTodos(prev => prev.map(t => t.id === editingId ? { ...t, todo: trimTitle, priority, dueDate } : t))
    } else {
      // add
      const newTodo = {
        id: uuidv4(),
        todo: trimTitle,
        isCompleted: false,
        priority,
        dueDate,
        createdAt: new Date().toISOString()
      }
      setTodos(prev => [newTodo, ...prev])
    }
    resetForm()
  }

  const handleEdit = (id) => {
    const t = todos.find(item => item.id === id)
    if (!t) return
    setTitle(t.todo)
    setPriority(t.priority || "medium")
    setDueDate(t.dueDate || "")
    setEditingId(id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDelete = (id) => {
    setTodos(prev => prev.filter(item => item.id !== id))
  }

  const handleToggle = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
  }

  const handleClearAll = () => {
    if (!confirm("Delete all tasks?")) return
    setTodos([])
  }

  const filteredTodos = todos.filter(item => {
    if (filter === "active") return !item.isCompleted
    if (filter === "completed") return item.isCompleted
    return true
  })

  return (
    <>
      <Navbar />
      <main className="md:container md:mx-auto p-4">
        <section className="bg-gradient-to-r from-slate-100 to-white shadow-lg rounded-lg p-6 md:w-3/4 mx-auto font-serif">
          <header className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
            <div>
              <h1 className='font-extrabold text-2xl text-gray-800'>iTask — Task Manager</h1>
              <p className="text-sm text-gray-600">Organize tasks — add priority, due date, filter and edit.</p>
            </div>
            <div className="mt-3 md:mt-0 flex gap-2">
              <button onClick={() => setFilter("all")} className={`px-3 py-1 rounded ${filter==="all" ? "bg-indigo-600 text-white" : "bg-indigo-100 text-indigo-700"}`}>All</button>
              <button onClick={() => setFilter("active")} className={`px-3 py-1 rounded ${filter==="active" ? "bg-amber-600 text-white" : "bg-amber-100 text-amber-700"}`}>Active</button>
              <button onClick={() => setFilter("completed")} className={`px-3 py-1 rounded ${filter==="completed" ? "bg-green-600 text-white" : "bg-green-100 text-green-700"}`}>Completed</button>
            </div>
          </header>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end mb-6">
            <div className="md:col-span-2">
              <label className="text-sm text-gray-700">Task</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                type="text"
                placeholder="e.g. Finish project README"
                className="w-full mt-1 p-2 rounded border focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full mt-1 p-2 rounded border">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-700">Due</label>
              <input value={dueDate} onChange={(e) => setDueDate(e.target.value)} type="date" className="w-full mt-1 p-2 rounded border" />
            </div>

            <div className="md:col-span-4 flex gap-2 mt-1">
              <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
                {editingId ? <><FaSave /> Update</> : <><FaPlus /> Add</>}
              </button>
              <button type="button" onClick={resetForm} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">Reset</button>
              <button type="button" onClick={handleClearAll} className="ml-auto px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 flex items-center gap-2"><FaTrashAlt/> Clear All</button>
            </div>
          </form>

          <hr className="my-4" />

          <div>
            {filteredTodos.length === 0 && <div className="text-center text-gray-600 p-6">No tasks to show</div>}

            <ul className="space-y-3">
              {filteredTodos.map(item => (
                <li key={item.id} className="flex flex-col md:flex-row md:items-center justify-between bg-white p-3 rounded shadow-sm">
                  <div className="flex items-start gap-3">
                    <input type="checkbox" checked={item.isCompleted} onChange={() => handleToggle(item.id)} className="mt-1" />
                    <div>
                      <div className={`font-medium ${item.isCompleted ? "line-through text-gray-400" : "text-gray-800"}`}>{item.todo}</div>
                      <div className="text-xs text-gray-500 flex gap-3 mt-1">
                        <span>Priority: <strong className={`px-2 rounded ${item.priority==="high" ? "bg-red-100 text-red-700" : item.priority==="medium" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"}`}>{item.priority}</strong></span>
                        {item.dueDate && <span>Due: <strong>{new Date(item.dueDate).toLocaleDateString()}</strong></span>}
                        <span>Added: {new Date(item.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-3 md:mt-0">
                    <button title="Edit" onClick={() => handleEdit(item.id)} className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300 flex items-center gap-2"><FaEdit/></button>
                    <button title="Delete" onClick={() => handleDelete(item.id)} className="px-3 py-1 bg-red-200 text-red-800 rounded hover:bg-red-300 flex items-center gap-2"><AiFillDelete/></button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="mt-6 text-center text-sm text-gray-500">Designed by Yogesh Dhariwal</footer>
      </main>
    </>
  )
}

export default App  