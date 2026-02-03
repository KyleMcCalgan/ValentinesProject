// Memories Page JavaScript

// Photo Array - Add your photos here!
// Each object should have: src (path to photo), caption (optional), and date (optional)
const memories = [
    {src: 'photos/IMG_1646.JPG'},
    {src: 'photos/IMG_1593.JPG'},
    {src: 'photos/IMG_1820.JPG'},
    {src: 'photos/IMG-20240317-WA0009.jpg'},
    {src: 'photos/20240625_124007.jpg'},
    {src: 'photos/IMG-20240627-WA0005.jpg'},
    {src: 'photos/IMG-20240628-WA0036.jpg'},
    {src: 'photos/IMG-20240707-WA0040.jpg'},
    {src: 'photos/20240918_120156.jpg'},
    {src: 'photos/20241218_133834.jpg'},
    {src: 'photos/20241218_152011.jpg'},
    {src: 'photos/20241222_173425.jpg'},
    {src: 'photos/IMG-20241222-WA0002.jpg'},
    {src: 'photos/IMG-20241222-WA0006.jpg'},
    {src: 'photos/IMG-20241222-WA0019.jpg'},
    {src: 'photos/IMG-20241222-WA0009.jpg'},
    {src: 'photos/IMG-20241222-WA0027.jpg'},
    {src: 'photos/IMG-20241222-WA0035.jpg'},
    {src: 'photos/IMG-20241222-WA0033.jpg'},
    {src: 'photos/IMG-20250705-WA0018.jpg'},
    {src: 'photos/IMG-20250719-WA0005.jpeg'},
    {src: 'photos/IMG-20250721-WA0006.jpg'},
    {src: 'photos/IMG-20250912-WA0033.jpg'},
    {src: 'photos/IMG-20250916-WA0055.jpg'},
    {src: 'photos/IMG-20250916-WA0050.jpg'},
    {src: 'photos/IMG-20250916-WA0054.jpg'},
    {src: 'photos/IMG-20250916-WA0102.jpg'},
    {src: 'photos/20251101_004602.jpg'},
    {src: 'photos/IMG-20251103-WA0033.jpg'},
    {src: 'photos/IMG-20251105-WA0036.jpg'},
    {src: 'photos/IMG-20251105-WA0024.jpg'},
    {src: 'photos/IMG-20251105-WA0028.jpg'},
    {src: 'photos/20251207_183036.jpg'},
    {src: 'photos/20251207_183114.jpg'},
    {src: 'photos/IMG_2065.JPG'},
    {src: 'photos/IMG_2142.JPG'},
    {src: 'photos/IMG_2145.JPG'},
    {src: 'photos/Screenshot_20260122_224834_WhatsApp.jpg'},
    {src: 'photos/KentonSunset.jpeg'},
    {src: 'photos/deck.jpeg'},
    {src: 'photos/deckupwards.jpeg'},
    {src: 'photos/bushPath.jpeg'},
    {src: 'photos/bridge.jpeg'},
    {src: 'photos/food.jpeg'},
    {src: 'photos/IMG-20260116-WA0021.jpg'},
    {src: 'photos/IMG-20260116-WA0026.jpg'},
    {src: 'photos/IMG-20260116-WA0013.jpg'},
    {src: 'photos/IMG-20260116-WA0014.jpg'},
    {src: 'photos/IMG-20260116-WA0004.jpg'},
    {src: 'photos/IMG-20251201-WA0024.jpg', caption: "Had to include this picture"},
    {src: 'photos/IMG-20251212-WA0025.jpg'},
    {src: 'photos/IMG-20251102-WA0015.jpg'},
    {src: 'photos/IMG-20250916-WA0102(1).jpg'},
    {src: 'photos/IMG-20250916-WA0059.jpg'},
    {src: 'photos/IMG-20250916-WA0049.jpg'},
    {src: 'photos/IMG-20250815-WA0010.jpg'},
    {src: 'photos/IMG-20250705-WA0008.jpg'},
    {src: 'photos/IMG-20250705-WA0002.jpg'},
    {src: 'photos/IMG-20250512-WA0074.jpg'},
    {src: 'photos/IMG-20250225-WA0003.jpg'},
    {src: 'photos/IMG-20250103-WA0010.jpg'},
    {src: 'photos/IMG-20241103-WA0016.jpg'},
    {src: 'photos/IMG-20241103-WA0017.jpg'},
    {src: 'photos/IMG-20241102-WA0005.jpg'},
    {src: 'photos/IMG-20241103-WA0030.jpg'},
    {src: 'photos/IMG-20240911-WA0042.jpg'},
    {src: 'photos/IMG-20240811-WA0009.jpg'},
    {src: 'photos/IMG-20240707-WA0037.jpg'},
    {src: 'photos/IMG-20240628-WA0035.jpg'},
    {src: 'photos/IMG-20240618-WA0079.jpg'},
];

// DOM Elements
const photoGallery = document.getElementById('photoGallery');
const noPhotosMessage = document.getElementById('noPhotosMessage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carouselIndicators = document.getElementById('carouselIndicators');
const photoCounter = document.getElementById('photoCounter');

// Carousel state
let currentIndex = 0;

// Initialize
function init() {
    if (memories.length === 0) {
        // Show "no photos" message
        showNoPhotosMessage();
    } else {
        // Generate photo gallery
        generateGallery();
        generateIndicators();
        showSlide(0);
        setupNavigation();
    }
}

// Show No Photos Message
function showNoPhotosMessage() {
    photoGallery.classList.add('hidden');
    noPhotosMessage.classList.remove('hidden');
    // Hide carousel controls when no photos
    document.querySelector('.carousel-container').style.display = 'none';
    carouselIndicators.style.display = 'none';
    photoCounter.style.display = 'none';
}

// Generate Photo Gallery
function generateGallery() {
    noPhotosMessage.classList.add('hidden');
    photoGallery.classList.remove('hidden');

    memories.forEach((memory, index) => {
        const photoItem = createPhotoItem(memory, index);
        photoGallery.appendChild(photoItem);
    });
}

// Generate Carousel Indicators (dots)
function generateIndicators() {
    memories.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        dot.setAttribute('aria-label', `Go to photo ${index + 1}`);
        dot.addEventListener('click', () => showSlide(index));
        carouselIndicators.appendChild(dot);
    });
}

// Show specific slide
function showSlide(index) {
    const slides = document.querySelectorAll('.photo-item');
    const dots = document.querySelectorAll('.carousel-dot');

    // Wrap around
    if (index >= memories.length) index = 0;
    if (index < 0) index = memories.length - 1;

    currentIndex = index;

    // Hide all slides and show current
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === currentIndex) {
            slide.classList.add('active');
        }
    });

    // Update indicators
    dots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === currentIndex) {
            dot.classList.add('active');
        }
    });

    // Update photo counter
    photoCounter.textContent = `${currentIndex + 1} / ${memories.length}`;
}

// Navigation functions
function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

// Setup navigation event listeners
function setupNavigation() {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });
}

// Create Individual Photo Item
function createPhotoItem(memory, index) {
    // Create container div
    const photoItem = document.createElement('div');
    photoItem.classList.add('photo-item');

    // Create image container for consistent sizing
    const imgContainer = document.createElement('div');
    imgContainer.classList.add('photo-img-container');

    // Create image element
    const img = document.createElement('img');
    img.classList.add('photo-img');
    img.src = memory.src;
    img.alt = memory.caption || `Memory ${index + 1}`;

    // Add loading attribute for lazy loading
    img.loading = 'lazy';

    // Error handling for missing images
    img.onerror = function() {
        this.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect width="400" height="300" fill="%23FFE4E1"/%3E%3Ctext x="50%25" y="50%25" font-family="Arial" font-size="20" fill="%23C41E3A" text-anchor="middle" dominant-baseline="middle"%3EImage not found%3C/text%3E%3C/svg%3E';
        this.alt = 'Image not found';
    };

    imgContainer.appendChild(img);
    photoItem.appendChild(imgContainer);

    // Add caption if exists
    if (memory.caption) {
        const caption = document.createElement('div');
        caption.classList.add('photo-caption');
        caption.textContent = memory.caption;
        photoItem.appendChild(caption);
    }

    // Add date if exists
    if (memory.date) {
        const date = document.createElement('div');
        date.classList.add('photo-date');
        date.textContent = memory.date;
        photoItem.appendChild(date);
    }

    return photoItem;
}

// Optional: Add click to view full size
function addFullSizeView() {
    const images = document.querySelectorAll('.photo-img');

    images.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', () => {
            // Open image in new tab
            window.open(img.src, '_blank');
        });
    });
}

// Touch/swipe support for mobile
function setupTouchNavigation() {
    let touchStartX = 0;
    let touchEndX = 0;

    photoGallery.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    photoGallery.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left = next
            } else {
                prevSlide(); // Swipe right = previous
            }
        }
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        addFullSizeView();
        setupTouchNavigation();
    });
} else {
    init();
    addFullSizeView();
    setupTouchNavigation();
}

// Export for potential use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { memories, generateGallery };
}
