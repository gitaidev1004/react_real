import React from 'react';
import styles from './Card.module.css';

export default function Card({ header, footer, children }){
  return (
    <div className={styles.card}>
      {header && <div className={styles['card-header']}>{header}</div>}
      <div className={styles['card-body']}>{children}</div>
      {footer && <div className={styles['card-footer']}>{footer}</div>}
    </div>
  );
}
