# Project Setup Guide

## Template Information

This is a **full-stack starter template** designed to help you quickly spin up modern Laravel + Vue 3 applications using InertiaJS for seamless full-stack development.

**What makes this template special:**

- 🎯 **Zero Configuration Start**: Install dependencies and start coding immediately
- 🔧 **Pre-configured Tooling**: Testing, formatting, linting, and git hooks ready to use
- 🚀 **Production-Ready**: Optimized build, security headers, and deployment best practices
- 📚 **Well-Documented**: Comprehensive guides and examples included

**Use this template as:**

1. A starting point for new Laravel + Vue projects
2. A reference implementation of modern full-stack patterns
3. A learning resource for Laravel, Vue 3, and InertiaJS integration

---

## Project Setup Guide

A comprehensive guide for setting up this Laravel + Vue 3 + InertiaJS project from scratch.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Overview](#project-overview)
3. [Quick Start (Recommended)](#quick-start-recommended)
4. [Installation Methods](#installation-methods)
5. [Development Workflow](#development-workflow)
6. [Using Laravel Sail (Docker)](#using-laravel-sail-docker)
7. [Testing](#testing)
8. [Code Formatting](#code-formatting)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

- **PHP 8.2+** (with extensions: pdo, mbstring, xml, gd, zip, intl)
- **Composer 2.5+**
- **Node.js 18+** and **NPM 9+**
- **Git**
- **SQLite3** (or MySQL/PostgreSQL)

### Optional (but recommended)

- **Docker & Docker Compose** (for Laravel Sail)
- **PHPStorm** or **VS Code** (with PHP and Vue extensions)
- **Xdebug** (for PHP debugging and coverage)

---

## Project Overview

This is a modern full-stack application built with:

- **Backend**: Laravel 12.0 (PHP 8.2+)
- **Frontend**: Vue 3.5 with Composition API
- **Full-Stack Bridge**: Inertia.js (no separate API needed!)
- **Styling**: Tailwind CSS 4.0
- **Build Tool**: Vite 7.0.7
- **Database**: SQLite (default, easily switchable)
- **Testing**: PHPUnit 11.5 + Vitest 4.0
- **Code Quality**: Laravel Pint + Prettier + ESLint + Husky

### Key Features

- ✅ **No API Layer**: Inertia.js handles server-client communication
- ✅ **SPA Experience**: Client-side navigation without page reloads
- ✅ **Full Testing Suite**: PHP + JavaScript/Vue tests with coverage
- ✅ **Automatic Formatting**: Pre-commit hooks format your code
- ✅ **TypeScript Support**: Ready for TypeScript adoption
- ✅ **Docker Ready**: Laravel Sail configuration included

---

## Quick Start (Recommended)

If you're on a fresh system, follow these steps:

```bash
# 1. Clone or create project directory
mkdir my-project && cd my-project

# 2. Copy project files here
# (From this repository)

# 3. Install PHP dependencies
composer install

# 4. Install Node.js dependencies
npm install

# 5. Setup environment
cp .env.example .env
php artisan key:generate

# 6. Create SQLite database and run migrations
touch database/database.sqlite
php artisan migrate

# 7. Build frontend assets
npm run build

# 8. Start development server
composer run dev
```

Visit `http://localhost:8000` - You're ready! 🎉

---

## Using This Template

### As a GitHub Template (Recommended for New Projects)

1. **Click "Use this template"** on the GitHub repository page
2. **Name your repository** (e.g., `my-awesome-app`)
3. **Clone your new repository:**
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   cd YOUR-REPO-NAME
   ```
4. **Follow the [Quick Start](#quick-start-recommended) guide above**

### After Cloning (Alternative Method)

1. **Clone this repository:**
   ```bash
   git clone https://github.com/ORIGINAL-OWNER/templaravel.git
   cd templaravel
   ```
2. **Remove the git history** (optional, but recommended for a clean start):
   ```bash
   rm -rf .git
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. **Update the following files** to reflect your project:
   - `composer.json`: Update name, description, and keywords
   - `README.md`: Update project name and description
   - `.env.example`: Update APP_NAME and other relevant values
4. **Follow the [Quick Start](#quick-start-recommended) guide above**

### Important: Update composer.json

After creating your project from this template, update the package information in `composer.json`:

```json
{
  "name": "your-vendor/your-project-name",
  "description": "Your project description here",
  "keywords": ["laravel", "vue", "your-custom-keywords"]
}
```

---

## Installation Methods

### Method 1: Standard Installation (No Docker)

#### Step 1: Install PHP Dependencies

```bash
composer install --optimize-autoloader --no-dev
```

#### Step 2: Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` file:

```env
APP_NAME="Your App Name"
APP_ENV=local
APP_KEY=base64:YOUR_KEY
APP_DEBUG=true
APP_URL=http://localhost

DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/project/database/database.sqlite

# Or for MySQL:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=your_database
# DB_USERNAME=username
# DB_PASSWORD=password
```

Generate application key:

```bash
php artisan key:generate
```

#### Step 3: Install Node.js Dependencies

```bash
npm install
```

#### Step 4: Database Setup

```bash
# SQLite (default)
touch database/database.sqlite
php artisan migrate

# MySQL (if using MySQL)
mysql -u root -p
CREATE DATABASE your_database;
exit
php artisan migrate
```

#### Step 5: Build Assets

```bash
# Development (with watch mode)
npm run dev

# OR Production build
npm run build
```

#### Step 6: Start Development Server

```bash
# Terminal 1: Start Laravel server
php artisan serve

# Terminal 2: Start Vite dev server (if not using composer run dev)
npm run dev

# OR use concurrent services (recommended)
composer run dev
```

This starts:

- Laravel server (port 8000)
- Vite dev server (port 5173)
- Queue worker
- Log viewer

---

### Method 2: Using Laravel Sail (Docker) - Recommended for Docker Users

Laravel Sail is Docker-based development environment that's **pre-configured** in this project!

#### Prerequisites

- Docker Desktop installed and running
- Docker Compose installed

#### Quick Setup with Sail

```bash
# 1. Copy project files
# (Same as Method 1, steps 1-4)

# 2. Install dependencies
composer install
npm install

# 3. Setup environment
cp .env.example .env
php artisan key:generate

# 4. Create SQLite database
touch database/database.sqlite
php artisan migrate

# 5. Build frontend
npm run build

# 6. Use Sail commands instead of php artisan
./vendor/bin/sail up -d

# 7. Access application
# Visit http://localhost
```

#### Sail vs Standard Commands

| Standard Command      | Sail Equivalent                      |
| --------------------- | ------------------------------------ |
| `php artisan migrate` | `./vendor/bin/sail artisan migrate`  |
| `composer install`    | `./vendor/bin/sail composer install` |
| `npm install`         | `./vendor/bin/sail npm install`      |
| `npm run dev`         | `./vendor/bin/sail npm run dev`      |
| `php artisan test`    | `./vendor/bin/sail test`             |

#### Sail Workflow

```bash
# Start all services (in background)
./vendor/bin/sail up -d

# View logs
./vendor/bin/sail logs

# Stop services
./vendor/bin/sail down

# Run commands in containers
./vendor/bin/sail artisan migrate
./vendor/bin/sail npm run dev
./vendor/bin/sail test
./vendor/bin/sail composer install
```

**Note**: No changes to project files are needed! Sail works out of the box with the existing configuration.

---

### Method 3: Clone Existing Repository

If you have access to the git repository:

```bash
# Clone repository
git clone <repository-url> my-project
cd my-project

# Install dependencies
composer install
npm install

# Setup environment
cp .env.example .env
php artisan key:generate

# Database setup
touch database/database.sqlite
php artisan migrate

# Build assets
npm run build

# Start development
composer run dev
```

---

## Development Workflow

### Starting Development

```bash
# Start all services
composer run dev

# Or manually start each service:
php artisan serve                    # Terminal 1
npm run dev                          # Terminal 2 (optional)
php artisan queue:listen             # Terminal 3 (optional)
php artisan pail                     # Terminal 4 (optional) application logs.
```

### Working with Code

#### Backend (PHP/Laravel)

```bash
# Create controller
php artisan make:controller MyController

# Create model
php artisan make:model MyModel

# Create migration
php artisan make:migration create_my_table

# Run migrations
php artisan migrate

# Rollback migrations
php artisan migrate:rollback

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

#### Frontend (Vue/Inertia)

Create new pages in `resources/js/Pages/`:

```bash
# Example: resources/js/Pages/Users.vue
<template>
  <div>
    <h1>Users</h1>
    <div v-for="user in users" :key="user.id">
      {{ user.name }}
    </div>
  </div>
</template>

<script setup>
defineProps(['users'])
</script>
```

Add route in `routes/web.php`:

```php
Route::get('/users', function () {
    return Inertia::render('Users', [
        'users' => User::all()
    ]);
})->name('users');
```

### Environment-Specific Configuration

#### Development (.env)

```env
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost

# Database (SQLite)
DB_CONNECTION=sqlite
DB_DATABASE=/absolute/path/to/database/database.sqlite

# OR MySQL/PostgreSQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=project_dev
DB_USERNAME=dev_user
DB_PASSWORD=password
```

#### Production

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://yourdomain.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=project_production
DB_USERNAME=prod_user
DB_PASSWORD=secure_password
```

---

## Testing

### Running Tests

#### PHP Tests (PHPUnit)

```bash
# Run all tests
composer run test

# Run with coverage
composer run test:coverage

# Run specific test
php artisan test --filter=UserTest

# Run unit tests only
php artisan test --group=unit

# Run feature tests only
php artisan test --group=feature
```

#### JavaScript/Vue Tests (Vitest)

```bash
# Run tests in watch mode
npm run test

# Run tests once
npm run test:run

# Run with coverage
npm run test:coverage

# Run with UI
npm run test:ui
```

#### Run All Tests

```bash
composer run test && npm run test:run
```

### Writing Tests

#### PHP Unit Test Example

```php
<?php
// tests/Unit/MyServiceTest.php

namespace Tests\Unit;

use Tests\TestCase;
use App\Services\MyService;
use Illuminate\Foundation\Testing\RefreshDatabase;

class MyServiceTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function it_can_process_data(): void
    {
        $service = new MyService();
        $result = $service->process('test data');

        $this->assertEquals('processed', $result);
    }
}
```

#### Vue Component Test Example

```javascript
// tests/js/pages/MyPage.test.js

import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyPage from '../../../resources/js/Pages/MyPage.vue'

describe('MyPage', () => {
  it('renders correctly', () => {
    const wrapper = mount(MyPage, {
      props: { title: 'Test Title' },
    })

    expect(wrapper.text()).toContain('Test Title')
  })
})
```

---

## Code Formatting

This project has **automatic code formatting** enabled!

### Pre-commit Hooks

When you run `git commit`:

- ✅ PHP files auto-formatted with Laravel Pint
- ✅ JS/Vue files auto-formatted with Prettier
- ✅ JS/Vue files linted with ESLint
- ✅ Files staged after formatting passes

### Manual Formatting

#### Format PHP

```bash
# Format all PHP files
composer run format

# Check formatting
composer run lint
```

#### Format JavaScript/Vue

```bash
# Format JS/Vue files
npm run format

# Lint JS/Vue files
npm run lint

# Fix linting issues
npm run lint:fix
```

#### Format Everything

```bash
# Format both PHP and JS/Vue
npm run format-all

# Format and lint both
composer run format-and-lint
```

### Configuration Files

- **PHP**: `pint.json` (Laravel Pint config)
- **Prettier**: `.prettierrc` (code formatting)
- **ESLint**: `eslint.config.js` (linting rules)
- **Husky**: `.husky/pre-commit` (git hooks)

---

## Using Laravel Sail (Docker)

### Why Use Sail?

- ✅ **Consistent Environment**: Same across all developers
- ✅ **No Local Setup**: Works on Windows, Mac, Linux
- ✅ **Multiple PHP Versions**: Switch PHP versions easily
- ✅ **All Services**: MySQL, Redis, Meilisearch, etc.
- ✅ **Production Parity**: Closest to production environment

### Sail Commands

```bash
# Start services
./vendor/bin/sail up -d

# Stop services
./vendor/bin/sail down

# View logs
./vendor/bin/sail logs
./vendor/bin/sail logs -f            # Follow logs

# Execute commands in container
./vendor/bin/sail artisan migrate
./vendor/bin/sail composer install
./vendor/bin/sail npm install
./vendor/bin/sail test
./vendor/bin/sail npm run dev

# Access MySQL
./vendor/bin/sail mysql

# Run artisan commands
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate:fresh --seed

# Run tests
./vendor/bin/sail test
./vendor/bin/sail test --coverage

# Use PHP
./vendor/bin/sail php --version
./vendor/bin/sail php artisan list

# Use Composer
./vendor/bin/sail composer install
./vendor/bin/sail composer update

# Use Node/NPM
./vendor/bin/sail node --version
./vendor/bin/sail npm run build
```

### Configure Sail (Optional)

Edit `docker-compose.yml`:

```yaml
services:
  laravel.test:
    build:
      context: ./vendor/laravel/sail/runtimes/8.4
      dockerfile: Dockerfile
      args:
        APP_SERVICE: laravel.test
        PHP_VERSION: 8.4
    environment:
      - WWWUSER=1000
      - WWWGROUP=1000
    ports:
      - '${APP_PORT:-80}:80'
      - '${VITE_PORT:-5173}:5173'
    volumes:
      - ./:/var/www/html
    depends_on:
      - mysql
    networks:
      - sail

  mysql:
    image: mysql/mysql-server:8.0
    environment:
      MYSQL_ROOT_PASSWORD: '${DB_PASSWORD}'
      MYSQL_DATABASE: '${DB_DATABASE}'
      MYSQL_USER: '${DB_USERNAME}'
      MYSQL_PASSWORD: '${DB_PASSWORD}'
    ports:
      - '${FORWARD_DB_PORT:-3306}:3306'
    volumes:
      - sailmysql:/var/lib/mysql
    networks:
      - sail
    healthcheck:
      test: ['CMD', 'mysqladmin', 'ping', '-p${DB_PASSWORD}']
      retries: 10
      interval: 10
      timeout: 5s
```

### Sail Alias (Recommended)

Add to your `~/.bashrc` or `~/.zshrc`:

```bash
alias sail='[ -f sail ] && sh sail || sh vendor/bin/sail'
```

Now use:

```bash
sail up -d
sail artisan migrate
sail test
```

---

## Troubleshooting

### Common Issues

#### Port Already in Use

```bash
# Kill process on port 8000
lsof -ti:8000 | xargs kill -9

# Or use different port
php artisan serve --port=8001
```

#### Permission Denied

```bash
# Fix storage permissions
sudo chown -R $USER:$GROUP storage/
sudo chown -R $USER:$GROUP bootstrap/cache/

# Give write permissions
chmod -R 775 storage/
chmod -R 775 bootstrap/cache/
```

#### Node Modules Issues

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Or with Yarn
yarn install
```

#### Composer Issues

```bash
# Clear composer cache
composer clear-cache

# Optimize autoloader
composer dump-autoload

# Install with no scripts (if issues)
composer install --no-scripts
```

#### SQLite Issues

```bash
# Check file exists and has permissions
ls -la database/database.sqlite

# Check SQLite extension
php -m | grep sqlite

# If missing, install
sudo apt-get install php8.4-sqlite3  # Ubuntu/Debian
brew install php-sqlite               # macOS
```

#### Vite Not Loading

```bash
# Check manifest
cat public/build/manifest.json

# Rebuild assets
npm run build

# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

#### Database Connection Issues

```bash
# Test database connection
php artisan tinker
> DB::connection()->getPdo();

# Check .env file
cat .env

# Clear config cache
php artisan config:clear
php artisan config:cache
```

#### Docker/Sail Issues

```bash
# Rebuild containers
./vendor/bin/sail down
./vendor/bin/sail build --no-cache
./vendor/bin/sail up -d

# View container logs
./vendor/bin/sail logs -f

# Access container shell
./vendor/bin/sail shell

# MySQL access
./vendor/bin/sail mysql
```

### Reset Everything

If something is really broken:

```bash
# Reset database
php artisan migrate:fresh --seed

# Clear all caches
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
php artisan optimize:clear

# Rebuild assets
rm -rf node_modules/.vite
npm run build

# Reset permissions
sudo chown -R $USER:$GROUP storage/
sudo chown -R $USER:$GROUP bootstrap/cache/
chmod -R 775 storage/
chmod -R 775 bootstrap/cache/

# Restart services
composer run dev
```

---

## Performance Optimization

### Production Build

```bash
# Optimize for production
composer install --optimize-autoloader --no-dev
npm run build

# Cache configuration
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Pre-compile assets (if using Vite)
npm run build
```

### Optimize Images

```bash
# Install imagick or gd
sudo apt-get install php8.4-imagick

# Create symbolic link for storage
php artisan storage:link
```

### Enable OPcache

Add to `.env`:

```env
OPcache_ENABLE=1
```

In production php.ini:

```ini
opcache.enable=1
opcache.memory_consumption=256
opcache.interned_strings_buffer=16
opcache.max_accelerated_files=20000
opcache.validate_timestamps=0
opcache.save_comments=1
```

---

## Security Checklist

- [ ] Set strong `APP_KEY` in production
- [ ] Set `APP_DEBUG=false` in production
- [ ] Use HTTPS in production
- [ ] Set secure session cookies
- [ ] Configure CORS properly
- [ ] Keep dependencies updated
- [ ] Run security audits
- [ ] Use CSRF protection (built-in)
- [ ] Validate all inputs
- [ ] Sanitize user data
- [ ] Use prepared statements (Eloquent ORM)
- [ ] Implement proper authorization
- [ ] Set up firewall/WAF

---

## Resources

### Documentation

- [Laravel Documentation](https://laravel.com/docs)
- [Vue 3 Documentation](https://vuejs.org/guide/)
- [Inertia.js Documentation](https://inertiajs.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/guide/)

### Tools

- [Laravel Sail](https://laravel.com/docs/sail)
- [Laravel Pint](https://laravel.com/docs/pint)
- [PHPUnit](https://phpunit.de/documentation.html)
- [Vitest](https://vitest.dev/)
- [Prettier](https://prettier.io/docs)
- [ESLint](https://eslint.org/docs)

### Community

- [Laravel Forums](https://laracasts.com/discuss)
- [Laravel Discord](https://discord.gg/laravel)
- [Vue Discord](https://discord.com/invite/vue)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/laravel+vue)

---

## Tips & Best Practices

1. **Use Version Control**: Commit early and often
2. **Write Tests**: Especially for complex business logic
3. **Use Git Hooks**: Already configured in this project
4. **Code Reviews**: Review your own code before committing
5. **Document Code**: Comment complex logic
6. **Follow Standards**: PSR-12 for PHP, standard conventions for JS/Vue
7. **Environment Variables**: Never commit `.env` file
8. **Keep Dependencies Updated**: Run `composer update` and `npm update` regularly
9. **Use Migration Files**: For database changes
10. **Optimize Images**: Use proper formats (WebP, AVIF)

---

## Conclusion

This project is **production-ready** with:

- ✅ Full testing suite
- ✅ Code formatting and linting
- ✅ Pre-commit hooks
- ✅ Docker support (Sail)
- ✅ Modern tech stack
- ✅ Best practices built-in

**You're ready to start building!** 🚀

If you have issues, check the [Troubleshooting](#troubleshooting) section or open an issue in the repository.
