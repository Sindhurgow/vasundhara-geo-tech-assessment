import React, { useState } from 'react'
import { FaChartBar, FaPlus, FaTrash, FaLightbulb, FaBullseye, FaChartLine, FaThumbtack, FaRocket, FaStar, FaMagic } from 'react-icons/fa'
import { MdCheckCircle } from 'react-icons/md'
import styles from './ProgressBar.module.css'

function ProgressBar() {
  const [inputs, setInputs] = useState([
    { id: 1, value: 0 },
    { id: 2, value: 0 },
    { id: 3, value: 0 }
  ])

  const handleInputChange = (id, value) => {
    let numValue = parseInt(value) || 0
    
    // Prevent invalid values
    if (numValue < 0) {
      numValue = 0
    } else if (numValue > 100) {
      numValue = 100
    }

    setInputs(prevInputs =>
      prevInputs.map(input =>
        input.id === id ? { ...input, value: numValue } : input
      )
    )
  }

  const calculateAverage = () => {
    const sum = inputs.reduce((acc, input) => acc + input.value, 0)
    return Math.round(sum / inputs.length)
  }

  const getProgressColor = (percentage) => {
    if (percentage < 40) {
      return '#f44336' // Red
    } else if (percentage >= 40 && percentage <= 70) {
      return '#ff9800' // Orange
    } else {
      return '#4caf50' // Green
    }
  }

  const averageProgress = calculateAverage()
  const progressColor = getProgressColor(averageProgress)

  const addInput = () => {
    const newId = Math.max(...inputs.map(i => i.id)) + 1
    setInputs([...inputs, { id: newId, value: 0 }])
  }

  const removeInput = (id) => {
    if (inputs.length > 1) {
      setInputs(inputs.filter(input => input.id !== id))
    }
  }

  const getProgressMessage = () => {
    if (averageProgress === 0) {
      return <>Let's get started! <FaRocket /></>
    } else if (averageProgress < 40) {
      return <>You're just getting started! Keep going! <FaMagic /></>
    } else if (averageProgress < 70) {
      return <>You're making great progress! <FaStar /></>
    } else if (averageProgress < 100) {
      return <>Almost there! You're doing amazing! <FaBullseye /></>
    } else {
      return <>Perfect! You've reached 100%! <MdCheckCircle /></>
    }
  }

  return (
    <div className={styles.progressBarContainer}>
      <div className={styles.headerSection}>
        <h3><FaChartBar /> Progress Tracker</h3>
        <p>Enter values between 0-100 to see your progress bars in action!</p>
      </div>

      <div className={styles.inputsSection}>
        <div className={styles.inputsHeader}>
          <h4><FaChartLine /> Your Input Values</h4>
          <button onClick={addInput} className={styles.addInputButton} title="Add another input field">
            <FaPlus /> Add Another Input
          </button>
        </div>
        <div className={styles.inputsList}>
          {inputs.map((input) => (
            <div key={input.id} className={styles.inputGroup}>
              <label className={styles.inputLabel}>
                Value {input.id}:
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={input.value}
                onChange={(e) => handleInputChange(input.id, e.target.value)}
                className={styles.numberInput}
                placeholder="0-100"
              />
              {inputs.length > 1 && (
                <button
                  onClick={() => removeInput(input.id)}
                  className={styles.removeButton}
                  title="Remove this input"
                >
                  <FaTrash /> Remove
                </button>
              )}
            </div>
          ))}
        </div>
        <p className={styles.inputHint}><FaLightbulb /> Tip: Values are automatically adjusted to stay between 0 and 100</p>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressHeader}>
          <h4><FaBullseye /> Overall Progress</h4>
          <span className={styles.progressValue}>{averageProgress}%</span>
        </div>
        <p className={styles.progressMessage}>{getProgressMessage()}</p>
        <div className={styles.progressBarWrapper}>
          <div
            className={styles.progressBar}
            style={{
              width: `${averageProgress}%`,
              backgroundColor: progressColor,
              transition: 'width 0.5s ease, background-color 0.5s ease'
            }}
          />
        </div>
        <div className={styles.colorLegend}>
          <span className={styles.legendItem}><span className={styles.legendColor} style={{backgroundColor: '#f44336'}}></span> Needs Attention (&lt;40%)</span>
          <span className={styles.legendItem}><span className={styles.legendColor} style={{backgroundColor: '#ff9800'}}></span> Good Progress (40-70%)</span>
          <span className={styles.legendItem}><span className={styles.legendColor} style={{backgroundColor: '#4caf50'}}></span> Excellent! (&gt;70%)</span>
        </div>
      </div>

      <div className={styles.subBarsSection}>
        <h4><FaChartLine /> Individual Progress Bars</h4>
        <p className={styles.subBarsHint}>See how each input contributes to your overall progress</p>
        <div className={styles.subBarsList}>
          {inputs.map((input) => {
            const subColor = getProgressColor(input.value)
            return (
              <div key={input.id} className={styles.subBarItem}>
                <div className={styles.subBarLabel}>
                  <span><FaThumbtack /> Value {input.id}</span>
                  <span className={styles.subBarValue}>{input.value}%</span>
                </div>
                <div className={styles.subBarWrapper}>
                  <div
                    className={styles.subBar}
                    style={{
                      width: `${input.value}%`,
                      backgroundColor: subColor,
                      transition: 'width 0.5s ease, background-color 0.5s ease'
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ProgressBar
