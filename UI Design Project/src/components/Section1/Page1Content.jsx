import LeftcardContent from './LeftcardContent'
import styles from './style/Page1Content.module.css'
import RightCardContent from './RightCardContent'

const Page1Content = () => {
  return (
    <div className={styles.Page1Content}>
    <LeftcardContent />
    <RightCardContent />
    </div>
  )
}

export default Page1Content
