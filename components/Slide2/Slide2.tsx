'use client'

import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import styles from './Slide2.module.css'

interface Slide2Props {
  onNext: () => void
}

export default function Slide2({ onNext }: Slide2Props) {
  const [daysCount, setDaysCount] = useState<number>(0)
  const [showContent, setShowContent] = useState<boolean>(false)

  useEffect(() => {
    // Pháo hoa khi vào slide
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff6b9d', '#c44569', '#ffa502', '#ffd32a', '#bb6bd9']
      })
      
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#00d2ff', '#3a7bd5', '#ff6b9d', '#ffa502']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }

    frame()

    // Tính số ngày
    const birthday = new Date('2002-01-11')
    const today = new Date()
    const diffTime = Math.abs(today.getTime() - birthday.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    setDaysCount(diffDays)

    setTimeout(() => setShowContent(true), 500)
  }, [])

  const animateCountUp = (finalValue: number) => {
    let current = 0
    const increment = finalValue / 100
    const interval = setInterval(() => {
      current += increment
      if (current >= finalValue) {
        current = finalValue
        clearInterval(interval)
      }
      setDaysCount(Math.floor(current))
    }, 20)
  }

  return (
    <div className={styles.container}>
      <div className={styles.backgroundAnimation}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={styles.floatingHeart}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
              fontSize: `${20 + Math.random() * 30}px`,
            }}
          >
            {['💖', '✨', '🎂', '🎉', '💝'][Math.floor(Math.random() * 5)]}
          </div>
        ))}
      </div>

      <div className={`${styles.content} ${showContent ? styles.show : ''}`}>
        <div className={styles.imageContainer}>
          <div className={styles.imageWrapper}>
            <img 
              src="/image/z7420996633672_d3c1b9bd6ec1daa6ebff85da3310e072.jpg" 
              
              alt="Kim Hồng" 
              className={styles.profileImage}
              onError={(e) => {
                // Fallback nếu không có ảnh
                e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23667eea" width="300" height="300"/%3E%3Ctext fill="white" font-size="48" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EKH%3C/text%3E%3C/svg%3E'
              }}
            />
            <div className={styles.glowRing}></div>
          </div>
        </div>

        <h1 className={styles.mainTitle}>
          Happy 23rd Birthday
          <span className={styles.highlight}> Kim Hồng!</span>
        </h1>

        <p className={styles.subtitle}>
          🌸 Cô gái xinh đẹp nhất vũ trụ của anh 🌸
        </p>

        <div className={styles.statsCard}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>{daysCount.toLocaleString()}</div>
            <div className={styles.statLabel}>ngày thế giới của anh đã sáng bừng</div>
          </div>
          <div className={styles.statDivider}></div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>∞</div>
            <div className={styles.statLabel}>yêu em mãi mãi</div>
          </div>
        </div>

        <div className={styles.quoteBox}>
          <span className={styles.quoteIcon}>"</span>
          <p className={styles.quoteText}>
            Dù ở Hàn Quốc ngày của em đã qua, nhưng trong trái tim anh,
            <br />
            mỗi ngày bên em đều là một sinh nhật mới
          </p>
          <span className={styles.quoteIcon}>"</span>
        </div>

        <button className={styles.nextButton} onClick={onNext}>
          <span>Nhận quà nào! 🎁</span>
          <span className={styles.arrow}>→</span>
        </button>
      </div>
    </div>
  )
}
