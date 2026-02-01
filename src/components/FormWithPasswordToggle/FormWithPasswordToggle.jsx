import React, { useState } from 'react'
import { FaUser, FaEnvelope, FaIdCard, FaLock, FaCheck, FaRocket, FaSmile, FaEye, FaEyeSlash } from 'react-icons/fa'
import { MdCelebration } from 'react-icons/md'
import styles from './FormWithPasswordToggle.module.css'

function FormWithPasswordToggle() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    id: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Hey! We need your name to personalize your experience'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please share your email address with us'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Oops! That email doesn\'t look quite right. Please check and try again'
    }

    if (!formData.id.trim()) {
      newErrors.id = 'Your ID helps us identify you uniquely'
    }

    if (!formData.password.trim()) {
      newErrors.password = 'A password is required to keep your account secure'
    } else if (formData.password.length < 6) {
      newErrors.password = 'For your security, please use at least 6 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setSubmittedData({ ...formData })
      // Clear form
      setFormData({
        name: '',
        email: '',
        id: '',
        password: ''
      })
      setShowPassword(false)
      setErrors({})
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(prev => !prev)
  }

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h3><FaSmile /> Let's Get Started!</h3>
        <p>Fill out the form below. Don't worry, we'll guide you through it!</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            <FaUser /> Your Name <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            placeholder="e.g., John Doe"
          />
          {errors.name && <span className={styles.errorMessage}>{errors.name}</span>}
          {!errors.name && formData.name && (
            <span className={styles.successMessage}><FaCheck /> Looks good!</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            <FaEnvelope /> Email Address <span className={styles.required}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
            placeholder="e.g., john@example.com"
          />
          {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
          {!errors.email && formData.email && validateEmail(formData.email) && (
            <span className={styles.successMessage}><FaCheck /> Valid email format!</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="id" className={styles.label}>
            <FaIdCard /> Your ID <span className={styles.required}>*</span>
          </label>
          <input
            type="text"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleChange}
            className={`${styles.input} ${errors.id ? styles.inputError : ''}`}
            placeholder="Enter your unique ID"
          />
          {errors.id && <span className={styles.errorMessage}>{errors.id}</span>}
          {!errors.id && formData.id && (
            <span className={styles.successMessage}><FaCheck /> ID entered!</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>
            <FaLock /> Password <span className={styles.required}>*</span>
            <span className={styles.passwordHint}>(At least 6 characters)</span>
          </label>
          <div className={styles.passwordContainer}>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`${styles.input} ${styles.passwordInput} ${errors.password ? styles.inputError : ''}`}
              placeholder="Create a secure password"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className={styles.toggleButton}
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <><FaEyeSlash /> Hide</> : <><FaEye /> Show</>}
            </button>
          </div>
          {errors.password && <span className={styles.errorMessage}>{errors.password}</span>}
          {!errors.password && formData.password && formData.password.length >= 6 && (
            <span className={styles.successMessage}><FaCheck /> Strong password!</span>
          )}
        </div>

        <button type="submit" className={styles.submitButton}>
          <FaRocket /> Submit Form
        </button>
      </form>

      {submittedData && (
        <div className={styles.submittedData}>
          <div className={styles.successHeader}>
            <span className={styles.successIcon}><MdCelebration /></span>
            <h3 className={styles.submittedTitle}>Form Submitted Successfully!</h3>
            <p className={styles.successSubtitle}>Thank you for filling out the form. Here's what we received:</p>
          </div>
          <div className={styles.dataDisplay}>
            <div className={styles.dataItem}>
              <strong><FaUser /> Name:</strong> {submittedData.name}
            </div>
            <div className={styles.dataItem}>
              <strong><FaEnvelope /> Email:</strong> {submittedData.email}
            </div>
            <div className={styles.dataItem}>
              <strong><FaIdCard /> ID:</strong> {submittedData.id}
            </div>
            <div className={styles.dataItem}>
              <strong><FaLock /> Password:</strong> {submittedData.password.replace(/./g, '•')}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default FormWithPasswordToggle
