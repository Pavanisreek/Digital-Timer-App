// Write your code here
import {Component} from 'react'
import './index.css'

const initialState = {
  isTimeRunning: false,
  timeInMinutes: 25,
  timeInSeconds: 0,
}

class DigitalTimer extends Component {
  state = initialState

  componentWillUnmount() {
    this.clearTimer()
  }

  clearTimer = () => {
    clearInterval(this.intervalId)
  }

  OnDecrement = () => {
    const {timeInMinutes} = this.state
    if (timeInMinutes > 1) {
      this.setState(e => ({timeInMinutes: e.timeInMinutes - 1}))
    }
  }

  OnIncrement = () => {
    this.setState(e => ({timeInMinutes: e.timeInMinutes + 1}))
  }

  getIncrementOrDecrement = () => {
    const {timeInMinutes, timeInSeconds} = this.state
    const isDisabled = timeInSeconds > 0

    return (
      <div className="kon">
        <p className="p1">Set Timer Limit</p>
        <div className="kon1">
          <button
            className="butt"
            disabled={isDisabled}
            onClick={this.OnDecrement}
            type="button"
          >
            -
          </button>
          <div className="kon11">
            <p className="p2">{timeInMinutes}</p>
          </div>
          <button
            className="butt"
            disabled={isDisabled}
            onClick={this.OnIncrement}
            type="button"
          >
            +
          </button>
        </div>
      </div>
    )
  }

  resetTimer = () => {
    this.clearTimer()
    this.setState(initialState)
  }

  incrementTime = () => {
    const {timeInMinutes, timeInSeconds} = this.state

    const isTimeEqual = timeInSeconds === timeInMinutes * 60
    if (isTimeEqual) {
      this.clearTimer()
      this.setState({isTimeRunning: false})
    } else {
      this.setState(e => ({timeInSeconds: e.timeInSeconds + 1}))
    }
  }

  getStartOrPause = () => {
    const {isTimeRunning, timeInMinutes, timeInSeconds} = this.state
    const isTimeEqual = timeInSeconds === timeInMinutes * 60

    if (isTimeEqual) {
      this.setState({timeInSeconds: 0})
    }
    if (isTimeRunning) {
      this.clearTimer()
    } else {
      this.intervalId = setInterval(this.incrementTime, 1000)
    }
    this.setState(e => ({isTimeRunning: !e.isTimeRunning}))
  }

  getStartAndReset = () => {
    const {isTimeRunning} = this.state
    const imageUrl = isTimeRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
    const imageText = isTimeRunning ? 'pause icon' : 'play icon'

    return (
      <div className="con2">
        <button className="but" type="button" onClick={this.getStartOrPause}>
          <img className="image" src={imageUrl} alt={imageText} />
          <p className="para1">{isTimeRunning ? 'Pause' : 'Start'}</p>
        </button>

        <button className="but" type="button" onClick={this.resetTimer}>
          <img
            className="image"
            alt="reset icon"
            src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
          />
        </button>
        <p className="para1">Reset</p>
      </div>
    )
  }

  getTimer = () => {
    const {timeInMinutes, timeInSeconds} = this.state
    const totalSeconds = timeInMinutes * 60 - timeInSeconds
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = Math.floor(totalSeconds % 60)

    const minUi = minutes > 9 ? minutes : `0${minutes}`
    const secUi = seconds > 9 ? seconds : `0${seconds}`

    return `${minUi}:${secUi}`
  }

  render() {
    const {isTimeRunning} = this.state
    const paraText = isTimeRunning ? 'Running' : 'Paused'

    return (
      <div className="con">
        <h1 className="head1">Digital Timer</h1>
        <div className="cona">
          <div className="con1">
            <div className="con11">
              <h1 className="head">{this.getTimer()}</h1>
              <p className="para">{paraText}</p>
            </div>
          </div>
          <div className="con12">
            {this.getStartAndReset()}
            {this.getIncrementOrDecrement()}
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
