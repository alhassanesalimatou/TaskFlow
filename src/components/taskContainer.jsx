import { useState } from "react";
import { Footer } from "./footer/footer";
import { Header } from "./header/header";
import { TaskInput } from "./taskInput/taskInput";
import { TaskList } from "./taskList/taskList";

// Ce composant est utilisé pour afficher l'intégralité de la fonctionalité de Tache.
export const TaskContainer = () => {
  const [taskList, setTaskList] = useState([])

  const addTask = (title) =>{
    const newTask = {
      id : taskList.length ? taskList[taskList.length - 1].id + 1: 1,
      title: title,
      completed : false
    }

    setTaskList([...taskList ,newTask])
  }
  // Méthode pour editer une tâche
  const editTask = (id, completedValue) =>{
      setTaskList(taskList.map((task) => task.id === id ? {...task, completed: completedValue } : task));
  }

  // Méthode pour supprimer une tâche
  const deleteTask = (id) =>{
    setTaskList(taskList.filter((task) => task.id !== id))
  }

  // Méthode pour récupérer les tâches complétés et incomplétés
  const getTaskCount = () =>{
    const completedTask = taskList.filter((task) => task.completed).length
    const incomletedTask = taskList.length - completedTask

    return {
      completedTask,
      incomletedTask
    }
  }

  const {completedTask, incomletedTask} = getTaskCount();

  console.log(taskList)
  return (
    <main>
      <Header></Header>
      <TaskInput addTask={addTask}></TaskInput>
      <TaskList editTask={editTask} taskList={taskList} deleteTask={deleteTask} incomletedTask={incomletedTask}></TaskList>
      <Footer completedTask={completedTask}></Footer>
    </main>
  );
};
