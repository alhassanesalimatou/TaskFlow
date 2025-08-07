/* eslint-disable react/no-unescaped-entities */
// Ce composant est utilisé pour afficher le champ de saisie de tâche.
import style from './Footer.module.css'


export const Footer = ({completedTask}) => {
  if (completedTask > 0){
    return (
      <footer>
        <div>
          <code className={style.footer}>Avec TaskFlow tu as éliminé {completedTask} tâche{completedTask > 1 ? "s" : ""} !</code>
        </div>
      </footer>
    );
  }
  return null
};
