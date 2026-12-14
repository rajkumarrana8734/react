import { useRef, useState } from 'react'
import styles from './style/RightSide.module.css'
import RightCard from './RightCard'

const RightCardContent = (props) => {
  const sliderRef = useRef(null)
  const [isDown, setIsDown] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const handleMouseDown = (e) => {
    setIsDown(true)
    setStartX(e.pageX - sliderRef.current.offsetLeft)
    setScrollLeft(sliderRef.current.scrollLeft)
  }

  const handleMouseLeave = () => setIsDown(false)
  const handleMouseUp = () => setIsDown(false)

  const handleMouseMove = (e) => {
    if (!isDown) return
    e.preventDefault()
    const x = e.pageX - sliderRef.current.offsetLeft
    const walk = (x - startX) * 1.5
    sliderRef.current.scrollLeft = scrollLeft - walk
  }

  return (
    <div
      id="right"
      ref={sliderRef}
      className={styles.container}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
    >
      {props.users.map(function (elem, idx) {
        return (
          <RightCard
            key={idx}
            img={elem.img}
            tag={elem.tag}
            intro={elem.intro}
            no={elem.no}
          />
        )
      })}
    </div>
  )
}

export default RightCardContent