import React from 'react';
import Header from './Components/Header/Header';
import ProgressBar from './Components/ProgressBar/ProgressBar';
import TaskGroup from './Components/TaskList/TaskGroup';
import TaskItem from './Components/TaskList/TaskItem';
import TodoInput from './Components/TodoInput/TodoInput'; 
function App() {
  return (
    <div className="App">

      <Header />
      <ProgressBar />
      <TaskGroup />
      <TaskItem />
      <TodoInput />
      
    </div>
  );
}
export default App;