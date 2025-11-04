import React, { useEffect, useState } from 'react';

function Todo() {
  const [todos, setTodos] = useState([]);  
  const [task, setTask] = useState('');  

  const handleSubmit = async () => { 
    if (task.trim() !== '') {
      // Simulate async operation (like saving to backend)
      await new Promise(resolve => setTimeout(resolve, 500));  

      setTodos([...todos, task]);  // ✅ Add task to the list
      setTask('');                 // ✅ Clear input
      console.log("Task added successfully!");
    }
  };

  useEffect(() => {
    console.log("Current task:", task);
  }, [task]);

  return (
    <div className="App">
      <h1>TODO APP</h1>
      <input
        type="text"
        placeholder="Enter Your task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleSubmit}>Add task</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
