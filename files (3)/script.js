// ==================== DATA STRUCTURE ====================

// INTRO DIALOGUE - Easy to edit
const introDialogue = [
    "Hey Stranger! turn up yo volume and tap to start",
    "Hello I'm PENGU MUTHILAL",
    "Me and my HOOMAN prepared special quests for you!",
    "Are you ready to begin our adventure?",
    "Tap anywhere and BEGIN THE HUNT..."
];

// QUEST DATA - Sequential unlocking (Quest 1 starts unlocked)
const quests = [
    {
        id: 1,
        title: "Quest Location 1",
        icon: "🎀",
        latitude: 18.4722,
        longitude: 73.9090,
        status: "available",
        progress: "0/1"
    },
    {
        id: 2,
        title: "Quest Location 2",
        icon: "🎀",
        latitude: 18.4761,
        longitude: 73.9086,
        status: "locked",
        progress: "0/1"
    },
    {
        id: 3,
        title: "Quest Location 3",
        icon: "🎀",
        latitude: 18.4769,
        longitude: 73.9086,
        status: "locked",
        progress: "0/1"
    },
    {
        id: 4,
        title: "Quest Location 4",
        icon: "🎀",
        latitude: 18.4650,
        longitude: 73.9076,
        status: "locked",
        progress: "0/1"
    },
    {
        id: 5,
        title: "FINAL QUEST",
        icon: "🐸",
        latitude: 18.4722,
        longitude: 73.9090,
        status: "locked",
        progress: "0/1"
    }
];

// FINAL DIALOGUE - Easy to edit
const finalDialogue = [
    "GOOD JOB! You completed the journey! ❤️",
    "You were amazing! SOO PROUD",
    "Now go find him where u started before its too late!!",
    "HAPPY VALENTINES Y'ALL",
    "BEST WISHES ~ P.Muthilal ",
    "GOODBYE!! BBG"
];

// ==================== STATE MANAGEMENT ====================

let currentDialogueIndex = 0;
let currentFinalDialogueIndex = 0;
let isMuted = false;
let currentQuestId = null;
let completionTimeout = null; // Track the completion screen timeout

// Load saved state
function loadState() {
    // TEMPORARILY DISABLED - Force fresh start
    // Uncomment this block after testing to enable saving
    /*
    const savedQuests = localStorage.getItem('penguinQuests');
    if (savedQuests) {
        try {
            const saved = JSON.parse(savedQuests);
            quests.forEach((quest, index) => {
                if (saved[index]) {
                    quest.status = saved[index].status;
                    quest.progress = saved[index].progress;
                }
            });
            console.log('State loaded from localStorage');
        } catch (e) {
            console.error('Error loading state:', e);
            localStorage.removeItem('penguinQuests');
        }
    }
    */
    console.log('State loading disabled - using default values');
}

// Save state
function saveState() {
    try {
        localStorage.setItem('penguinQuests', JSON.stringify(quests));
        console.log('State saved to localStorage');
    } catch (e) {
        console.error('Error saving state:', e);
    }
}

// ==================== AUDIO MANAGEMENT ====================

const bgMusic = document.getElementById('bgMusic');
const yaySound = document.getElementById('yaySound');
const finalSong = document.getElementById('finalSong');
const muteBtn = document.getElementById('muteBtn');

bgMusic.volume = 0.3;
yaySound.volume = 0.5;
finalSong.volume = 0.4;

muteBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    bgMusic.muted = isMuted;
    yaySound.muted = isMuted;
    finalSong.muted = isMuted;
    muteBtn.textContent = isMuted ? '🔇' : '🔊';
});

function playBgMusic() {
    bgMusic.play().catch(e => console.log('Audio play failed:', e));
}

function pauseBgMusic() {
    bgMusic.pause();
}

function playYaySound() {
    yaySound.currentTime = 0;
    yaySound.play().catch(e => console.log('Audio play failed:', e));
}

function switchToFinalSong() {
    bgMusic.pause();
    finalSong.play().catch(e => console.log('Audio play failed:', e));
}

// ==================== SCREEN MANAGEMENT ====================

function showScreen(screenId) {
    console.log('Switching to screen:', screenId);
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        console.log('Screen switched successfully to:', screenId);
    } else {
        console.error('Screen not found:', screenId);
    }
}

// ==================== INTRO SCREEN ====================

const dialogueText = document.getElementById('dialogueText');
const playNowBtn = document.getElementById('playNowBtn');
const introScreen = document.getElementById('introScreen');

function startIntro() {
    currentDialogueIndex = 0;
    showDialogue();
}

function showDialogue() {
    if (currentDialogueIndex < introDialogue.length) {
        dialogueText.textContent = introDialogue[currentDialogueIndex];
    } else {
        playNowBtn.classList.remove('hidden');
    }
}

// Tap anywhere to advance dialogue
introScreen.addEventListener('click', (e) => {
    if (e.target === playNowBtn) return;
    
    if (currentDialogueIndex === 0) {
        playBgMusic();
    }
    
    currentDialogueIndex++;
    showDialogue();
});

// Play Now button
playNowBtn.addEventListener('click', () => {
    console.log('Play Now clicked');
    showScreen('questScreen');
    renderQuests();
});

// ==================== QUEST SCREEN ====================

const questList = document.getElementById('questList');
const questDialogue = document.getElementById('questDialogue');

function updateQuestDialogue() {
    const completedCount = quests.filter(q => q.status === 'completed').length;
    
    const dialogues = [
        "YOU GOO GIRLLL !!! 🫶 I'm right here",
        "Great! Keep going to complete more!",
        "You're halfway through!",
        "Almost there, just a bit more!",
        "This one's SPECIAL!",
        "GOOD JOB! All quests completed! PROUD OF YOU"
    ];
    
    questDialogue.textContent = dialogues[completedCount] || dialogues[0];
}

function renderQuests() {
    console.log('Rendering quests...');
    questList.innerHTML = '';
    
    quests.forEach(quest => {
        console.log(`Rendering quest ${quest.id}:`, quest.status);
        
        const card = document.createElement('div');
        card.className = `quest-card ${quest.status === 'locked' ? 'locked' : ''} ${quest.status === 'completed' ? 'completed' : ''}`;
        
        const info = document.createElement('div');
        info.className = 'quest-info';
        
        const icon = document.createElement('div');
        icon.className = 'quest-icon';
        icon.textContent = quest.icon;
        
        const details = document.createElement('div');
        details.className = 'quest-details';
        
        const title = document.createElement('div');
        title.className = 'quest-title';
        title.textContent = quest.title;
        
        const progress = document.createElement('div');
        progress.className = 'quest-progress';
        progress.textContent = quest.progress;
        
        details.appendChild(title);
        details.appendChild(progress);
        info.appendChild(icon);
        info.appendChild(details);
        card.appendChild(info);
        
        const btn = document.createElement('button');
        btn.className = 'quest-btn';
        
        if (quest.status === 'locked') {
            btn.textContent = 'Locked';
            btn.disabled = true;
        } else if (quest.status === 'completed') {
            btn.textContent = '✓';
            btn.disabled = true;
        } else if (quest.status === 'in_progress') {
            btn.textContent = 'Complete';
            btn.className = 'quest-btn complete-btn';
            btn.onclick = () => {
                console.log('Complete button clicked for quest', quest.id);
                completeQuest(quest.id);
            };
        } else {
            btn.textContent = 'GO';
            btn.onclick = () => {
                console.log('GO button clicked for quest', quest.id);
                startQuest(quest.id);
            };
        }
        
        card.appendChild(btn);
        questList.appendChild(card);
    });
    
    updateQuestDialogue();
    console.log('Quests rendered successfully');
}

function renderCompletionQuests() {
    const completionQuestList = document.getElementById('completionQuestList');
    completionQuestList.innerHTML = '';
    
    quests.forEach(quest => {
        const card = document.createElement('div');
        card.className = `quest-card ${quest.status === 'locked' ? 'locked' : ''} ${quest.status === 'completed' ? 'completed' : ''}`;
        
        const info = document.createElement('div');
        info.className = 'quest-info';
        
        const icon = document.createElement('div');
        icon.className = 'quest-icon';
        icon.textContent = quest.icon;
        
        const details = document.createElement('div');
        details.className = 'quest-details';
        
        const title = document.createElement('div');
        title.className = 'quest-title';
        title.textContent = quest.title;
        
        const progress = document.createElement('div');
        progress.className = 'quest-progress';
        progress.textContent = quest.progress;
        
        details.appendChild(title);
        details.appendChild(progress);
        info.appendChild(icon);
        info.appendChild(details);
        card.appendChild(info);
        
        const btn = document.createElement('button');
        btn.className = 'quest-btn';
        
        if (quest.status === 'locked') {
            btn.textContent = 'Locked';
            btn.disabled = true;
        } else if (quest.status === 'completed') {
            btn.textContent = '✓';
            btn.disabled = true;
        } else {
            btn.textContent = 'GO';
            btn.onclick = () => startQuest(quest.id);
        }
        
        card.appendChild(btn);
        completionQuestList.appendChild(card);
    });
}

function startQuest(questId) {
    console.log('=== START QUEST CALLED ===');
    console.log('Quest ID:', questId);
    
    // CRITICAL FIX: Clear any pending completion screen timeout
    if (completionTimeout) {
        clearTimeout(completionTimeout);
        completionTimeout = null;
        console.log('Cleared pending completion timeout');
    }
    
    currentQuestId = questId;
    const quest = quests.find(q => q.id === questId);
    console.log('Quest found:', quest);
    
    // Special handling for Quest 5
    if (questId === 5) {
        console.log('Quest 5 - Going to final screen');
        switchToFinalSong();
        showScreen('finalScreen');
        startFinalDialogue();
        return;
    }
    
    // Update quest status
    quest.status = 'in_progress';
    console.log('Quest status updated to in_progress');
    saveState();
    
    // Build map URL
    const mapUrl = `https://www.google.com/maps?q=${quest.latitude},${quest.longitude}&z=15&output=embed`;
    console.log('Map URL:', mapUrl);
    
    // Set iframe src
    const mapIframe = document.getElementById('mapIframe');
    if (mapIframe) {
        mapIframe.src = mapUrl;
        console.log('Map iframe src set');
    } else {
        console.error('Map iframe not found!');
    }
    
    // Pause music
    pauseBgMusic();
    console.log('Music paused');
    
    // Show map screen
    console.log('About to show map screen...');
    showScreen('mapScreen');
    console.log('=== START QUEST COMPLETE ===');
}

function completeQuest(questId) {
    console.log('Completing quest:', questId);
    const quest = quests.find(q => q.id === questId);
    const questIndex = quests.findIndex(q => q.id === questId);
    
    quest.status = 'completed';
    quest.progress = '1/1';
    
    // Unlock next quest
    if (questIndex < quests.length - 1) {
        quests[questIndex + 1].status = 'available';
        console.log(`Unlocked quest ${quests[questIndex + 1].id}`);
    }
    
    saveState();
    playYaySound();
    createConfetti();
    
    const completionDialogue = document.getElementById('completionDialogue');
    completionDialogue.textContent = 'LESSGOOO U DID IT YAY!!';
    
    renderCompletionQuests();
    showScreen('completionScreen');
    
    // Store timeout reference so we can clear it if needed
    completionTimeout = setTimeout(() => {
        completionTimeout = null;
        showScreen('questScreen');
        renderQuests();
    }, 3000);
}

// ==================== MAP SCREEN ====================

const openMapBtn = document.getElementById('openMapBtn');
const closeMapBtn = document.getElementById('closeMapBtn');

openMapBtn.addEventListener('click', () => {
    console.log('Open Map button clicked');
    const quest = quests.find(q => q.id === currentQuestId);
    if (quest) {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${quest.latitude},${quest.longitude}`;
        console.log('Opening external map:', url);
        window.open(url, '_blank');
    }
});

closeMapBtn.addEventListener('click', () => {
    console.log('Close button clicked');
    playBgMusic();
    showScreen('questScreen');
    renderQuests();
});

// ==================== FINAL SCREEN ====================

const finalDialogueText = document.getElementById('finalDialogueText');
const finalScreen = document.getElementById('finalScreen');

function startFinalDialogue() {
    currentFinalDialogueIndex = 0;
    showFinalDialogue();
}

function showFinalDialogue() {
    if (currentFinalDialogueIndex < finalDialogue.length) {
        finalDialogueText.textContent = finalDialogue[currentFinalDialogueIndex];
    }
}

finalScreen.addEventListener('click', () => {
    currentFinalDialogueIndex++;
    if (currentFinalDialogueIndex < finalDialogue.length) {
        showFinalDialogue();
    } else {
        let volume = finalSong.volume;
        const fadeOut = setInterval(() => {
            if (volume > 0.05) {
                volume -= 0.05;
                finalSong.volume = volume;
            } else {
                clearInterval(fadeOut);
                finalSong.pause();
            }
        }, 100);
    }
});

// ==================== CONFETTI ====================

function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#4a90e2', '#63cdda'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 3500);
    }
}

// ==================== INITIALIZATION ====================

window.addEventListener('load', () => {
    console.log('=== APP LOADING ===');
    loadState();
    startIntro();
    console.log('Initial quest states:');
    quests.forEach(q => console.log(`Quest ${q.id}: ${q.status}`));
    console.log('=== APP LOADED ===');
});

// Add global error handler
window.addEventListener('error', (e) => {
    console.error('GLOBAL ERROR:', e.message, e.filename, e.lineno, e.colno, e.error);
});
