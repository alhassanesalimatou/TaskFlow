import { useEffect, useState } from "react";
import { Footer } from "./footer/footer";
import { Header } from "./header/header";
import { TaskInput } from "./taskInput/taskInput";
import { TaskList } from "./taskList/taskList";
import js from "@eslint/js";

// Ce composant est utilisé pour afficher l'intégralité de la fonctionalité de Tache.
export const TaskContainer = () => {
  const [taskList, setTaskList] = useState([])

  useEffect(() =>{
    const storedTtask = localStorage.getItem("taskList");
    if(storedTtask){
      setTaskList(JSON.parse(storedTtask));
    }
  }, []);

  // Méthode pour sauvegarder les tâches au localStorage du nivagateur
  const saveTaskToLocalStrorage = (task) =>{
      localStorage.setItem("taskList", JSON.stringify(task))
  }

  // Méthode pour vider le localStorage
  const clearTaskToLocalStorage = (e) =>{
    window.location.href  = localStorage.clear("taskList")
  }

  const addTask = (title) =>{
    const newTask = {
      id : taskList.length ? taskList[taskList.length - 1].id + 1: 1,
      title: title,
      completed : false
    }
    const upadeTask = [...taskList ,newTask];
    setTaskList(upadeTask);
    saveTaskToLocalStrorage(upadeTask);
  }


  // Méthode pour editer une tâche
  const editTask = (id, completedValue) =>{
    const upadeTask = taskList.map((task) => task.id === id ? {...task, completed: completedValue } : task)
      setTaskList(upadeTask);
      saveTaskToLocalStrorage(upadeTask)
  }

  // Méthode pour supprimer une tâche
  const deleteTask = (id) =>{
    const upadeTask = taskList.filter((task) => task.id !== id);
    setTaskList(upadeTask)
    saveTaskToLocalStrorage(upadeTask)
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
      <TaskList editTask={editTask} taskList={taskList} deleteTask={deleteTask} incomletedTask={incomletedTask} clearTaskToLocalStorage={clearTaskToLocalStorage}></TaskList>
      <Footer completedTask={completedTask}></Footer>
    </main>
  );
};
