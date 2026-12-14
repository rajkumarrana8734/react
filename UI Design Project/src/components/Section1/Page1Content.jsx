import LeftcardContent from './LeftcardContent'
import styles from './style/Page1Content.module.css'
import RightCardContent from './RightCardContent'

const Page1Content = (props) => {
  return (
    <div className={styles.Page1Content}>
    <LeftcardContent />
    <RightCardContent users={props.users} />
    </div>
  )
}

export default Page1Content
