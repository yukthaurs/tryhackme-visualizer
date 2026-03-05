// Level System Configuration
const LEVELS = [
    {
        name: "🧛 Baby Hacker",
        badge: "Newborn Vampire",
        minRooms: 0,
        maxRooms: 10,
        emoji: "🧛‍♀️",  // Changed!
        color: "#1a1a1a"
    },
    {
        name: "🦇 Script Bat",
        badge: "Night Crawler",
        minRooms: 11,
        maxRooms: 25,
        emoji: "🦇",  // Changed!
        color: "#2d1b4e"
    },
    {
        name: "😈 Dark Hacker",
        badge: "Demon Coder",
        minRooms: 26,
        maxRooms: 50,
        emoji: "😈",  // Changed!
        color: "#8b0000"
    },
    {
        name: "💀 Elite Reaper",
        badge: "Death.exe",
        minRooms: 51,
        maxRooms: 100,
        emoji: "💀",  // Changed!
        color: "#000000"
    },
    {
        name: "👹 Cyber Demon",
        badge: "LEGENDARY ONI",
        minRooms: 101,
        maxRooms: 999999,
        emoji: "👹",  // Changed!
        color: "#8b0000"
    }
];

// Get user's level based on rooms completed
function getUserLevel(rooms) {
    for (let level of LEVELS) {
        if (rooms >= level.minRooms && rooms <= level.maxRooms) {
            return level;
        }
    }
    return LEVELS[0]; // Default to baby if something goes wrong
}

// Get next level
function getNextLevel(currentLevel) {
    const currentIndex = LEVELS.findIndex(l => l.name === currentLevel.name);
    if (currentIndex < LEVELS.length - 1) {
        return LEVELS[currentIndex + 1];
    }
    return null; // Already at max level
}

// Calculate progress to next level
function calculateProgress(rooms, currentLevel, nextLevel) {
    if (!nextLevel) {
        return 100; // Max level reached
    }
    
    const currentMin = currentLevel.minRooms;
    const nextMin = nextLevel.minRooms;
    const progress = ((rooms - currentMin) / (nextMin - currentMin)) * 100;
    
    return Math.min(Math.max(progress, 0), 100);
}

// Main function to generate dashboard
function generateDashboard() {
    // Get input values
    const rooms = parseInt(document.getElementById('roomsInput').value) || 0;
    const streak = parseInt(document.getElementById('streakInput').value) || 0;
    const username = document.getElementById('usernameInput').value || "Anonymous Hacker";
    
    // Validate input
    if (rooms < 0) {
        alert('Please enter a valid number of rooms!');
        return;
    }
    
    // Get user's level
    const currentLevel = getUserLevel(rooms);
    const nextLevel = getNextLevel(currentLevel);
    
    // Calculate progress
    const progress = calculateProgress(rooms, currentLevel, nextLevel);
    
    // Hide input section, show dashboard
    document.getElementById('inputSection').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    
    // Update avatar
    const avatarContainer = document.getElementById('avatarContainer');
    avatarContainer.innerHTML = currentLevel.emoji;
    avatarContainer.style.background = currentLevel.color;
    
    // Update level info
    document.getElementById('levelTitle').textContent = currentLevel.name;
    document.getElementById('levelSubtitle').textContent = currentLevel.badge;
    
    // Update stats
    document.getElementById('roomsStat').textContent = rooms;
    document.getElementById('streakStat').textContent = streak;
    
    // Update progress
    if (nextLevel) {
        const roomsToNext = nextLevel.minRooms - rooms;
        document.getElementById('percentStat').textContent = Math.round(progress) + '%';
        document.getElementById('progressFill').style.width = progress + '%';
        document.getElementById('progressText').textContent = 
            `${rooms} / ${nextLevel.minRooms} rooms to ${nextLevel.name}`;
    } else {
        // Max level reached
        document.getElementById('percentStat').textContent = 'MAX!';
        document.getElementById('progressFill').style.width = '100%';
        document.getElementById('progressText').textContent = 'Maximum Level Achieved! 🎉';
    }
    
    // Store data for sharing
    window.currentUserData = {
        username: username,
        rooms: rooms,
        streak: streak,
        level: currentLevel
    };
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Go back to input
function goBack() {
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('inputSection').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Download hacker card as image
function downloadCard() {
    alert('Download feature coming soon! For now, take a screenshot! 📸');
    // TODO: Implement html2canvas to generate image
}

// Share on Twitter
function shareTwitter() {
    const data = window.currentUserData;
    const text = `I'm a ${data.level.name} on TryHackMe! 🎯\n\n` +
                 `✅ ${data.rooms} rooms completed\n` +
                 `🔥 ${data.streak} day streak\n\n` +
                 `Check your level too!`;
    
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(twitterUrl, '_blank');
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                generateDashboard();
            }
        });
    });
});