// Tabs für "Mistelbach & Umgebung"
const tabs = document.querySelectorAll('.tab')
const panels = document.querySelectorAll('.tab-panel')

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab

    tabs.forEach((t) => {
      const active = t === tab
      t.classList.toggle('active', active)
      t.setAttribute('aria-selected', active)
    })

    panels.forEach((p) => {
      const active = p.id === `panel-${target}`
      p.classList.toggle('active', active)
      p.hidden = !active
    })
  })
})

// Lightbox mit Galerie-Navigation
const lightbox = document.getElementById('lightbox')
const lightboxImage = lightbox.querySelector('.lightbox-image')
const lightboxClose = lightbox.querySelector('.lightbox-close')
const lightboxPrev = lightbox.querySelector('.lightbox-prev')
const lightboxNext = lightbox.querySelector('.lightbox-next')
const lightboxCounter = lightbox.querySelector('.lightbox-counter')
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'))
let currentIndex = 0

function showImage(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length
  const item = galleryItems[currentIndex]
  lightboxImage.src = item.dataset.src
  lightboxImage.alt = item.querySelector('img').alt
  lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`
}

function openLightbox(index) {
  showImage(index)
  lightbox.hidden = false
  document.body.style.overflow = 'hidden'
}

function closeLightbox() {
  lightbox.hidden = true
  lightboxImage.src = ''
  document.body.style.overflow = ''
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i))
})

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox()
})
lightboxClose.addEventListener('click', closeLightbox)
lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex - 1) })
lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showImage(currentIndex + 1) })

document.addEventListener('keydown', (e) => {
  if (lightbox.hidden) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') showImage(currentIndex - 1)
  if (e.key === 'ArrowRight') showImage(currentIndex + 1)
})

// Aktuelles Jahr im Footer
document.getElementById('year').textContent = new Date().getFullYear()
