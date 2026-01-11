'use client'

import { useState, useEffect } from 'react'
import styles from './Slide1.module.css'

interface Slide1Props {
  onActivate: () => void
}

export default function Slide1({ onActivate }: Slide1Props) {
  const [text, setText] = useState<string>('')
  const [showButton, setShowButton] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const fullText = `⏰ System Check Running...

📍 Location: Korea (KR)
⚠️  Status: Birthday Ended (00:00 KST)

📍 Location: Vietnam (VN) 
✅ Status: Still 11/01/2026

🔄 Syncing Timeline...
👤 Target: Phạm Thị Kim Hồng
🎂 Date: 11/01/2026

⚡ Time Hack Protocol Initiated...
💝 Love.exe is loading...

✨ Ready to reactivate birthday mode!`

  useEffect(() => {
    let index = 0
    const typingSpeed = 30

    const typeWriter = () => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1))
        index++
        setTimeout(typeWriter, typingSpeed)
      } else {
        setTimeout(() => setShowButton(true), 500)
      }
    }

    const timer = setTimeout(typeWriter, 500)
    return () => clearTimeout(timer)
  }, [])

  const handleActivate = () => {
    setIsLoading(true)
    setTimeout(() => {
      onActivate()
    }, 1500)
  }

  return (
    <div className={styles.container}>
      <div className={styles.stars}>
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className={styles.star}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className={styles.terminal}>
        <div className={styles.terminalHeader}>
          <span className={styles.dot} style={{ backgroundColor: '#ff5f56' }}></span>
          <span className={styles.dot} style={{ backgroundColor: '#ffbd2e' }}></span>
          <span className={styles.dot} style={{ backgroundColor: '#27c93f' }}></span>
          <span className={styles.terminalTitle}>time_traveler.exe</span>
        </div>
        
        <div className={styles.terminalBody}>
          <pre className={styles.terminalText}>{text}</pre>
          <span className={styles.cursor}>_</span>
        </div>
      </div>

      {showButton && (
        <button
          className={`${styles.activateButton} ${isLoading ? styles.loading : ''}`}
          onClick={handleActivate}
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <span className={styles.spinner}></span>
              Đang hack thời gian...
            </>
          ) : (
            <>
              <span className={styles.buttonIcon}>🎂</span>
              KÍCH HOẠT LẠI SINH NHẬT
              <span className={styles.buttonIcon}>✨</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}
