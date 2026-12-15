import React from 'react'
import styles from './style/Arrow.module.css'
import { ArrowUpRight } from 'lucide-react'

const Arrow = () => {
  return (
   <div className={styles.Arrow}>
      <a href="#"> <ArrowUpRight className={styles.icon} /></a>
    </div>
  )
}

export default Arrow
