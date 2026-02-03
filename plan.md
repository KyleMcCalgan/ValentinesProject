# Valentine's Day Webapp - Project Plan

## Overview
A simple, charming Valentine's Day webapp with playful interactions, floating hearts, and a memories gallery. Built with vanilla JavaScript for easy GitHub Pages hosting.

---

## Tech Stack
- **HTML5** - Structure
- **CSS3** - Styling (no heavy gradients, classic Valentine's colors)
- **Vanilla JavaScript** - All interactions
- **GitHub Pages** - Hosting

---

## File Structure
```
valentine-webapp/
│
├── index.html              # Main question page
├── memories.html           # Memories gallery page
├── css/
│   ├── main.css           # Main page styles
│   └── memories.css       # Memories page styles
├── js/
│   ├── main.js            # Main page interactions
│   ├── memories.js        # Memories page functionality
│   └── confetti.js        # Confetti animation
├── photos/
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── ...                # All photos stored here
└── README.md
```

---

## Page 1: Main Question Page (`index.html`)

### Layout
- Centered "Will you be my valentine?" heading
- Two buttons: "Yes" and "No"
- Floating hearts scattered around (clickable)
- Heart meter bar (fills as hearts are clicked)
- Simple Valentine's background (solid colors or subtle pattern)

### Features

#### 1. "No" Button Behavior
**Interaction Flow:**
- Click 1: Text changes to "Are you sure?"
- Click 2: Text changes to "Really?"
- Click 3: Text changes to "Please reconsider?"
- Click 4: Text changes to "But why not? 🥺"
- Click 5: Button disappears entirely

**Implementation Notes:**
- Track click count with JavaScript counter
- Array of text messages to cycle through
- Use `display: none` or fade-out animation on final click

#### 2. "Yes" Button Behavior
**States:**
- **Initial State**: Displays "Yes! ❤️"
- **After "No" disappears**: Changes to "Oh well, you have no choice now 😊"

**On Click:**
1. Trigger confetti animation
2. Wait 2-3 seconds for confetti effect
3. Redirect to `memories.html`

**Implementation Notes:**
- Listen for "No" button disappearance event
- Update button text dynamically
- Use `setTimeout()` for redirect delay

#### 3. Floating Hearts Mini-Game
**Mechanics:**
- 10-15 hearts float around the screen randomly
- Each heart is clickable
- When clicked, heart disappears with small animation
- Progress bar fills up (1 heart = 10% if 10 hearts, adjust accordingly)

**When Meter Fills:**
- Large heart appears in center of screen
- Text displays: "I LOVE YOU ❤️"
- Hearts respawn after 5 seconds (or stay collected)

**Implementation Notes:**
- Random positioning within viewport bounds
- CSS animations for gentle floating motion
- Event listeners on each heart element
- Progress bar percentage calculation
- Modal or overlay for "I LOVE YOU" display

---

## Page 2: Memories Gallery (`memories.html`)

### Layout
- Title: "Our Memories Together ❤️"
- Scrollable vertical list of photos
- Each photo takes up most of screen width
- Optional: Short captions under each photo
- Back to home button (subtle, at top)

### Features

#### Photo List
**Implementation:**
- Create array in JavaScript with photo paths:
```javascript
const memories = [
    { src: 'photos/photo1.jpg', caption: 'First date' },
    { src: 'photos/photo2.jpg', caption: 'That funny moment' },
    // Easy to add more
];
```
- Dynamically generate photo elements
- Lazy loading for better performance with many photos

#### Styling
- Clean, minimal design
- Photos have subtle border or shadow
- Smooth scrolling
- Responsive sizing

---

## Feature Implementation Details

### 1. Confetti Animation (`confetti.js`)
**Options:**
- Use Canvas API for custom confetti
- OR use a lightweight library like `canvas-confetti` (but vanilla is better for simplicity)

**Custom Vanilla Approach:**
- Create multiple small div elements
- Random colors (reds, pinks, whites)
- Animate from top, falling down with slight rotation
- Remove elements after animation completes

### 2. Heart Floating Animation (CSS)
```css
@keyframes float {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(10deg); }
}
```
- Apply random animation delays to each heart
- Vary animation duration (3-5s) for natural feel

### 3. Button State Management
- Use classes for different states
- Smooth transitions between states (0.3s ease)
- Clear visual feedback on hover/click

### 4. Photo Array Management
**Easy to maintain:**
```javascript
// memories.js
const photos = [
    'photos/photo1.jpg',
    'photos/photo2.jpg',
    'photos/photo3.jpg',
    // Just add new paths here
];
```

---

## Color Scheme Suggestions

### Primary Colors
- **Pink**: `#FF69B4` or `#FFB6C1` (not too bright)
- **Red**: `#DC143C` or `#C41E3A`
- **White/Cream**: `#FFFAF0` or `#FFF5EE`
- **Accent**: `#8B4789` (purple) or `#FFD700` (gold)

### Usage
- Background: Light cream/white
- Buttons: Soft pink with red text
- Hearts: Mix of red and pink
- Text: Dark red or deep pink
- Meter fill: Gradient from pink to red (subtle, not heavy)

---

## Build Order (Step-by-Step)

### Phase 1: Setup & Structure
1. Create file structure
2. Set up `index.html` basic layout
3. Link CSS and JS files
4. Test GitHub Pages deployment with basic "Hello World"

### Phase 2: Main Page Core
5. Add main heading and button elements
6. Style buttons with basic CSS (no interactions yet)
7. Implement "No" button text changing logic
8. Implement "No" button disappearance
9. Test "Yes" button text update on "No" disappearance

### Phase 3: Confetti & Redirect
10. Create confetti animation in `confetti.js`
11. Connect "Yes" button click → confetti → redirect
12. Test redirect flow

### Phase 4: Hearts Mini-Game
13. Create floating heart elements (HTML/CSS)
14. Add floating animations
15. Implement click detection and removal
16. Build progress bar
17. Show "I LOVE YOU" message when complete

### Phase 5: Memories Page
18. Create `memories.html` structure
19. Set up photo array in `memories.js`
20. Dynamically generate photo elements
21. Style gallery page
22. Test scrolling and responsiveness

### Phase 6: Polish & Testing
23. Refine all animations and transitions
24. Test on mobile devices
25. Optimize photo loading
26. Add any final touches
27. Final deployment to GitHub Pages

---

## GitHub Pages Deployment

### Steps:
1. Create new repository: `valentine-webapp`
2. Push all files to main branch
3. Go to Settings → Pages
4. Select "Deploy from branch"
5. Choose `main` branch, `/ (root)` folder
6. Save and wait for deployment
7. Access at: `https://[your-username].github.io/valentine-webapp`

### Important Notes:
- All file paths should be relative
- Photos should be optimized/compressed for web
- Test locally first with Live Server or similar
- Make sure all links work after deployment

---

## Placeholder Text Templates

### Main Page
- Heading: "Will you be my Valentine?"
- Yes button: "Yes! ❤️" → "Oh well, you have no choice now 😊"
- No button progression:
  - "No"
  - "Are you sure?"
  - "Really?"
  - "Please reconsider?"
  - "But why not? 🥺"

### Heart Game
- Before completion: "Click the floating hearts!"
- After completion: "I LOVE YOU ❤️"

### Memories Page
- Title: "Our Memories Together ❤️"
- Captions: "Memory 1", "Memory 2", etc. (customize later)

---

## Future Enhancement Ideas (Optional)

- Add background music toggle
- Include date information on photos
- Add filter effects on photos (black & white toggle)
- Easter eggs (hidden messages)
- Share button to social media
- Download button for memories as PDF

---

## Notes
- Keep everything in one repository for easy GitHub Pages deployment
- Use `console.log()` extensively during development
- Test on actual mobile device before sharing
- Consider adding a subtle favicon (heart icon)
- Make sure to test the confetti on slower devices

---

## Quick Start Checklist

- [ ] Create GitHub repository
- [ ] Set up file structure
- [ ] Build main page HTML
- [ ] Implement button logic
- [ ] Add confetti animation
- [ ] Create memories page
- [ ] Add photos to folder
- [ ] Test locally
- [ ] Deploy to GitHub Pages
- [ ] Test on mobile
- [ ] Share with your valentine! ❤️
