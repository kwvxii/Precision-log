# Precision Logistics

A modern logistics management platform built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Next.js 15** - Latest version with improved performance and features
- **React 19** - Latest React version with enhanced capabilities
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development

## 🛠️ Installation

1. Install dependencies:
  ```bash
  npm install
  # or
  yarn install
  ```

2. Start the development server:
  ```bash
  npm run dev
  # or
  yarn dev
  ```
3. Open [http://localhost:4028](http://localhost:4028) with your browser to see the result.

## 📁 Project Structure

```
precision-log/
├── public/                 # Static assets
├── src/
│   ├── app/                # App router pages
│   │   ├── homepage/       # Homepage
│   │   ├── services-overview/  # Services page
│   │   ├── about-us/       # About page
│   │   ├── contact-hub/    # Contact page
│   │   ├── client-portal/  # Client portal
│   │   ├── global-network/ # Global network page
│   │   └── layout.tsx      # Root layout component
│   ├── components/         # Reusable UI components
│   │   ├── common/         # Common components (Header, etc.)
│   │   └── ui/             # UI components (AppIcon, AppImage)
│   └── styles/             # Global styles and Tailwind configuration
├── next.config.mjs         # Next.js configuration
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
└── tailwind.config.js      # Tailwind CSS configuration
```

## 🧩 Pages

- **Homepage** (`/homepage`) - Main landing page with services overview
- **Services** (`/services-overview`) - Comprehensive logistics services
- **About Us** (`/about-us`) - Company story and team
- **Contact Hub** (`/contact-hub`) - Contact information and forms
- **Client Portal** (`/client-portal`) - Dashboard for clients
- **Global Network** (`/global-network`) - Partnership network map

## 🎨 Styling

This project uses Tailwind CSS for styling with the following features:
- Utility-first approach for rapid development
- Custom theme configuration
- Responsive design utilities
- PostCSS and Autoprefixer integration

## 📦 Available Scripts

- `npm run dev` - Start development server on port 4028
- `npm run build` - Build the application for production
- `npm run start` - Start the development server
- `npm run serve` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier

## 📱 Deployment

Build the application for production:

  ```bash
  npm run build
  ```

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial

You can check out the [Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## 🙏 Acknowledgments

- Powered by Next.js and React
- Styled with Tailwind CSS