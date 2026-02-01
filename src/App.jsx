import React from 'react'
import { FaBullseye, FaStar } from 'react-icons/fa'
import TodoApp from './components/TodoApp/TodoApp'
import FormWithPasswordToggle from './components/FormWithPasswordToggle/FormWithPasswordToggle'
import ProgressBar from './components/ProgressBar/ProgressBar'
import CountdownTimer from './components/CountdownTimer/CountdownTimer'
import SearchList from './components/SearchList/SearchList'
import styles from './App.module.css'

function App() {
  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1><FaBullseye /> React Developer Intern Assessment</h1>
        <p>Welcome to Sindhur's Interactive Demo</p>
        <p className={styles.subtitle}>Explore 5 amazing React components built with care and attention to detail <FaStar /></p>
      </header>

      <main className={styles.main}>
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Task 1: Todo App</h2>
          <TodoApp />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Task 2: Form Handling & Password Toggle</h2>
          <FormWithPasswordToggle />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Task 3: Progress Bar</h2>
          <ProgressBar />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Task 4: Advanced Countdown Timer</h2>
          <CountdownTimer />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Task 5: Live Search Component</h2>
          <SearchList />
        </section>
      </main>
    </div>
  )
}

export default App
