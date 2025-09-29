import styles from './Header.module.css'

function Header(props) {
    return (
        <div className={styles.header}>
            {props.component}
        </div>
    )
}

export default Header