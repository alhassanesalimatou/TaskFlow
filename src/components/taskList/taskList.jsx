// Ce composant est utilisé pour afficher la liste des tâches.
import { TaskItem } from '../taskItem/taskItem';
import style from './TaskList.module.css'


export const TaskList = ({editTask, taskList, deleteTask, incomletedTask, clearTaskToLocalStorage}) => {

    const tasklist = taskList.map((task) => <TaskItem key={task.id} task={task} editTask={editTask} deleteTask={deleteTask}></TaskItem>)
  
  if (taskList.length > 0){
      return (
        <div className="box ">
          <div className={`${style.Vider}`}>
              <h2 className={style.title}>
                {incomletedTask > 0 && (
                  <>💻Il te reste encore {incomletedTask} tâche{incomletedTask > 1 ? "s" : ""} à accomplir ! </>
                )}
                
                {incomletedTask === 0 && (
                  <>🙌 Génial tu as accompli toutes tes tâches ! </>
                )}
                
              </h2>
              <button onClick={clearTaskToLocalStorage}  className={style.colorVider}>Vider la liste </button>
          </div>
            <ul className={style.container}>
              {tasklist}
            </ul>
        </div>
      );
  }
  return (
    <div className='box'>
      <h2>👍 Salut, tu n'as rien faire ajourd'hui, profite de ton temps libre !</h2>
    </div>
  )
};
