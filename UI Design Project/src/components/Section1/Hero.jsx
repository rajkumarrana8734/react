
import React from 'react'
import styles from './style/Hero.module.css'

const Hero = () => {
  return (
    <div className={styles.textContainer}>
      <h1 className={styles.heading}>
        Prospective <br />
        <span className={styles.highlight}>customer</span> <br />
        segmentation
      </h1>

      <p className={styles.description}>
        Depending on customer satisfaction and access to banking products, potential target audience can be divided into three groups
      </p>
    </div>
  )
}

export default Hero