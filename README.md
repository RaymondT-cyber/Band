# Pride of Casa Grande Marching Band Website

A stunning, cyberpunk-themed website for the Pride of Casa Grande Marching Band featuring interactive elements, real-time data integration, and immersive visual effects.

## 🎵 Features

### Visual Design
- **Cyberpunk Aesthetic**: Neon glows, futuristic UI elements, and sci-fi inspired animations
- **Official Color Scheme**: Blue, gold, and white palette throughout
- **Interactive Backgrounds**: Animated particle systems and floating musical notes
- **Responsive Design**: Optimized for desktop with mobile compatibility

### Interactive Elements
- **Flip Cards**: Member profiles with hover animations revealing additional information
- **Live Data Integration**: Real-time score updates and competition results
- **Easter Eggs**: Hidden interactive elements throughout the site
- **Particle Effects**: Dynamic visual effects triggered by user interactions

### Pages
1. **Homepage**: Hero section with particle background and featured content
2. **Band & Staff**: Interactive member profiles with filtering capabilities
3. **Awards & Scores**: Live scoring data with visual charts and achievements
4. **History & Shows**: Timeline of past performances with show details

## 🚀 Setup Instructions

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)

### Installation

1. **Download the Files**
   ```bash
   # Clone or download all files to a local directory
   /path/to/your/website/
   ├── index.html
   ├── band-staff.html
   ├── awards.html
   ├── history.html
   ├── main.js
   └── README.md
   ```

2. **Local Development Server (Recommended)**
   
   **Option A: Using Python**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```
   
   **Option B: Using Node.js**
   ```bash
   # Install a simple HTTP server
   npm install -g http-server
   
   # Run the server
   http-server -p 8000
   ```
   
   **Option C: Using PHP**
   ```bash
   php -S localhost:8000
   ```

3. **Open in Browser**
   ```
   Navigate to: http://localhost:8000
   ```

### Visual Studio Code Setup

1. **Install VS Code**
   - Download from [code.visualstudio.com](https://code.visualstudio.com)

2. **Recommended Extensions**
   - Live Server
   - HTML CSS Support
   - Tailwind CSS IntelliSense
   - Prettier - Code formatter

3. **Using Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Website will open automatically in your browser

## 📁 File Structure

```
Pride-of-Casa-Grande-Website/
│
├── index.html              # Homepage with hero section
├── band-staff.html         # Interactive member profiles
├── awards.html             # Scores and achievements
├── history.html            # Past shows timeline
├── main.js                 # Main JavaScript functionality
└── README.md               # This file
```

## 🎨 Customization

### Color Scheme
The website uses CSS custom properties for easy customization:

```css
:root {
    --primary-blue: #1e3a8a;
    --secondary-blue: #3b82f6;
    --accent-gold: #fbbf24;
    --bright-gold: #f59e0b;
    --neon-blue: #00d4ff;
    --cyber-purple: #8b5cf6;
}
```

### Adding Content

1. **New Members**: Add to `band-staff.html` following the existing card structure
2. **New Shows**: Add to `history.html` timeline
3. **New Scores**: Update `awards.html` with latest competition results

### Interactive Features

The website includes several interactive elements:
- **Hover Effects**: Cards flip, buttons glow, elements scale
- **Easter Eggs**: Konami code, click sequences, hidden sounds
- **Animations**: Scroll-triggered reveals, particle effects
- **Real-time Updates**: Live ticker and data refresh

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern features
- **CSS3**: Custom properties, animations, and effects
- **Tailwind CSS**: Utility-first styling framework
- **JavaScript ES6+**: Modern JavaScript features
- **Anime.js**: Animation library
- **Particles.js**: Particle background effects
- **Plotly.js**: Interactive charts

### Browser Compatibility
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Performance Optimizations
- Lazy loading for images
- Optimized animations
- Compressed assets
- Efficient DOM manipulation

## 🎯 Key Features Implementation

### Particle Background
```javascript
particlesJS('particles-js', {
    particles: {
        number: { value: 80 },
        color: { value: '#00d4ff' },
        // ... configuration
    }
});
```

### Member Profile Cards
```html
<div class="member-card" data-category="brass">
    <div class="card-front">
        <!-- Front content -->
    </div>
    <div class="card-back">
        <!-- Back content -->
    </div>
</div>
```

### Live Score Chart
```javascript
Plotly.newPlot('scoreChart', [trace], layout, config);
```

## 📱 Mobile Optimization

While designed desktop-first, the website includes:
- Responsive grid systems
- Touch-friendly interactions
- Optimized animations for mobile
- Readable typography at all sizes

## 🔧 Troubleshooting

### Common Issues

1. **Particles not showing**: Check browser console for JavaScript errors
2. **Animations not working**: Ensure Anime.js is properly loaded
3. **Styles not applying**: Verify Tailwind CSS CDN link
4. **Charts not rendering**: Check Plotly.js library loading

### Debug Mode
Enable debug mode by adding to console:
```javascript
window.DEBUG = true;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for the Pride of Casa Grande Marching Band. All rights reserved.

## 🎉 Acknowledgments

- Casa Grande Union High School
- Pride of Casa Grande Marching Band
- Band Directors and Staff
- Student Musicians
- Community Support

---

For questions or support, please contact the web development team.

**Go Pride! 🎵🏆**