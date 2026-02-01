import React, { useState, useEffect, useRef } from 'react'
import { FaClock, FaPlay, FaPause, FaRedo, FaCheck, FaEye, FaRocket } from 'react-icons/fa'
import { MdCelebration } from 'react-icons/md'
import styles from './CountdownTimer.module.css'

const TIMER_STATES = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused',
  COMPLETED: 'completed'
}

function CountdownTimer() {
  const [initialTime, setInitialTime] = useState(10)
  const [remainingTime, setRemainingTime] = useState(10)
  const [timerState, setTimerState] = useState(TIMER_STATES.IDLE)
  const [startTime, setStartTime] = useState(null)
  const [pausedTime, setPausedTime] = useState(null)
  const intervalRef = useRef(null)

  // Load timer state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('countdownTimer')
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState)
        const now = Date.now()
        
        if (parsed.state === TIMER_STATES.RUNNING && parsed.endTime) {
          const timeLeft = Math.max(0, Math.ceil((parsed.endTime - now) / 1000))
          
          if (timeLeft > 0) {
            setRemainingTime(timeLeft)
            setTimerState(TIMER_STATES.RUNNING)
            setStartTime(now - (parsed.initialTime - timeLeft) * 1000)
            setInitialTime(parsed.initialTime)
          } else {
            setTimerState(TIMER_STATES.COMPLETED)
            setRemainingTime(0)
            setInitialTime(parsed.initialTime)
          }
        } else if (parsed.state === TIMER_STATES.PAUSED) {
          setRemainingTime(parsed.remainingTime)
          setTimerState(TIMER_STATES.PAUSED)
          setInitialTime(parsed.initialTime)
        } else {
          setInitialTime(parsed.initialTime || 10)
          setRemainingTime(parsed.initialTime || 10)
        }
      } catch (error) {
        console.error('Error loading timer state:', error)
      }
    }
  }, [])

  // Save timer state to localStorage
  useEffect(() => {
    const stateToSave = {
      state: timerState,
      initialTime,
      remainingTime,
      endTime: timerState === TIMER_STATES.RUNNING && startTime 
        ? startTime + remainingTime * 1000 
        : null
    }
    localStorage.setItem('countdownTimer', JSON.stringify(stateToSave))
  }, [timerState, initialTime, remainingTime, startTime])

  // Timer countdown logic
  useEffect(() => {
    if (timerState === TIMER_STATES.RUNNING && remainingTime > 0 && startTime) {
      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000
        const newRemaining = Math.max(0, initialTime - elapsed)
        
        if (newRemaining <= 0) {
          setRemainingTime(0)
          setTimerState(TIMER_STATES.COMPLETED)
        } else {
          setRemainingTime(newRemaining)
        }
      }, 10) // Update every 10ms for millisecond precision
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [timerState, startTime, initialTime])

  const handleInitialTimeChange = (e) => {
    const value = parseInt(e.target.value) || 0
    if (value >= 0 && timerState === TIMER_STATES.IDLE || timerState === TIMER_STATES.COMPLETED) {
      setInitialTime(value)
      setRemainingTime(value)
    }
  }

  const handleStart = () => {
    if (timerState === TIMER_STATES.IDLE || timerState === TIMER_STATES.COMPLETED) {
      setStartTime(Date.now())
      setRemainingTime(initialTime)
    }
    setTimerState(TIMER_STATES.RUNNING)
    setPausedTime(null)
  }

  const handlePause = () => {
    if (timerState === TIMER_STATES.RUNNING) {
      setPausedTime(remainingTime)
      setTimerState(TIMER_STATES.PAUSED)
    }
  }

  const handleResume = () => {
    if (timerState === TIMER_STATES.PAUSED) {
      // Calculate the elapsed time and adjust startTime accordingly
      const elapsed = initialTime - remainingTime
      setStartTime(Date.now() - elapsed * 1000)
      setTimerState(TIMER_STATES.RUNNING)
      setPausedTime(null)
    }
  }

  const handleReset = () => {
    setRemainingTime(initialTime)
    setTimerState(TIMER_STATES.IDLE)
    setStartTime(null)
    setPausedTime(null)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  const formatTime = (seconds) => {
    const totalMs = Math.floor(seconds * 100)
    const mins = Math.floor(totalMs / 6000)
    const secs = Math.floor((totalMs % 6000) / 100)
    const ms = totalMs % 100
    
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`
  }

  const getStatusText = () => {
    switch (timerState) {
      case TIMER_STATES.RUNNING:
        return 'Running'
      case TIMER_STATES.PAUSED:
        return 'Paused'
      case TIMER_STATES.COMPLETED:
        return 'Completed'
      default:
        return 'Idle'
    }
  }

  const isInputDisabled = timerState === TIMER_STATES.RUNNING
  const showStartButton = timerState !== TIMER_STATES.COMPLETED
  const canStart = timerState === TIMER_STATES.IDLE || timerState === TIMER_STATES.COMPLETED
  const canPause = timerState === TIMER_STATES.RUNNING
  const canResume = timerState === TIMER_STATES.PAUSED
  const canReset = timerState !== TIMER_STATES.IDLE

  const getStatusIcon = () => {
    switch (timerState) {
      case TIMER_STATES.RUNNING:
        return <FaClock />
      case TIMER_STATES.PAUSED:
        return <FaPause />
      case TIMER_STATES.COMPLETED:
        return <MdCelebration />
      default:
        return <FaClock />
    }
  }

  const getStatusMessage = () => {
    switch (timerState) {
      case TIMER_STATES.RUNNING:
        return <>Timer is running... Keep an eye on it! <FaEye /></>
      case TIMER_STATES.PAUSED:
        return <>Timer is paused. Take your time!</>
      case TIMER_STATES.COMPLETED:
        return <>Time's up! Great job staying focused! <MdCelebration /></>
      default:
        return <>Ready to start? Set your time and hit Start! <FaRocket /></>
    }
  }

  return (
    <div className={styles.timerContainer}>
      <div className={styles.timerHeader}>
        <h3><FaClock /> Countdown Timer</h3>
        <p>Set your timer and stay focused! Your progress is saved automatically.</p>
      </div>

      <div className={styles.timerConfig}>
        <label htmlFor="initialTime" className={styles.configLabel}>
          <FaClock /> Set Timer Duration (in seconds):
        </label>
        <input
          type="number"
          id="initialTime"
          min="1"
          value={initialTime}
          onChange={handleInitialTimeChange}
          disabled={isInputDisabled}
          className={`${styles.timeInput} ${isInputDisabled ? styles.disabled : ''}`}
          placeholder="Enter seconds"
        />
        {isInputDisabled && (
          <p className={styles.configHint}><FaPause /> Timer is running - you can't change the duration now</p>
        )}
        {!isInputDisabled && initialTime > 0 && (
          <p className={styles.configHint}><FaCheck /> Ready to start! Click Start when you're ready</p>
        )}
      </div>

      <div className={styles.timerDisplay}>
        <div className={styles.timeValue}>
          {formatTime(remainingTime)}
        </div>
        <div className={styles.statusContainer}>
          <span className={styles.statusIcon}>{getStatusIcon()}</span>
          <div className={`${styles.statusText} ${styles[`status${timerState}`]}`}>
            {timerState === TIMER_STATES.COMPLETED ? "Time's Up!" : getStatusText()}
          </div>
        </div>
        <p className={styles.statusMessage}>{getStatusMessage()}</p>
      </div>

      <div className={styles.timerControls}>
        {showStartButton && (
          <button
            onClick={handleStart}
            disabled={!canStart || initialTime <= 0}
            className={`${styles.controlButton} ${styles.startButton} ${!canStart || initialTime <= 0 ? styles.disabled : ''}`}
            title="Start the countdown timer"
          >
            <FaPlay /> Start
          </button>
        )}
        <button
          onClick={handlePause}
          disabled={!canPause}
          className={`${styles.controlButton} ${styles.pauseButton} ${!canPause ? styles.disabled : ''}`}
          title="Pause the timer"
        >
          <FaPause /> Pause
        </button>
        <button
          onClick={handleResume}
          disabled={!canResume}
          className={`${styles.controlButton} ${styles.resumeButton} ${!canResume ? styles.disabled : ''}`}
          title="Resume the timer"
        >
          <FaPlay /> Resume
        </button>
        <button
          onClick={handleReset}
          disabled={!canReset}
          className={`${styles.controlButton} ${styles.resetButton} ${!canReset ? styles.disabled : ''}`}
          title="Reset timer to initial value"
        >
          <FaRedo /> Reset
        </button>
      </div>
    </div>
  )
}

export default CountdownTimer
