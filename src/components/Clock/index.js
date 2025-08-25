import {useState, useEffect} from 'react'
import {ClockContainer, Heading, ClockImage, Time} from './styledComponents'

const Clock = () => {
  // eslint-disable-next-line
  const [date, setDate] = useState(new Date())

  useEffect(() => {
    const timeId = setInterval(() => {
      setDate(new Date())
    }, 1000)
    console.log(`timerId : ${timeId}`)

    return () => {
      clearInterval(timeId)
    }
  }, [])

  return (
    <ClockContainer>
      <Heading>Clock</Heading>
      <ClockImage
        src="https://assets.ccbp.in/frontend/hooks/clock-img.png"
        alt="clock"
      />
      <Time> {date.toLocaleTimeString()}</Time>
    </ClockContainer>
  )
}

export default Clock
