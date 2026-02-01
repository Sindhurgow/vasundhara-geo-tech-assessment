import React, { useState, useMemo } from 'react'
import { FaSearch, FaLightbulb, FaStar, FaClipboardList, FaSadTear, FaHandPaper } from 'react-icons/fa'
import styles from './SearchList.module.css'

const NAMES = [
  'Abay',
  'Brunda',
  'Chandan',
  'Dhanush',
  'Eshwari',
  'Ganesh',
  'Harini',
  'Isha',
  'Jagan',
  'Karthik',
  'Likhitha',
  'Manoj',
  'Naresh',
  'Omkar',
  'Puneeth',
  'Rachana',
  'Sindhur',
  'Tisha',
  'Uthsavi',
  'Varshitha',
  'Yashaswini',
  'Shyla',
]

function SearchList() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredNames = useMemo(() => {
    if (!searchQuery.trim()) {
      return NAMES
    }
    
    const query = searchQuery.toLowerCase()
    return NAMES.filter(name => 
      name.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const highlightText = (text, query) => {
    if (!query.trim()) {
      return text
    }

    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    const parts = text.split(regex)

    return parts.map((part, index) => {
      if (part.toLowerCase() === query.toLowerCase()) {
        return <strong key={index} className={styles.highlight}>{part}</strong>
      }
      return part
    })
  }

  return (
    <div className={styles.searchListContainer}>
      <div className={styles.searchHeader}>
        <h3><FaSearch /> Name Search</h3>
        <p>Search through the list of names. Matching text will be highlighted for you!</p>
      </div>

      <div className={styles.searchSection}>
        <label htmlFor="searchInput" className={styles.searchLabel}>
          <FaSearch /> What are you looking for?
        </label>
        <input
          type="text"
          id="searchInput"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Start typing to search names..."
          className={styles.searchInput}
        />
        {!searchQuery.trim() && (
          <p className={styles.searchHint}><FaLightbulb /> Tip: The search is case-insensitive and highlights matches in real-time!</p>
        )}
      </div>

      <div className={styles.resultsInfo}>
        {searchQuery.trim() ? (
          filteredNames.length > 0 ? (
            <div className={styles.matchInfo}>
              <span className={styles.matchIcon}><FaStar /></span>
              <span className={styles.matchCount}>
                Found {filteredNames.length} {filteredNames.length === 1 ? 'match' : 'matches'}!
              </span>
            </div>
          ) : (
            <div className={styles.noMatchInfo}>
              <span className={styles.noMatchIcon}><FaSadTear /></span>
              <span className={styles.noMatches}>No matches found</span>
            </div>
          )
        ) : (
          <div className={styles.totalInfo}>
            <span className={styles.totalIcon}><FaClipboardList /></span>
            <span className={styles.totalCount}>
              Showing all {NAMES.length} names
            </span>
          </div>
        )}
      </div>

      <div className={styles.namesList}>
        {filteredNames.length === 0 && searchQuery.trim() ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyIcon}><FaSearch /></p>
            <p className={styles.emptyMessage}>Hmm, no matches found</p>
            <p className={styles.emptyHint}>Try a different search term or check your spelling. Don't worry, we'll find it!</p>
          </div>
        ) : filteredNames.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyIcon}><FaHandPaper /></p>
            <p className={styles.emptyMessage}>Ready to search!</p>
            <p className={styles.emptyHint}>Type in the search box above to find names from our list</p>
          </div>
        ) : (
          <>
            {filteredNames.map((name, index) => (
              <div key={index} className={styles.nameItem}>
                {highlightText(name, searchQuery)}
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  )
}

export default SearchList
