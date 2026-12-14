import React from 'react'
import styles from './style/RightCard.module.css'
import { ArrowRight } from 'lucide-react'

const RightCard = (props) => {
  return (
    <div className={styles.card}>
      <img
        className={styles.img}
        src={props.img} /* apna pura image URL yahan rakhein */
        alt="Customer"
      />

      
      <div className={styles.overlay}>
        <div className={styles.topBadge}>
          <h2>{props.no}</h2>
        </div>

        <div className={styles.bottomContent}>
          <p className={styles.desc}>
           {props.intro}
          </p>

          <div className={styles.actionRow}>
            <button className={styles.pillBtn}>   {props.tag}</button>
            <button className={styles.arrowBtn}>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightCard