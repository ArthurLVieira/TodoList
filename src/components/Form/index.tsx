import React from 'react'
import Styles from './styles.module.css'

interface FormProps {
  children: React.ReactNode;
}

export const Form: React.FC<FormProps> = ({ children }) => {
  return (
    <div className={Styles.formContainer}>
      <div className={Styles.formCard}>
        {children}
      </div>
    </div>
  )
}
