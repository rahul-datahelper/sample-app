// main.js — students will add JavaScript here as features are built

// Modal functionality
document.addEventListener('DOMContentLoaded', function() {
    const seeHowBtn = document.getElementById('see-how-btn');
    const modal = document.getElementById('how-it-works-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');

    if (seeHowBtn && modal) {
        // Open modal
        seeHowBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('active');
        });

        // Close modal on close button
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                modal.classList.remove('active');
            });
        }

        // Close modal on overlay click
        if (modalOverlay) {
            modalOverlay.addEventListener('click', function() {
                modal.classList.remove('active');
            });
        }

        // Close modal on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
            }
        });
    }
});
