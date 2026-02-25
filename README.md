# ASM Photography - Professional Photography Portfolio

A modern, premium photography portfolio website featuring a responsive design, image gallery with lightbox, enquiry modal, FAQ section, and AI chat support.

## Project Files

- **gallery.html** - Main portfolio page with hero section, image gallery, and lightbox
- **faq.html** - Frequently Asked Questions page with search and accordion functionality
- **photo-styles.css** - Main stylesheet with responsive design
- **faq-styles.css** - FAQ page specific styles
- **photo.js** - Image lightbox functionality
- **enquiry.js** - Enquiry modal and OTP verification logic
- **faq.js** - FAQ search and accordion toggle functionality
- **chat.js** - AI chat widget functionality
- **logo.png** - Website logo (user-provided)

## Features

### 1. Premium Header
- Top info bar with contact details (location, email, phone)
- Elegant navigation with big logo
- "Enquire Now" button with hover effects
- Responsive design for mobile devices

### 2. Hero Section
- Full-width responsive image
- Smooth transitions and animations

### 3. Image Gallery
- Responsive grid layout (3 columns on desktop, 2 on tablet, 1 on mobile)
- Image hover effects with zoom animation
- Image captions
- Click to open in lightbox

### 4. Lightbox Viewer
- Full-screen image viewer
- Keyboard navigation (Arrow keys, Escape to close)
- Image captions in lightbox
- Smooth animations

### 5. Enquiry Modal
- Large fullscreen form (90vw × 90vh)
- Couple information fields (names, email, phone)
- OTP verification (demo code: '1234')
- Event details (type, venue, date, time, guest count)
- Service selection (Photography/Videography)
- Message textarea
- Form validation

### 6. FAQ Section
- Dedicated FAQ page with hero section
- Search functionality to filter FAQs
- Accordion toggle for expanding/collapsing answers
- Organized into categories:
  - Photography (5 items)
  - Booking & Pricing (3 items)
  - Post-Production & Delivery (3 items)

### 7. AI Chat Widget
- Floating chat button in bottom-right corner
- Chat modal with conversation interface
- Bot responses for customer inquiries
- Keyboard support (Enter to send)
- Click outside to close

### 8. Professional Footer
- Logo and tagline
- Contact button
- Quick links section
- Pricing and legal links
- Featured content area with blog highlights
- Copyright notice

### 9. Animations & Effects
- Animated RGB gradient background
- Smooth hover animations on navigation links
- Image zoom on hover
- Floating chat widget slide-in animation
- Modal transitions

### 10. Responsive Design
- Mobile-first approach
- Breakpoints at 1000px, 768px, 520px
- Optimized layouts for all screen sizes
- Touch-friendly button sizes

## Color Scheme

- Background: #f6f7fb
- Text: #0b1220
- Accent (Purple): #7353ff
- Buttons: #000 (Black)
- Footer: #1a1a1a (Dark)
- Muted Text: #6b7280

## Typography

- Primary Font: Inter, Segoe UI, Helvetica, Arial
- Header Top Bar Font: Georgia (serif)
- Font Weights: 500 (regular), 600 (medium), 700 (bold)

## How to Use

1. **Setup**: 
   - Place all files in the same directory
   - Update `logo.png` with your actual logo file
   - Update contact information in header and footer

2. **Customize Content**:
   - Update tagline in footer section
   - Modify FAQ items and categories
   - Update gallery images (currently using Unsplash CDN)
   - Customize bot responses in chat.js

3. **Local Testing**:
   - Run a local server: `python -m http.server 8000` or use VS Code Live Server
   - Open in browser: `http://localhost:8000/gallery.html`

4. **Deployment**:
   - Deploy all files to your web hosting
   - Ensure all file references are correct
   - Test responsiveness on various devices

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Form Integration

The enquiry form currently shows a success alert. To integrate with a backend:
1. Add form action and method to the enquiry form
2. Create a backend endpoint to handle form submission
3. Implement email notifications
4. Store enquiry data in database

## Chat Integration

The AI chat widget currently provides mock responses. To integrate with real AI:
1. Replace mock responses with API calls to your chat service
2. Integrate with services like:
   - OpenAI API
   - Microsoft Bot Framework
   - Custom chatbot service
3. Update the `sendMessage()` function in chat.js

## SEO Optimization

- Semantic HTML5 structure
- Meta viewport for responsive design
- Descriptive alt text for images
- Proper heading hierarchy
- Internal linking structure

## Performance

- Images use Unsplash CDN (fast global delivery)
- Lazy loading on gallery images
- Minimal JavaScript dependencies
- CSS is minified and optimized
- No external JS libraries (vanilla JavaScript)

## Accessibility

- ARIA attributes for modals
- Semantic HTML elements
- Keyboard navigation support
- Focus management on modals
- Alt text for images

## Future Enhancements

- Backend form submission
- Real AI chat integration
- Image optimization with WebP format
- Service worker for offline support
- Blog section with articles
- Testimonials section
- Client login portal
- Package comparison tool

## GitHub Setup Instructions

To host this project on GitHub:

1. **Initialize Git Repository**:
   ```bash
   git init
   cd "c:\Users\AMMAN STUDIO\Desktop\pro code"
   ```

2. **Add Files**:
   ```bash
   git add .
   ```

3. **Initial Commit**:
   ```bash
   git commit -m "Initial commit: ASM Photography portfolio website"
   ```

4. **Add Remote Repository**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/asm-photography.git
   ```

5. **Push to GitHub**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

6. **Enable GitHub Pages**:
   - Go to repository Settings
   - Scroll to GitHub Pages section
   - Select 'main' branch as source
   - Your site will be live at: `https://YOUR_USERNAME.github.io/asm-photography`

## Support

For issues or questions, please create an issue in the GitHub repository.

---

**Copyright © ASM Photography | Made with ❤️ in INDIA**
