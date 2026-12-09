import React from 'react';
import styles from './Message.module.scss';

type Props = {
  text: string;
  image?: string;
  children?: React.ReactNode;
};

export const Message: React.FC<Props> = ({ text, image, children }) => (
  <div className={styles.message}>
    {image && <img src={image} alt="" className={styles.image} />}
    <p className={styles.text}>{text}</p>
    {children}
  </div>
);
