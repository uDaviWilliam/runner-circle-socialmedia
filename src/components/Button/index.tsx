import type { ComponentProps, ReactNode } from 'react'
import { NavLink } from 'react-router'
import styles from './Button.module.css'

type ButtonSharedProps = {
  icon?: ReactNode
  children?: ReactNode
  className?: string
}

type ButtonProps =
  | (ButtonSharedProps &
      Omit<ComponentProps<'button'>, 'children' | 'className'> & {
        variant?: 'primary' | 'outline'
      })
  | (ButtonSharedProps &
      Omit<ComponentProps<typeof NavLink>, 'children' | 'className'> & {
        variant?: 'link'
      })

function Button(props: ButtonProps) {
  if (props.variant === 'link' || 'to' in props) {
    const {
      children,
      icon,
      className,
      variant = 'primary',
      ...linkProps
    } = props

    return (
      <NavLink
        className={`${styles.button} ${styles[variant === 'link' ? 'primary' : variant]} ${className ?? ''}`}
        {...linkProps}
      >
        {children}
        {icon}
      </NavLink>
    )
  }

  const {
    children,
    icon,
    className,
    variant = 'primary',
    type = 'button',
    ...buttonProps
  } = props

  return (
    <button
      className={`${styles.button} ${styles[variant]} ${className ?? ''}`}
      type={type}
      {...buttonProps}
    >
      {children}
      {icon}
    </button>
  )
}

export default Button
