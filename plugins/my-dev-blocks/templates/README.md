# Header Block Template

This folder contains a reusable header component that matches the design from the provided image.

## Files

- `header-template.js` - React component with HeaderComponent and HeaderPreview
- `header-styles.scss` - Complete SCSS styles for the header
- `usage-example.js` - Various usage examples
- `README.md` - This documentation file

## Usage

### Option 1: Use the Header Block

1. The header block is automatically registered when you build the plugin
2. Add the "Header Block" from the block inserter in the WordPress editor
3. The navigation items are hardcoded and not editable from the GUI

### Option 2: Import the Template Component

```javascript
import { HeaderComponent, HeaderPreview } from './templates/header-template';
import './templates/header-styles.scss';

// Use in your component
function MyCustomBlock() {
  return (
    <div>
      <HeaderComponent className="my-custom-class" />
    </div>
  );
}
```

### Option 3: Use in Theme Templates

```php
// In your theme's functions.php or template file
wp_enqueue_style('header-styles', plugin_dir_url(__FILE__) . 'templates/header-styles.css');
```

## Features

- **Responsive Design**: Adapts to mobile, tablet, and desktop screens
- **Hardcoded Navigation**: Navigation items are not editable from the GUI
- **Animated Logo**: SVG logo with drawing animation
- **Modern Styling**: Gradient backgrounds and hover effects
- **Accessibility**: Proper semantic HTML structure

## Navigation Items

The header includes these hardcoded navigation items:
- ABOUT US
- YOUR EVENT  
- KIND WORDS
- FAQ
- MEDIA
- GET IN TOUCH

## Customization

To modify the navigation items or styling:

1. Edit the `header-template.js` file to change navigation links
2. Modify `header-styles.scss` to adjust colors, fonts, or layout
3. Rebuild the plugin using `npm run build`

## Responsive Breakpoints

- Desktop: 1024px and above
- Tablet: 768px - 1023px
- Mobile: 480px - 767px
- Small Mobile: Below 480px

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- SVG support required for logo
