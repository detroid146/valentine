# 🐧 PENGUIN QUEST - FINAL VERSION
## Exact UI Match + 5 Separate Penguin Images

---

## ✅ WHAT'S INCLUDED

Complete website with **5 separate penguin image placeholders**:

### 📁 File Structure:
```
penguin-quest/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── penguin-intro.png       ⚠️ ADD THIS (Intro screen)
│   ├── penguin-quest.png       ⚠️ ADD THIS (Quest board)
│   ├── penguin-map.png         ⚠️ ADD THIS (Map screen)
│   ├── penguin-completion.png  ⚠️ ADD THIS (Completion screen)
│   ├── penguin-final.png       ⚠️ ADD THIS (Final screen)
│   └── README.txt
└── audio/
    ├── bg-music.mp3            ⚠️ ADD THIS
    ├── yay.mp3                 ⚠️ ADD THIS
    ├── final-song.mp3          ⚠️ ADD THIS
    └── README.txt
```

---

## 🐧 PENGUIN IMAGES NEEDED (5 FILES)

### 1. **penguin-intro.png**
- **Screen:** Intro/Welcome screen (Screen 1)
- **Suggested pose:** Waving, greeting, or welcoming
- **Size:** 180x200px recommended
- **Where:** Center of white card, above dialogue

### 2. **penguin-quest.png**
- **Screen:** Quest board (Screen 2)
- **Suggested pose:** Standing normally, neutral
- **Size:** 100x110px recommended
- **Where:** Top of quest board, above "NAME"

### 3. **penguin-map.png**
- **Screen:** Map screen (Screen 3)
- **Suggested pose:** Waiting, looking, pointing
- **Size:** 90x100px recommended
- **Where:** Between dialogue bubble and map

### 4. **penguin-completion.png**
- **Screen:** Quest completion screen (Screen 4)
- **Suggested pose:** Celebrating, jumping, excited, happy
- **Size:** 100x110px recommended
- **Where:** Top of screen (shows for 3 seconds)

### 5. **penguin-final.png**
- **Screen:** Final/ending screen (Screen 5)
- **Suggested pose:** Smiling, happy, loving
- **Size:** 180x200px recommended
- **Where:** Center with heart ❤️ next to it

---

## 💡 IMAGE TIPS

**Quick Option:**
- Use the SAME penguin image 5 times with different filenames
- Copy your one penguin image 5 times, rename each one

**Best Option:**
- Use 5 different poses/expressions
- Makes the experience more dynamic
- Each screen has unique character

**Requirements:**
- File names MUST match exactly (case-sensitive)
- PNG with transparent background (recommended)
- JPG also works
- Any size (will auto-scale)

---

## 🎨 EXACT UI MATCH

### Color Scheme:
- **Background:** #E8E4F3 (light purple)
- **Card borders:** #8B7AB8 (purple)
- **Quest container:** #4A7FDB to #3D68C4 (blue gradient)
- **Buttons:** #7B5FC9 to #6348B5 (purple gradient)
- **Complete button:** #FFD700 to #FFA500 (gold gradient)
- **Close button:** #FF6B6B to #E74C3C (red gradient)
- **Final screen:** #FFE5F0 to #FFD4E8 (pink gradient)

### Layout (Exactly as your images):

**Screen 1:**
✅ White card, purple border
✅ Penguin at top
✅ Dialogue bubble
✅ Purple "PLAY NOW!" button

**Screen 2:**
✅ Small penguin at top
✅ "NAME" label
✅ Grey dialogue box
✅ Blue "DAILY QUESTS" panel
✅ Trophy 🏆 icon
✅ 5 quest cards with icons, progress (0/1), coins, GO buttons

**Screen 3:**
✅ "QUEST NO." label
✅ Speech bubble pointing to penguin
✅ Blue "*GOOGLE MAPS*" box
✅ OPEN MAP + CLOSE buttons

**Screen 4:**
✅ Same as Screen 2
✅ Different penguin (celebrating)
✅ "GOOD JOB YOU JUST COMPLETED A TASK"
✅ Shows 3 seconds → returns to quest board

**Screen 5:**
✅ Pink gradient
✅ "NAME" at top
✅ Penguin with animated heart ❤️
✅ Dialogue box
✅ "Tap to skip msgs"

---

## 🎮 GAME LOGIC (UNCHANGED)

Works exactly as specified:

1. **Intro** → Tap dialogue → PLAY NOW appears
2. **Quest Board** → Click GO on Quest 1 → Map opens
3. **Map** → Click CLOSE → Quest auto-completes
4. **Completion Screen** → Shows 3 seconds → Back to quest board
5. **Next quest unlocks** → Repeat
6. **Quest 5** → Final screen
7. **Final dialogue** → Tap to advance → Music fades

**Features:**
✅ Close button completes quests
✅ Progress saves (localStorage)
✅ Confetti on completion
✅ Audio system with mute
✅ Sequential unlocking
✅ Mobile optimized

---

## ✏️ CUSTOMIZATION

### Change Dialogue:

**Intro** (script.js, line 3):
```javascript
const introDialogue = [
    "Your message here...",
    "Line 2...",
];
```

**Final** (script.js, line 43):
```javascript
const finalDialogue = [
    "Your ending...",
];
```

### Change Locations:

In script.js (line 12):
```javascript
{
    id: 1,
    title: "Quest Location 1",
    icon: "📍",
    latitude: 18.5204,  // ← Change
    longitude: 73.8567, // ← Change
    status: "available",
    progress: "0/1",
    reward: 100
}
```

### Change Character Name:

In index.html, replace "NAME" with your name:
- Line ~64
- Line ~95
- Line ~122

---

## 🚀 DEPLOYMENT

### Step 1: Add Files
1. Add 5 penguin images to `assets/` folder
2. Add 3 audio files to `audio/` folder

### Step 2: Test Locally
1. Open `index.html` in browser
2. Enable mobile view (F12 → Device Toolbar)
3. Test all screens and functionality

### Step 3: Deploy to Netlify
1. Go to: https://app.netlify.com/drop
2. Drag entire folder
3. Get your live URL!
4. Share with your special someone! 💕

---

## 📱 TESTING CHECKLIST

- [ ] All 5 penguin images show correctly
- [ ] Each screen shows different penguin
- [ ] Intro dialogue advances on tap
- [ ] PLAY NOW button appears
- [ ] Quest board shows all quests
- [ ] GO button opens map
- [ ] Map shows location
- [ ] CLOSE completes quest
- [ ] Completion screen shows celebrating penguin
- [ ] Completion screen auto-closes after 3 seconds
- [ ] Next quest unlocks
- [ ] Confetti appears
- [ ] All quests complete in order
- [ ] Final screen shows with heart
- [ ] Music plays (check mute button)
- [ ] Progress saves on refresh

---

## 🎯 NO ANIMATIONS

**Important:** Penguin images are STATIC (no CSS animations).

Each screen just displays its corresponding image:
- No rotation
- No bouncing
- No transformations
- Just clean, static images

This gives you full control over exactly what each penguin looks like on each screen!

---

## 💝 QUICK TIPS

**Don't have 5 different images?**
- Just copy your one penguin image 5 times
- Rename each copy to match the required filenames
- Website will work perfectly!

**Want different expressions?**
- Use photo editing software
- AI generate different poses
- Find 5 similar penguin PNGs online
- Each adds personality to that screen

**Testing images:**
- Add one image at a time
- Refresh browser to see changes
- Check console (F12) for missing file errors

---

## 🎊 READY!

Everything is complete. Same logic, exact UI match, no animations.

Just add your 5 penguin images and 3 audio files, then deploy!

**Perfect for Valentine's Day treasure hunt! 🐧💕**
