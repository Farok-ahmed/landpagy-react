# Landpagy - React Landing Page Template

![Landpagy Preview](public/images/home_demos/project.png)

**Landpagy** is a modern, responsive, and feature-rich React landing page template designed for SaaS products, startups, mobile apps, and digital businesses. Built with React 18, Bootstrap 5, and modern web technologies.

## 🚀 Features

- **11 Home Page Variations** - Project Management, Software Company, Payment Processing, Billing, Cloud SaaS, Mobile App, HRM, POS, Prototype, and Help Center
- **40+ Pre-built Pages** - Including About, Contact, Blog, Career, Jobs, Services, and more
- **20+ UI Elements** - Accordions, Team sections, Pricing tables, Testimonials, FAQs, and more
- **Fully Responsive** - Optimized for all devices and screen sizes
- **Modern Animations** - GSAP, WOW.js, and parallax effects
- **Clean Code** - Well-organized, commented, and easy to customize
- **SEO Friendly** - Semantic HTML and optimized structure

## 📦 Tech Stack

- React 18.3.1
- React Router DOM 6.x
- Bootstrap 5.3.3
- SCSS/SASS
- GSAP (GreenSock Animation Platform)
- Swiper.js & Slick Carousel
- React Scroll Parallax
- GLightbox

## 🛠️ Installation

### Prerequisites

- Node.js (version 16.x or higher recommended)
- npm or yarn

### Steps

1. **Extract the package** to your desired location

2. **Navigate to the project directory**
   ```bash
   cd landpagy-react
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   yarn start
   ```

5. **Open your browser** and visit `http://localhost:3000`

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be generated in the `build` folder.

## 📁 Folder Structure

```
landpagy-react/
├── public/
│   ├── images/          # All images and icons
│   ├── index.html       # HTML template
│   └── manifest.json    # PWA manifest
├── src/
│   ├── assets/
│   │   ├── css/         # Compiled CSS files
│   │   ├── fonts/       # Custom fonts
│   │   └── scss/        # SCSS source files
│   ├── components/      # Reusable React components
│   │   ├── About/
│   │   ├── Blog/
│   │   ├── Contacts/
│   │   ├── Features/
│   │   ├── HeroBanner/
│   │   ├── Layout/      # Headers & Footers
│   │   ├── PricePack/
│   │   ├── Testimonial/
│   │   └── ...
│   ├── pages/           # Page components
│   │   ├── elements/    # Element showcase pages
│   │   └── coming-soon/ # Coming soon pages
│   ├── utils/           # Utility functions and data
│   ├── App.js           # Main App component
│   ├── routes.js        # Route definitions
│   └── index.js         # Entry point
└── package.json
```

## 🎨 Customization

### Changing Colors

Edit the CSS variables in `src/assets/scss/abstracts/_variables.scss`:

```scss
:root {
  --brand: #ec595a;      // Primary brand color
  --brand-2: #9558ec;    // Secondary brand color
  --text-color: #5d5d66; // Default text color
  --black: #171717;      // Dark color
  --white: #ffffff;      // Light color
}
```

### Adding New Pages

1. Create your page component in `src/pages/`
2. Import and add the route in `src/routes.js`

### Modifying Components

All reusable components are located in `src/components/`. Each component is self-contained and can be easily customized.

## 📄 Pages Included

### Home Pages
- Project Management (/)
- Software Company (/home-sc)
- Software Demo Landing (/home-sc-two)
- Payment Processing (/home-payment)
- Account Billing Software (/home-billing)
- Cloud SaaS (/home-cloud)
- Mobile App Landing (/home-app)
- HRM Software (/home-hrm)
- POS Software (/home-pos)
- Prototype (/home-prototype)
- Help Center (/home-help-center)

### Inner Pages
- About One & Two
- Contact One & Two
- Blog, Blog Details, Blog Grid
- Career, Jobs, Job Details
- Product, Services
- Sign In, Sign Up
- 404 Not Found
- Coming Soon (4 variations)

### Element Pages
- Accordions
- Team
- Integrations
- Clients
- Testimonials
- Videos
- Contact Forms
- Process
- Pricing Tables
- Subscribe
- Tabs
- Timeline Stories
- Get App
- Google Maps
- Fun Facts
- FAQs
- Features

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the app for production |
| `npm test` | Launches the test runner |
| `npm run eject` | Ejects from Create React App |

## 📝 Changelog

### Version 1.0.0 (January 2026)
- Initial release
- 11 Home page variations
- 40+ pre-built pages
- 20+ UI element components
- Full responsive design
- Cross-browser compatible

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 📧 Support

If you have any questions or need assistance, please contact us:

- **Email:** support@yourcompany.com
- **Documentation:** [View Documentation](#)

## 📜 Credits

- [React](https://reactjs.org/)
- [Bootstrap](https://getbootstrap.com/)
- [GSAP](https://greensock.com/gsap/)
- [Swiper](https://swiperjs.com/)
- [Font Awesome](https://fontawesome.com/)
- [Google Fonts](https://fonts.google.com/)
- Images from [Unsplash](https://unsplash.com/) & [Freepik](https://freepik.com/)

## 📄 License

This template is licensed for use according to the ThemeForest Standard License.

---

**Thank you for purchasing Landpagy!** We hope you enjoy using this template as much as we enjoyed creating it.
