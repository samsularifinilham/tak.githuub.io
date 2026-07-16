// Gallery variables (global)
let currentImageIndex = 0;
let imageSources = [];

// Gallery modal functionality with slideshow
function showImage(index) {
    const modalImg = document.getElementById('modalImage');
    if (modalImg && imageSources.length > 0) {
        modalImg.src = imageSources[index];
        currentImageIndex = index;
    }
}

function showNext() {
    if (imageSources.length > 0) {
        currentImageIndex = (currentImageIndex + 1) % imageSources.length;
        showImage(currentImageIndex);
    }
}

function showPrev() {
    if (imageSources.length > 0) {
        currentImageIndex = (currentImageIndex - 1 + imageSources.length) % imageSources.length;
        showImage(currentImageIndex);
    }
}

// Smooth scroll for navigation
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation to elements
    const elements = document.querySelectorAll('.nav-card, .card, .pengurus-card, .gallery-item');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add('fade-in');
    });

    // Hamburger menu functionality
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const closeBtn = document.getElementById('closeBtn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', function() {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Gallery modal functionality
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('galleryModal');
    const modalClose = document.querySelector('.modal-close');

    if (galleryItems.length > 0 && modal) {
        // Get all image sources
        imageSources = Array.from(galleryItems).map(item => item.querySelector('img').src);

        galleryItems.forEach((item, index) => {
            item.addEventListener('click', function() {
                currentImageIndex = index;
                showImage(currentImageIndex);
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        // Add keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (modal.classList.contains('active')) {
                if (e.key === 'ArrowRight') {
                    showNext();
                } else if (e.key === 'ArrowLeft') {
                    showPrev();
                } else if (e.key === 'Escape') {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            }
        });

        modalClose.addEventListener('click', function() {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Add touch feedback for mobile
    const cards = document.querySelectorAll('.nav-card');
    cards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        card.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
});

// Back to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Share functionality
function sharePage(platform) {
    const url = window.location.href;
    const title = document.title;
    
    switch(platform) {
        case 'whatsapp':
            window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
            break;
        case 'instagram':
            // Instagram doesn't support direct sharing, just show alert
            alert('Ikuti kami di Instagram: @pmrwira_sagaranten');
            break;
    }
}