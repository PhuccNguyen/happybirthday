'use client'

import { useState, useRef, useEffect } from 'react'
import confetti from 'canvas-confetti'
import styles from './Slide3.module.css'

export default function Slide3() {
  const [showGift, setShowGift] = useState<boolean>(false)
  const [currentStep, setCurrentStep] = useState<number>(0) // 0: timeline, 1: counter, 2: gallery, 3: ending
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [cinemaMode, setCinemaMode] = useState<boolean>(false)
  const [showEnding, setShowEnding] = useState<boolean>(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  const memories = [
    '/image/z7420962473681_a39aa7c43a996afd656f0c71bcb513fe.jpg',
    '/image/z7420962477028_2529baa7aa89c95203e72fbfead84ba2.jpg',
    '/image/z7420962478724_02af5c8cf1c725e4e919083e52564de5.jpg',
    '/image/z7420962478810_52f309588f754bbb04cd86b1d30d40d3.jpg',
    '/image/z7420962479993_3700ddd773678fa399964baa1a90d473.jpg',
    '/image/z7420962482643_5a2ca4f5d8c9f8d05307700f2500cdb5.jpg',
    '/image/z7420962512144_477ed92f3b1080340d9c84a5226a02e9.jpg',
    '/image/z7420962513472_20332f1b8fb9de012bebc5733232e721.jpg',
    '/image/z7420962516257_c91987ce4837c21c8510a3c828e2245b.jpg',
    '/image/z7420962518104_6701f54a9f66afc211436aad945bc226.jpg',
    '/image/z7420962518386_970d037ef4d53e77ac2d192a428914be.jpg',
    '/image/z7420962519272_7656f54130721a8fbd606da2f75578ee.jpg',
    '/image/z7420962520780_bd40188019add2eb62dbfd8786e9644a.jpg',
    '/image/z7420971008540_d45fe6205db71e64e2f963a5f5140381.jpg',
    '/image/z7420971016272_4072414d59ce909269772b5ca40b60a5.jpg',
    '/image/z7420971025414_2b9463c6594e00517e4bf81d01cd8943.jpg',
    '/image/z7420971030721_d8145b2083a7809059a0836b61bf64db.jpg',
    '/image/z7420971047756_61e52881890d34c282971bba3d0111a0.jpg',
    '/image/z7420971050793_2f580b4e88058e277e91b4929ad02c9d.jpg',
    '/image/z7420971058927_f8f05af34de4384b8b6cb1411b6580a0.jpg',
    '/image/z7420996608698_9f69aa4081711d9d8bee26c88c27e726.jpg',
    '/image/z7420996610904_30f4dcc52f9f332646568b6fd1a9957c.jpg',
    '/image/z7420996615498_2aa749ab7af8c06bef9af19728bbddd7.jpg',
    '/image/z7420996618620_f02eb7fe4f2270baa4600659dae498ba.jpg',
    '/image/z7420996619406_958aecaf9b1b475865b8e7667c4dd0c9.jpg',
    '/image/z7420996633672_d3c1b9bd6ec1daa6ebff85da3310e072.jpg',
    '/image/z7420996634220_39cc992b5782d7f49af68147fafad972.jpg',
    '/image/z7420996635370_045a3c8b69c4451fbcf687cf838331ee.jpg',
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % memories.length)
    }, 3000) // Chuyển ảnh mỗi 3 giây

    return () => clearInterval(timer)
  }, [memories.length])

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  useEffect(() => {
    // Tự động phát nhạc khi vào cinema mode (gallery)
    if (currentStep === 2 && audioRef.current && !cinemaMode) {
      setCinemaMode(true)
      audioRef.current.play()
      setIsPlaying(true)
    }
  }, [currentStep, cinemaMode])

  const nextStep = () => {
    console.log('Next step clicked, current:', currentStep)
    if (currentStep < 3) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const prevStep = () => {
    console.log('Prev step clicked, current:', currentStep)
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
      if (currentStep === 2) {
        // Thoát cinema mode khi quay lại
        setCinemaMode(false)
        if (audioRef.current) {
          audioRef.current.pause()
          setIsPlaying(false)
        }
      }
    }
  }

  const nextImage = () => {
    if (currentImageIndex < memories.length - 1) {
      setCurrentImageIndex((prev) => prev + 1)
    } else {
      // Đã xem hết ảnh, hiện nút kết thúc
      setShowEnding(true)
    }
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + memories.length) % memories.length)
    setShowEnding(false)
  }

  const handleFinishGallery = () => {
    setCinemaMode(false)
    setCurrentStep(3) // Chuyển sang ending screen
  }

  const handleOpenGift = () => {
    // Pháo hoa nổ
    const count = 200
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999
    }

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      })
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    })

    fire(0.2, {
      spread: 60,
    })

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8,
    })

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
    })

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    })

    setShowGift(true)
    setCurrentStep(0)
  }

  return (
    <div className={styles.container}>
      <audio ref={audioRef} loop>
        <source src="/music/videoplayback.weba" type="audio/webm" />
      </audio>

      {cinemaMode && (
        <button className={styles.musicToggle} onClick={toggleMusic}>
          {isPlaying ? '🔊' : '🔇'}
        </button>
      )}

      {cinemaMode && <div className={styles.cinemaOverlay}></div>}

      <div className={styles.backgroundPattern}>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={styles.circle}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${50 + Math.random() * 150}px`,
              height: `${50 + Math.random() * 150}px`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      <div className={styles.content}>
        {/* Section 1: Love Letter */}
        <div className={styles.letterSection}>
          <div className={styles.letterCard}>
            <div className={styles.letterHeader}>
              <span className={styles.envelope}>💌</span>
              <h2 className={styles.letterTitle}>Gửi cô bé của anh</h2>
            </div>
            
            <div className={styles.letterBody}>
              <p className={styles.paragraph}>
                <strong>Em yêu thương nhất của anh,</strong>
              </p>
              
              <p className={styles.paragraph}>
                Anh xin lỗi vì đã để em phải đón sinh nhật một mình ở xứ người. 
                Dù khoảng cách hàng nghìn km ngăn cách, nhưng tình yêu của anh 
                dành cho em không hề bị giới hạn bởi không gian hay thời gian.
              </p>

              <p className={styles.paragraph}>
                23 tuổi - một con số đẹp cho một cô gái đẹp. Anh chúc em tuổi mới 
                luôn tràn đầy năng lượng, luôn tỏa sáng như chính cái tên của em.
                Chúc em gặt hái được nhiều thành công trong sự nghiệp, học tập 
                và cuộc sống.
              </p>

              <p className={styles.paragraph}>
                Anh biết em đang cố gắng rất nhiều ở Hàn Quốc. Anh tự hào về em 
                lắm! Hãy tin vào bản thân mình, em sẽ chinh phục được tất cả.
              </p>

              <p className={styles.paragraph}>
                Dù không thể ở bên em trong ngày đặc biệt này, nhưng trái tim anh 
                luôn hướng về em. Anh đã chuẩn bị một món quà nhỏ cho em, hy vọng 
                nó sẽ làm em mỉm cười.
              </p>

              <p className={styles.paragraph}>
                <strong>Yêu em nhiều lắm! ❤️</strong>
              </p>

              <p className={styles.signature}>
                - Kẻ đánh cắp thời gian của em -
              </p>
            </div>
          </div>
        </div>

        {/* Section 2: Gift Box */}
        <div className={styles.giftSection}>
          {!showGift ? (
            <div className={styles.giftBox} onClick={handleOpenGift}>
              <div className={styles.giftIcon}>🎁</div>
              <h3 className={styles.giftTitle}>Món quà đặc biệt</h3>
              <p className={styles.giftHint}>Nhấn vào để mở quà nhé! ✨</p>
              <div className={styles.clickIndicator}>👆</div>
            </div>
          ) : (
            <>
              {/* Cinema Mode Gallery */}
              {cinemaMode && !showEnding && (
                <div className={styles.cinemaGallery}>
                  <button className={styles.cinemaClose} onClick={() => {
                    setCinemaMode(false)
                    setCurrentStep(1)
                    setShowEnding(false)
                    if (audioRef.current) {
                      audioRef.current.pause()
                      setIsPlaying(false)
                    }
                  }}>
                    ✕
                  </button>

                  <div className={styles.cinemaImageContainer}>
                    <button 
                      className={styles.cinemaNavButton} 
                      onClick={prevImage}
                      disabled={currentImageIndex === 0}
                    >
                      ❮
                    </button>
                    <img 
                      src={memories[currentImageIndex]} 
                      alt={`Memory ${currentImageIndex + 1}`}
                      className={styles.cinemaImage}
                    />
                    <button 
                      className={styles.cinemaNavButton} 
                      onClick={nextImage}
                    >
                      {currentImageIndex === memories.length - 1 ? '✓' : '❯'}
                    </button>
                  </div>

                  <div className={styles.cinemaCounter}>
                    {currentImageIndex + 1} / {memories.length}
                  </div>

                  <div className={styles.cinemaThumbnails}>
                    {memories.map((img, index) => (
                      <div
                        key={index}
                        className={`${styles.cinemaThumbnail} ${index === currentImageIndex ? styles.activeCinemaThumbnail : ''}`}
                        onClick={() => {
                          setCurrentImageIndex(index)
                          setShowEnding(false)
                        }}
                      >
                        <img src={img} alt={`Thumbnail ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Ending Screen in Cinema */}
              {cinemaMode && showEnding && (
                <div className={styles.cinemaGallery}>
                  <div className={styles.endingScreen}>
                    <div className={styles.endingContent}>
                      <div className={styles.endingIcon}>💝</div>
                      <h2 className={styles.endingTitle}>Cảm Ơn Em Đã Xem Hết!</h2>
                      <p className={styles.endingMessage}>
                        Đây là tất cả những khoảnh khắc đẹp nhất mà anh muốn lưu giữ mãi.
                        <br />
                        Mỗi bức ảnh đều là một kỷ niệm, một nụ cười, một hạnh phúc nhỏ của chúng ta.
                      </p>
                      <div className={styles.endingStats}>
                        <div className={styles.endingStat}>
                          <div className={styles.endingStatNumber}>{memories.length}</div>
                          <div className={styles.endingStatLabel}>Kỷ niệm đẹp</div>
                        </div>
                        <div className={styles.endingStat}>
                          <div className={styles.endingStatNumber}>∞</div>
                          <div className={styles.endingStatLabel}>Yêu em nhiều hơn</div>
                        </div>
                      </div>
                      <p className={styles.endingQuote}>
                        <em>"Dù xa cách, dù thời gian trôi, những khoảnh khắc này sẽ mãi trong tim anh.
                        <br />
                        Em là điều tuyệt vời nhất đời anh. Yêu em! 💕"</em>
                      </p>
                      <div className={styles.endingButtons}>
                        <button className={styles.endingButton} onClick={() => {
                          setCurrentImageIndex(0)
                          setShowEnding(false)
                        }}>
                          Xem lại từ đầu
                        </button>
                        <button className={styles.endingButton} onClick={handleFinishGallery}>
                          Kết thúc
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Ending Section (After exiting cinema) */}
              {currentStep === 3 && (
                <div className={styles.finalEndingSection}>
                  <div className={styles.finalEndingCard}>
                    <div className={styles.finalEndingIcon}>🎊</div>
                    <h2 className={styles.finalEndingTitle}>
                      Cảm Ơn Em Đã Đến Với Anh! 💖
                    </h2>
                    <p className={styles.finalEndingText}>
                      Đây không chỉ là một trang web sinh nhật đơn giản, 
                      mà là những gì anh muốn nói với em từ đáy lòng.
                    </p>
                    <div className={styles.finalEndingMessage}>
                      <p>
                        <strong>23 tuổi</strong> - Một cột mốc mới trong cuộc đời em
                      </p>
                      <p>
                        Anh chúc em luôn tươi trẻ, xinh đẹp, và hạnh phúc mỗi ngày.
                      </p>
                      <p>
                        Dù ở Hàn Quốc hay bất cứ nơi đâu, anh luôn ở bên em.
                      </p>
                      <p>
                        <strong>Yêu em vô cùng! ❤️❤️❤️</strong>
                      </p>
                    </div>
                    <div className={styles.finalHeart}>💝</div>
                  </div>
                </div>
              )}

              {/* Step-by-step sections */}
              {!cinemaMode && (
                <>
                  {/* Section 3: Journey Timeline */}
                  {currentStep >= 0 && (
                    <div className={styles.journeySection}>
                      <div className={styles.sectionCard}>
                        <div className={styles.mapHeader}>
                          <span className={styles.mapIcon}>🗺️</span>
                          <h3 className={styles.sectionTitle}>Hành Trình Của Chúng Ta</h3>
                          <p className={styles.sectionSubtitle}>Từ những kỷ niệm đẹp đến ước mơ tương lai...</p>
                        </div>

                        <div className={styles.timeline}>
                          <div className={styles.timelineItem}>
                            <div className={styles.timelineDot}></div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineIcon}>💕</div>
                              <h4 className={styles.timelineTitle}>Ngày Đầu Tiên</h4>
                              <p className={styles.timelineText}>
                                Ngày mà cuộc đời anh thay đổi, khi em bước vào và làm mọi thứ 
                                trở nên rực rỡ hơn. Mỗi khoảnh khắc bên em đều là điều kỳ diệu.
                              </p>
                            </div>
                          </div>

                          <div className={styles.timelineItem}>
                            <div className={styles.timelineDot}></div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineIcon}>🎂</div>
                              <h4 className={styles.timelineTitle}>Hôm Nay - 11/01/2026</h4>
                              <p className={styles.timelineText}>
                                Sinh nhật thứ 23 của em! Dù xa cách, nhưng trái tim anh luôn 
                                ở bên em. Chúc em tuổi mới tràn đầy niềm vui và thành công!
                              </p>
                            </div>
                          </div>

                          <div className={styles.timelineItem}>
                            <div className={styles.timelineDot}></div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineIcon}>✈️</div>
                              <h4 className={styles.timelineTitle}>Ngày Gặp Lại</h4>
                              <p className={styles.timelineText}>
                                Anh đang cố gắng để sớm được gặp em. Ngày đó sẽ là ngày đẹp nhất, 
                                khi mình được ôm nhau và chia sẻ mọi điều đã trải qua!
                              </p>
                            </div>
                          </div>

                          <div className={styles.timelineItem}>
                            <div className={styles.timelineDot}></div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineIcon}>🏠</div>
                              <h4 className={styles.timelineTitle}>Tương Lai Cùng Nhau</h4>
                              <p className={styles.timelineText}>
                                Một ngôi nhà nhỏ, những buổi sáng cùng uống cà phê, nấu ăn cùng nhau,
                                và tạo nên vô vàn kỷ niệm đẹp. Đó là ước mơ của anh!
                              </p>
                            </div>
                          </div>

                          <div className={styles.timelineItem}>
                            <div className={styles.timelineDot}></div>
                            <div className={styles.timelineContent}>
                              <div className={styles.timelineIcon}>💍</div>
                              <h4 className={styles.timelineTitle}>Mãi Mãi Bên Nhau</h4>
                              <p className={styles.timelineText}>
                                Một ngày nào đó, anh sẽ cầm tay em và nói: "Em có muốn cùng anh 
                                viết nên câu chuyện đẹp nhất của cuộc đời không?"
                              </p>
                            </div>
                          </div>
                        </div>

                        {currentStep === 0 && (
                          <button className={styles.nextButton} onClick={nextStep}>
                            Tiếp theo ❯
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Section 4: Love Counter */}
                  {currentStep >= 1 && (
                    <div className={styles.counterSection}>
                      <div className={styles.loveCounter}>
                        <div className={styles.counterIcon}>💝</div>
                        <h4 className={styles.counterTitle}>Tình Yêu Đo Lường Được Không?</h4>
                        <div className={styles.counterStats}>
                          <div className={styles.statItem}>
                            <div className={styles.statNumber}>∞</div>
                            <div className={styles.statLabel}>Ngày yêu em</div>
                          </div>
                          <div className={styles.statItem}>
                            <div className={styles.statNumber}>24/7</div>
                            <div className={styles.statLabel}>Nghĩ về em</div>
                          </div>
                          <div className={styles.statItem}>
                            <div className={styles.statNumber}>100%</div>
                            <div className={styles.statLabel}>Chân thành</div>
                          </div>
                        </div>
                        <p className={styles.counterMessage}>
                          Có những thứ không thể đong đếm, nhưng anh muốn em biết: 
                          <strong> Em là cả thế giới của anh!</strong> 🌍❤️
                        </p>

                        <div className={styles.navigationButtons}>
                          {currentStep > 0 && (
                            <button className={styles.prevButton} onClick={prevStep}>
                              ❮ Quay lại
                            </button>
                          )}
                          {currentStep === 1 && (
                            <button className={styles.nextButton} onClick={nextStep}>
                              Xem kỷ niệm ❯
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Section 5: Gallery Preview */}
                  {currentStep >= 2 && (
                    <div className={styles.gallerySection}>
                      <div className={styles.memoryGallery}>
                        <div className={styles.galleryHeader}>
                          <span className={styles.galleryIcon}>📸</span>
                          <h4 className={styles.galleryTitle}>Khoảnh Khắc Của Chúng Ta</h4>
                          <p className={styles.gallerySubtitle}>Nhấn vào để xem toàn màn hình...</p>
                        </div>

                        <div className={styles.galleryPreview} onClick={() => setCinemaMode(true)}>
                          <img 
                            src={memories[0]} 
                            alt="Preview"
                            className={styles.previewImage}
                          />
                          <div className={styles.playOverlay}>
                            <div className={styles.playIcon}>▶</div>
                            <p>Xem kỷ niệm của chúng ta</p>
                          </div>
                        </div>

                        <button className={styles.prevButton} onClick={prevStep}>
                          ❮ Quay lại
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!cinemaMode && (
          <div className={styles.footer}>
            <p className={styles.footerText}>
              Made with 💖 by your Time Traveler
            </p>
            <p className={styles.footerDate}>11/01/2026 - Forever & Always</p>
          </div>
        )}
      </div>
    </div>
  )
}
