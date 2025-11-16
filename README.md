# Laravel + Vue 3 + InertiaJS Full-Stack Template

A modern, production-ready starter template combining Laravel 12, Vue 3 (Composition API), InertiaJS, and Tailwind CSS 4. This template provides a complete full-stack development environment with testing, code formatting, and developer tools pre-configured.

![Laravel](https://img.shields.io/badge/Laravel-12.0-red.svg?style=flat-square)
![Vue](https://img.shields.io/badge/Vue-3.5-4FC08D.svg?style=flat-square)
![InertiaJS](https://img.shields.io/badge/InertiaJS-Latest-blue.svg?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC.svg?style=flat-square)
![PHP](https://img.shields.io/badge/PHP-8.2+-777BB4.svg?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-3178C6.svg?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)

## ✨ Features

### Core Technologies

- **[Laravel 12.0](https://laravel.com/docs/12.x)** - Latest Laravel framework with modern PHP 8.2+
- **[Vue 3.5](https://vuejs.org/)** - Composition API, `<script setup>`, TypeScript support
- **[InertiaJS](https://inertiajs.com/)** - SPA experience without the complexity
- **[Tailwind CSS 4.0](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Vite 7.0](https://vitejs.dev/)** - Lightning-fast build tool
- **[Laravel Sail](https://laravel.com/docs/12.x/sail)** - Docker development environment

### Developer Experience

- **Hot Module Replacement (HMR)** - Instant feedback during development
- **TypeScript Ready** - Full TypeScript support for Vue components
- **Auto-formatting** - Prettier + ESLint for JavaScript/TypeScript
- **PHP Code Standards** - Laravel Pint for consistent PHP formatting
- **Git Hooks** - Pre-commit hooks ensure code quality

### Testing Suite

- **PHPUnit 11.5** - Comprehensive PHP testing with coverage
- **Vitest 4.0** - Fast unit testing for Vue components
- **Vue Test Utils** - Official testing utilities for Vue 3
- **Coverage Reports** - PCOV for PHP coverage, vitest coverage for JS

### Code Quality

- **ESLint 9** - JavaScript/TypeScript linting
- **Prettier 3** - Opinionated code formatter
- **Conventional Commits** - Standardized commit messages
- **Security** - Helmet, CSRF protection, and security headers configured

## 🚀 Quick Start

### Option 1: Use as GitHub Template (Recommended)

1. **Click "Use this template"** on the GitHub repository page
2. **Clone your new repository:**

   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd YOUR-REPO-NAME
   ```

3. **Install dependencies:**

   ```bash
   # Install PHP dependencies
   composer install

   # Install Node.js dependencies
   npm install

   # Setup environment
   cp .env.example .env
   php artisan key:generate
   ```

4. **Start development server:**

   ```bash
   npm run dev
   ```

5. **Visit your application:**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:8000

That's it! Start building your application.

### Option 2: With Laravel Sail (Docker)

1. **Clone the repository:**

   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd YOUR-REPO-NAME
   ```

2. **Install dependencies:**

   ```bash
   ./vendor/bin/sail up -d
   ./vendor/bin/sail composer install
   ./vendor/bin/sail npm install
   ```

3. **Setup environment:**

   ```bash
   ./vendor/bin/sail artisan key:generate
   ./vendor/bin/sail npm run dev
   ```

4. **Access the application:**
   - Frontend: http://localhost
   - Backend: http://localhost

## 📖 Full Documentation

For detailed setup instructions, development workflow, testing guide, and troubleshooting, see:

**[📘 Complete Setup Guide](PROJECT_SETUP_GUIDE.md)**

This guide includes:

- Installation methods (standard, Docker/Sail, cloning)
- Database configuration (SQLite, MySQL, PostgreSQL)
- Development workflow best practices
- Testing instructions
- Code formatting guidelines
- Production deployment tips

## 🛠️ Tech Stack

| Component          | Technology        | Version    |
| ------------------ | ----------------- | ---------- |
| Backend Framework  | Laravel           | 12.0       |
| PHP Version        | PHP               | 8.2+       |
| Frontend Framework | Vue.js            | 3.5        |
| Full-Stack Bridge  | InertiaJS         | Latest     |
| CSS Framework      | Tailwind CSS      | 4.0        |
| Build Tool         | Vite              | 7.0        |
| Database           | SQLite (default)  | -          |
| Testing (PHP)      | PHPUnit           | 11.5       |
| Testing (JS)       | Vitest            | 4.0        |
| Code Format (PHP)  | Laravel Pint      | 1.24       |
| Code Format (JS)   | Prettier + ESLint | 3.6 / 9.39 |
| Docker             | Laravel Sail      | 1.41       |

## 📁 Project Structure

```
├── app/                    # Laravel application code
│   ├── Http/Controllers/  # Controllers
│   ├── Models/            # Eloquent models
│   └── ...
├── resources/
│   ├── js/
│   │   ├── Pages/        # Inertia page components (Vue)
│   │   ├── Components/   # Reusable Vue components
│   │   └── app.js        # Frontend entry point
│   └── css/
│       └── app.css       # Tailwind entry point
├── routes/                # Laravel routes
├── tests/                 # Test files
│   ├── Feature/          # Feature tests
│   └── Unit/             # Unit tests
├── package.json          # Node.js dependencies
├── composer.json         # PHP dependencies
├── vite.config.js        # Vite configuration
└── tailwind.config.js    # Tailwind configuration
```

## 🧪 Testing

### Run PHP Tests

```bash
# Run all tests
composer test

# Run with coverage
composer test:coverage
```

### Run JavaScript/Vue Tests

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Watch mode
npm run test:ui
```

## 🎨 Code Formatting

### Format PHP Code

```bash
# Format with Pint
composer format
```

### Format JavaScript/TypeScript

```bash
# Format with Prettier
npm run format

# Check formatting
npm run format:check

# Lint with ESLint
npm run lint
npm run lint:fix
```

### Format All (PHP + JS)

```bash
npm run format-all
```

## 🔧 Available Scripts

### Composer Scripts

- `composer setup` - Complete project setup (install, migrate, build)
- `composer dev` - Start all development services
- `composer test` - Run PHP tests
- `composer test:coverage` - Run tests with coverage
- `composer format` - Format PHP code
- `composer lint` - Lint PHP code

### NPM Scripts

- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run Vitest tests
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Lint with ESLint
- `npm run format` - Format with Prettier

## 🚀 Production Deployment

1. **Optimize for production:**

   ```bash
   composer install --optimize-autoloader --no-dev
   npm run build
   ```

2. **Generate application key:**

   ```bash
   php artisan key:generate
   ```

3. **Run migrations:**

   ```bash
   php artisan migrate
   ```

4. **Optimize Laravel:**
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

For detailed deployment instructions, see the [Complete Setup Guide](PROJECT_SETUP_GUIDE.md#production-deployment).

## 📝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🛡️ Security

If you discover security vulnerabilities, please email [your-email@example.com] instead of using the issue tracker.

## 📄 License

This project is open-sourced and licensed under the [MIT License](LICENSE).

## 👥 Credits

Built with ❤️ using:

- [Laravel](https://laravel.com)
- [Vue.js](https://vuejs.org)
- [InertiaJS](https://inertiajs.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)

## 📚 Learn More

- [Laravel Documentation](https://laravel.com/docs/12.x)
- [Vue 3 Documentation](https://vuejs.org/guide/)
- [InertiaJS Documentation](https://inertiajs.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)

---

**Happy Coding! 🎉**
