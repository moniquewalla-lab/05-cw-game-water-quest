// Add click handler for level 1 container
document.addEventListener('DOMContentLoaded', function() {
    const level1Container = document.querySelector('#level1-container');
    
    if (level1Container) {
        level1Container.onclick = function() {
            window.location.href = 'level-start.html?level=1';
        };
        
        // Add pointer cursor to indicate it's clickable
        level1Container.style.cursor = 'pointer';
    }
});
