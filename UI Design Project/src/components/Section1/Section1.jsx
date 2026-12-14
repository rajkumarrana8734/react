
import Navbar from './Navbar'
import styles from './style/Section1.module.css'
import Page1Content from './Page1Content'

const section1 = (props) => {
  return (
    <div className={styles.bg}>

      <Navbar />
      <Page1Content users={props.users}/>
    </div>
  )
}

export default section1
