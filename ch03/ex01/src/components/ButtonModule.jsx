import React from 'react';
import styles from './Button.module.css';
import cs from 'classnames';

export default function ButtonModule({ children, variant='primary', size='md', disabled=false, ...rest }){
  const className = cs(styles.btn, styles[variant], styles[size], { [styles.disabled]: disabled });
  return <button className={className} disabled={disabled} {...rest}>{children}</button>;
}
