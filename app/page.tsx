'use client'

import { useState } from 'react'
import Slide1 from '@/components/Slide1/Slide1'
import Slide2 from '@/components/Slide2/Slide2'
import Slide3 from '@/components/Slide3/Slide3'
import styles from './page.module.css'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState<number>(1)

  return (
    <main className={styles.main}>
      <div 
        className={`${styles.slideContainer} ${currentSlide === 1 ? styles.active : ''}`}
        style={{ display: currentSlide === 1 ? 'flex' : 'none' }}
      >
        <Slide1 onActivate={() => setCurrentSlide(2)} />
      </div>
      
      <div 
        className={`${styles.slideContainer} ${currentSlide === 2 ? styles.active : ''}`}
        style={{ display: currentSlide === 2 ? 'flex' : 'none' }}
      >
        <Slide2 onNext={() => setCurrentSlide(3)} />
      </div>
      
      <div 
        className={`${styles.slideContainer} ${currentSlide === 3 ? styles.active : ''}`}
        style={{ display: currentSlide === 3 ? 'flex' : 'none' }}
      >
        <Slide3 />
      </div>
    </main>
  )
}
