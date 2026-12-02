import { useState,useEffect} from "react";
function App(){
const [task,setTask] = useState("");

const [tasks, setTasks] = useState(() => {
  try {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  } catch (error) {
    console.error("Error loading tasks:", error);
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);


function addTask(){
  if(task.trim() === "") return ;

  const newTask = {
    id: Date.now(),
    text: task,
    completed: false 
  };

  setTasks((prevTasks) => [...prevTasks,newTask]);
  setTask("");
}

function toggleTask(id){
  const updatedTask = tasks.map((item)=> {
    if(item.id === id){
      return{
        ...item,
        completed : !item.completed
      };
    }
    return item ;
  });
  setTasks(updatedTask) ;
}

function deleteTask(id){
  setTasks(tasks.filter((item) => item.id !== id));
}

const totalTask = tasks.length;
const completedTask = tasks.filter((item)=> item.completed).length;
const pendingTask = tasks.filter((item)=> !item.completed).length;

return (
  <div className="container">
    <h1>My To Do List</h1>
    <div className="inputArea">
      <input
        type="text"
        placeholder="Enter the task..."
        value={task}
        onChange={(e)=>setTask(e.target.value)}
        onKeyDown={(e)=>{
          if(e.key === "Enter"){
            addTask();
          }
        }}
      />
      <button onClick={()=>addTask()}>
        Add Task
      </button>
    </div>

    <ul>
      {
        tasks.map((item)=>(
          <li key={item.id}>
            <span onClick={()=> toggleTask(item.id)}
                  style={{
                    color:item.completed ? "green" : "red",
                    cursor: "pointer"
                  }}
              >
              {item.text}
            </span>
            <button onClick={()=> deleteTask(item.id)}>
              Delete Task
            </button>
          </li>
        ))
      }
    </ul>

    <div className="status-bar">
        <p>Total Tasks:{totalTask}</p>
        <p>Completed Task:{completedTask}</p>
        <p>Pending Task:{pendingTask}</p>
    </div>

  </div>
);
}
export default App;