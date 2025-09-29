import styles from './Card.module.css'
import ColorContext from '../Context'
import { useContext } from 'react';

function Card() {
    const { color } = useContext(ColorContext);

    return (
        <div className={`${styles.card} ${styles[color]}`}></div>
    )
}

export default Card