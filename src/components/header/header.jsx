// Ce composant est utilisé pour afficher l'en-tête de l'application.
import style from './Header.module.css'
import reactLogo from "../../assets/react.svg"

export const Header = () => {
  return (
    <div className={style.container}>
      <div className={style.titleContainer}>
          <img src={reactLogo} alt="logo" width={50} height={50}/>
          <div>
            <h1>TaskFlow</h1>
            <div>
              <code className='color-gray'>Eliminez le chaos, suivez le flux !</code>
            </div>
          </div>
      </div>
      <div>
        <code className='color-primary'>V.1.0</code>
      </div>
    </div>
  );
};
