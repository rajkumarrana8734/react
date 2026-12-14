
import styles from './style/LeftSide.module.css'
import Hero from './Hero'
import Arrow from './Arrow'

const LeftcardContent = () => {
  return (
    <div className={styles.container}>
     <Hero />
     <Arrow />
    </div>
  )
}

export default LeftcardContent
