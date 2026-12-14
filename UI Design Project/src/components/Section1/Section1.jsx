
import Navbar from './Navbar'
import styles from './style/Section1.module.css'
import Page1Content from './Page1Content'

const section1 = () => {
  return (
    <div className={styles.bg}>

      <Navbar />
      <Page1Content />
    </div>
  )
}

export default section1
