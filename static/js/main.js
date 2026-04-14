// main.js — students will add JavaScript here as features are built

// Modal functionality
document.addEventListener('DOMContentLoaded', function() {
    const seeHowBtn = document.getElementById('see-how-btn');
    const modal = document.getElementById('how-it-works-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalClose = document.getElementById('modal-close');
    const modalVideo = document.getElementById('modal-video');

    if (seeHowBtn && modal) {
        // Store original video src
        const originalVideoSrc = modalVideo ? modalVideo.src : null;

        // Open modal
        seeHowBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('active');
        });

        // Helper function to close modal and stop video
        function closeModalAndStopVideo() {
            modal.classList.remove('active');
            // Stop video by removing src and restoring it
            if (modalVideo && originalVideoSrc) {
                modalVideo.src = '';
                // Restore after a brief delay to ensure stop is registered
                setTimeout(function() {
                    modalVideo.src = originalVideoSrc;
                }, 100);
            }
        }

        // Close modal on close button
        if (modalClose) {
            modalClose.addEventListener('click', closeModalAndStopVideo);
        }

        // Close modal on overlay click
        if (modalOverlay) {
            modalOverlay.addEventListener('click', closeModalAndStopVideo);
        }

        // Close modal on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModalAndStopVideo();
            }
        });
    }
});
