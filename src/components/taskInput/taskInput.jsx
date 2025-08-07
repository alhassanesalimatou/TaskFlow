// Ce composant est utilisé pour afficher le champ de saisie de tâche.
import { useState } from 'react';
import style from './TaskInput.module.css'

export const TaskInput = ({addTask}) => {
  const [taskTitle, setTaskTitle] = useState("")

  const handleTextChange = (event) =>{
      setTaskTitle(event.target.value)
  }

  const handleAddTask = (event) =>{
    event.preventDefault();
    if (taskTitle.trim()){
      addTask(taskTitle)
      setTaskTitle("")
    }
  }

 
  return (
    <div className={`box ${style.element}`}>
      <h2 className={style.title}>🎯 Ajoute ta nouvelle tâche !</h2>
      <form className={style.container} onSubmit={handleAddTask}>
        <input className={style.input} 
        type="text" 
        onChange={handleTextChange}
        value={taskTitle}
        placeholder='Donne le titre de la nouvelle tâche !'
        
        />

        <button className='color-primary' type='submit'>Ajouter</button>
      </form>
    </div>
  );
};
