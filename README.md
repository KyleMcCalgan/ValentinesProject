# Valentine's Day Webapp

A sweet, interactive Valentine's Day webapp with playful interactions, floating hearts, and a beautiful memories gallery.

## Features
- **Interactive "Yes/No" buttons**: The "No" button changes text with each click before disappearing, while the "Yes" button triggers confetti!
- **Floating hearts mini-game**: Click floating hearts to fill the love meter and reveal a special message
- **Confetti animation**: Colorful Valentine's-themed confetti celebration
- **Memories photo gallery**: Scrollable vertical gallery to showcase your special moments together

## Quick Start

### Local Testing
1. Open `index.html` in a web browser
2. OR use a local server:
   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx serve
   ```
3. Navigate to `http://localhost:8000`

### Adding Photos
1. Add your photos to the `photos/` folder (`.jpg`, `.png`, etc.)
2. Open `js/memories.js`
3. Update the `memories` array:
   ```javascript
   const memories = [
       { src: 'photos/photo1.jpg', caption: 'Our first date', date: 'January 14, 2024' },
       { src: 'photos/photo2.jpg', caption: 'That amazing sunset', date: 'February 10, 2024' },
       // Add more photos here
   ];
   ```

### Customization
- **Colors**: Edit color values in `css/main.css` and `css/memories.css`
- **Button text**: Modify the `noButtonTexts` array in `js/main.js`
- **Number of hearts**: Change `totalHearts` value in `js/main.js`
- **Confetti settings**: Adjust `confettiCount` and colors in `js/confetti.js`

## Deployment to GitHub Pages

1. Create a new repository on GitHub
2. Push all files to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Valentine's Day Webapp"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```
3. Go to repository Settings → Pages
4. Select "Deploy from branch"
5. Choose `main` branch and `/ (root)` folder
6. Save and wait for deployment
7. Access at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME`

## File Structure
```
valentine-webapp/
├── index.html           # Main question page
├── memories.html        # Photo gallery page
├── css/
│   ├── main.css        # Main page styles
│   └── memories.css    # Gallery page styles
├── js/
│   ├── main.js         # Main page interactions
│   ├── confetti.js     # Confetti animation
│   └── memories.js     # Photo gallery logic
├── photos/             # Your photos go here
├── plan.md             # Project planning document
└── README.md           # This file
```

## How It Works

### Main Page (index.html)
1. User sees "Will you be my Valentine?" with Yes/No buttons
2. Clicking "No" changes the button text 5 times before it disappears
3. Floating hearts appear around the screen - click them to fill the love meter
4. When all hearts are clicked, a special "I LOVE YOU" message appears
5. Clicking "Yes" triggers confetti and redirects to the memories page

### Memories Page (memories.html)
- Displays a scrollable vertical gallery of photos
- Each photo can have a caption and date
- Click any photo to view it full size in a new tab
- Back button returns to the main page

## Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## Tips
- Optimize photos before adding (compress for web)
- Recommended photo size: max 2MB each
- Test on mobile devices before sharing
- Photos should be in landscape or portrait orientation for best results

## License
Free to use and modify for personal purposes.

Made with ❤️ for Valentine's Day
