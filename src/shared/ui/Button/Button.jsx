import { sizes } from './constants'
import styles from './Button.module.css'


const Button = ({
  children,
  className = '',
  type = 'button',
  onClick,
  isDisabled,
  size
}) => {
  return (
    <button 
    className={`${styles.button} ${className} ${sizes[size]}`} 
    type={type}
    onClick={onClick}
    disabled={isDisabled}
    >
      {children}
    </button>
  )
}

export default Button