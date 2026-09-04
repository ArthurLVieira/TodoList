import type React from 'react';
import styles from './styles.module.css';

interface HeandingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  chidren: React.ReactNode;
}

export const Heading: React.FC<HeandingProps> = ({ chidren, ...props }) => {
  return (
    <h1 className={styles.heading} {...props}>
      {chidren}
    </h1>
  );
};
