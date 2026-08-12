import { useEffect, useState } from 'react'
import hospitalImage from '../assets/images/hospital.jpg'

const galleryImage = {
  src: hospitalImage,
  alt: 'DNYANSUDHA MULTISPECIALITY HOSPITAL exterior',
  category: 'Hospital',
}

function Gallery() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  useEffect(() => {
    if (!isLightboxOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLightboxOpen])

  return (
    <section className="gallery-section section section-surface" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Gallery</span>
          <h2>Hospital overview</h2>
        </div>

        <div className="gallery-grid single-image-grid" aria-label="Hospital gallery image">
          <button
            type="button"
            className="gallery-item reveal-card"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`Open gallery image: ${galleryImage.alt}`}
          >
            <img src={galleryImage.src} alt={galleryImage.alt} />
            <span className="gallery-caption">{galleryImage.category}</span>
          </button>
        </div>
      </div>

      {isLightboxOpen && (
        <div className="lightbox" onClick={() => setIsLightboxOpen(false)} role="dialog" aria-modal="true" aria-label="Hospital image lightbox">
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={() => setIsLightboxOpen(false)} aria-label="Close image viewer">
              ×
            </button>

            <img src={galleryImage.src} alt={galleryImage.alt} className="lightbox-image" />

            <div className="lightbox-meta">
              <span>{galleryImage.category}</span>
              <strong>{galleryImage.alt}</strong>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
