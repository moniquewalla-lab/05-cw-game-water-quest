// Add click handler for level cards
document.addEventListener('DOMContentLoaded', function() {
    // Handle all level cards
    const levelCards = document.querySelectorAll('.level-card');
    
    levelCards.forEach(card => {
        const level = card.dataset.level;
        const isUnlocked = card.classList.contains('unlocked');
        
        if (isUnlocked) {
            card.onclick = function() {
                window.location.href = 'level-start.html?level=' + level;
            };
        }
    });
});
