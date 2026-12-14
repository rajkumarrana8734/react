import React from 'react'
import styles from './style/Arrow.module.css'
import { ArrowUpRight } from 'lucide-react'

const Arrow = () => {
  return (
   <div className={styles.Arrow}>
      <ArrowUpRight className={styles.icon} />
    </div>
  )
}

export default Arrow
