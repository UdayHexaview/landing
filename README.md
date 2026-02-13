# Hexaview Technologies - India AI Summit Landing Page

A modern, responsive landing page showcasing Hexaview Technologies' AI solutions for the India AI Summit 2026.

## 🎨 Features

- **Modern Design**: Clean aesthetics with professional gradients and contemporary typography
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Smooth Animations**: Scroll-triggered animations and smooth transitions
- **Interactive Elements**: Working contact form with validation
- **Video Gallery**: Embedded video demonstrations
- **SEO Optimized**: Semantic HTML5 structure

## 🎯 Sections

1. **Hero Section**: Eye-catching banner with call-to-action buttons
2. **About Section**: Company overview with core values
3. **AI Solutions**: Three featured AI products with detailed descriptions
4. **Video Demos**: Embedded video demonstrations
5. **Benefits**: Key advantages of choosing Hexaview
6. **Contact Form**: Functional contact form with validation
7. **Footer**: Company information and social links

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#0A1F44` - Main brand color
- **Accent Teal**: `#00CFCF` - Highlights and CTAs
- **Light Gray**: `#F5F5F5` - Backgrounds
- **White**: `#FFFFFF` - Cards and sections
- **Dark Gray**: `#333333` - Text

### Typography
- **Headings**: Montserrat (Bold, Semi-bold)
- **Body**: Inter (Regular)

## 📁 Project Structure

```
india-ai-summit-hexaview/
│
├── index.html          # Main HTML file
├── styles.css          # All CSS styling
├── script.js           # Interactive JavaScript
└── README.md           # Documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required - this is a static site

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No dependencies or build process needed.

### Local Development

Simply open the `index.html` file in your browser:

```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

Or use a local server for better performance:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using VS Code Live Server extension
# Right-click index.html and select "Open with Live Server"
```

## 📝 Customization Guide

### Updating Content

#### Company Information
Edit the text in `index.html` within each section:
- About section: Lines 62-92
- Solutions: Lines 98-157
- Benefits: Lines 193-247

#### Contact Details
Update contact information in the contact section (lines 283-320):
```html
<a href="mailto:your-email@example.com">your-email@example.com</a>
<a href="tel:+911234567890">+91 123 456 7890</a>
```

#### Video Demos
Replace YouTube embed URLs in lines 165-189:
```html
<iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID"></iframe>
```

### Styling Changes

#### Colors
Update CSS variables in `styles.css` (lines 15-21):
```css
:root {
    --primary-blue: #0A1F44;
    --accent-teal: #00CFCF;
    /* ... other colors ... */
}
```

#### Fonts
Replace Google Fonts link in `index.html` (line 9) and update CSS variables (lines 24-25)

### Adding Sections

1. Add HTML section in `index.html`
2. Style the section in `styles.css`
3. Add navigation link in the navbar
4. Update smooth scroll functionality (already automatic)

## 🌐 Browser Support

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## ⚡ Performance Features

- Lazy loading for video iframes
- Debounced scroll events
- CSS animations for smooth performance
- Optimized asset loading
- Minimal JavaScript bundle

## 🔧 Technical Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Vanilla JS, no frameworks
- **Google Fonts**: Montserrat & Inter

## 📋 Form Functionality

The contact form includes:
- Client-side validation
- Email format checking
- Required field validation
- Success message display
- Form reset after submission

**Note**: This is a static demo. To make the form fully functional, integrate with a backend service or form handling API like:
- Formspree
- Netlify Forms
- EmailJS
- Your own backend API

## 🎨 Design References

This design is inspired by modern SaaS and tech company landing pages, featuring:
- Clean whitespace
- Professional gradient backgrounds
- Contemporary iconography
- Smooth scroll interactions
- Card-based layouts

## 📄 License

This project is created for Hexaview Technologies. All rights reserved.

## 👥 Credits

**Developed for**: Hexaview Technologies  
**Event**: India AI Summit 2026  
**Design Inspiration**: Modern SaaS landing pages

## 🆘 Support

For questions or support, please contact:
- Email: info@hexaviewtech.com
- Phone: +91 123 456 7890

## 🔄 Version History

- **v1.0.0** (Feb 2026) - Initial release
  - Full responsive landing page
  - 7 main sections
  - Interactive contact form
  - Video demo gallery
  - Smooth scroll navigation

---

**Made with ❤️ for Hexaview Technologies**
