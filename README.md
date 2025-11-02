# Vibes Effect Media

A modern, SEO-optimized photography Studio website built with React, showcasing professional photography services including weddings, portraits, corporate headshots, and events.

![Vibes Effect Media](public/logo.png)

## 🌟 Features

- **Modern React Architecture**: Built with React 18 and Vite for optimal performance
- **Responsive Design**: Fully responsive layout using TailwindCSS and Bootstrap
- **SEO Optimized**: Comprehensive SEO implementation with meta tags, structured data, and sitemap
- **Dynamic Routing**: Client-side routing with React Router DOM
- **Performance Optimized**: Lazy loading images, preconnect optimization, and smooth page transitions
- **Social Media Ready**: Open Graph and Twitter Card meta tags for rich social sharing
- **Accessibility**: Proper alt tags, semantic HTML, and ARIA labels
- **Page Loader**: Smooth transitions between pages with custom loader animation

## 📸 Services Showcased

- **Wedding Photography**: Capturing special moments on your big day
- **Portrait Photography**: Professional portrait sessions
- **Corporate Headshots**: Business-ready professional headshots
- **Event Photography**: Coverage for all types of events

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Grimnir1/Vibes-Effect.git
   cd vibeseffect-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
vibeseffect-project/
├── public/              # Static assets
│   ├── logo.png
│   ├── sitemap.xml
│   └── robots.txt
├── src/
│   ├── Pages/          # Page components
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── Wedding.jsx
│   │   ├── CorporateHeadshots.jsx
│   │   ├── Portraits.jsx
│   │   ├── Event.jsx
│   │   ├── Contact.jsx
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── components/     # Reusable components
│   │   └── PageLoader.jsx
│   ├── css/           # Stylesheets
│   ├── assets/        # Images and media
│   ├── App.jsx        # Main app component
│   ├── main.jsx       # Entry point
│   └── index.css      # Global styles
├── index.html         # HTML template
├── package.json       # Dependencies
├── vite.config.js     # Vite configuration
└── README.md          # This file
```

## 🎨 Tech Stack

### Core
- **React** 18.3.1 - UI library
- **React Router DOM** 6.26.2 - Client-side routing
- **Vite** 7.1.7 - Build tool and dev server

### Styling
- **TailwindCSS** 4.1.14 - Utility-first CSS framework
- **Bootstrap** 5.3.4 - Component library
- **Font Awesome** 6.4.2 - Icons

### SEO & Performance
- **React Helmet Async** 2.0.5 - Dynamic meta tags
- **React Lazy Load Image Component** 1.6.3 - Image lazy loading
- **AOS** 2.3.4 - Scroll animations

### Development
- **ESLint** - Code linting
- **Vite Plugin React** - Fast refresh and JSX support

## 🔧 Configuration

### Before Deployment

1. **Update Domain URLs**
   - Replace `https://vibeseffectmedia.com` in `index.html` and SEO components
   - Update `public/sitemap.xml` with your actual domain
   - Update `public/robots.txt` sitemap URL

2. **Add Contact Information**
   - Update phone number in `src/Pages/Home.jsx`
   - Add social media links in `src/Pages/Home.jsx`

3. **Customize Content**
   - Replace images in `public/` and `src/assets/`
   - Update service descriptions in page components
   - Modify portfolio galleries with your photos

For detailed SEO configuration, see [SEO-QUICK-START.md](SEO-QUICK-START.md) and [SEO-IMPLEMENTATION.md](SEO-IMPLEMENTATION.md).

## 📊 SEO Features

- ✅ Meta tags (title, description, keywords)
- ✅ Open Graph tags for Facebook
- ✅ Twitter Card tags
- ✅ JSON-LD structured data
- ✅ XML sitemap
- ✅ Robots.txt
- ✅ Canonical URLs
- ✅ Image alt attributes
- ✅ Performance optimization

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Deploy to Hosting

The `dist/` folder can be deployed to any static hosting service:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop `dist/` folder
- **GitHub Pages**: Use GitHub Actions
- **Firebase**: `firebase deploy`

## 📈 Post-Deployment

1. **Submit Sitemap**
   - Google Search Console: `https://search.google.com/search-console`
   - Bing Webmaster Tools: `https://www.bing.com/webmasters`

2. **Test SEO**
   - Google Rich Results Test
   - Facebook Sharing Debugger
   - PageSpeed Insights

3. **Analytics**
   - Set up Google Analytics
   - Configure Google Tag Manager (optional)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is private and proprietary to Vibes Effect Media.

## 📞 Contact

**Vibes Effect Media**
- Website: [https://vibeseffectmedia.com](https://vibeseffectmedia.com)
- Email: info@vibeseffectmedia.com
- Phone: +234 XXX XXX XXXX

## 🙏 Acknowledgments

- Bootstrap for UI components
- TailwindCSS for utility classes
- Font Awesome for icons
- AOS for scroll animations
- React community for excellent documentation

---

**Built with ❤️ by Vibes Effect Media**
