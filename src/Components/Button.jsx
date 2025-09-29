import styles from './Button.module.css'
import { useContext } from 'react';
import ColorContext from '../Context';

function Button({ color }) {
    const { setColor } = useContext(ColorContext);

    return (
        <button
            className={`${styles.button} ${styles[color]}`}
            onClick={() => setColor(color)}
        ></button>
    )
}

export default Button