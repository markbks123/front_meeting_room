import React from 'react';

import styles from './layout.module.css'
const LayoutComponent = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
      </aside>
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
};

export default LayoutComponent