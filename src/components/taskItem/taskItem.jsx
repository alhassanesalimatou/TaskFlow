/* eslint-disable react/no-unescaped-entities */
// Ce composant est utilisé pour afficher une tâche.
import style from './TaskItem.module.css'


export const TaskItem = ({task, editTask, deleteTask}) => {
  return (
    <li className={`${style.container} ${task.completed ? style.success : style.default}`} onClick={() => editTask(task.id, !task.completed)}>
      <div className={style.item}>
        <div className={`${style.id} ${task?.completed ? style.idSuccess : style.idDefault}`}>{task.id}</div>
        <div className={task.completed ? style.contentSuccess :style.contentDefault}>{task.title}</div>
      </div>
      <button onClick={(event) => {event.stopPropagation(), deleteTask(task.id)}} className='color-primary'>x</button>
    </li>
  );
};
