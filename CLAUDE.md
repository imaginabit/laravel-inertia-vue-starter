# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Quick Start

### Initial Setup

```bash
composer run setup
```

This installs dependencies, generates the app key, runs migrations, and builds frontend assets.

### Development

```bash
composer run dev
```

Runs all services concurrently: Laravel dev server, queue listener, log viewer, and Vite dev server.

### Production Build

```bash
npm run build
```

Builds optimized frontend assets for production.

### Testing

#### Run All Tests (PHP + JavaScript)

```bash
composer run test && npm run test:run
```

#### PHP Tests (Laravel/PHPUnit)

```bash
composer run test                    # Run tests
composer run test:coverage           # Run tests with coverage
php artisan test                     # Direct PHPUnit execution
php artisan test --filter=UserTest   # Run specific test
```

### Code Formatting

#### PHP (Laravel Pint)

```bash
composer run format       # Format all PHP files
composer run lint         # Check PHP formatting
```

#### JavaScript/Vue (Prettier + ESLint)

```bash
npm run format            # Format JS/Vue files
npm run lint              # Check JS/Vue formatting
npm run lint:fix          # Fix linting issues automatically
```

#### Format Everything

```bash
npm run format-all        # Format both PHP and JS/Vue files
composer run format-and-lint  # Format and lint both
```

#### Pre-commit Hooks (Automatic Formatting)

Automatic formatting is enabled via Husky. When you commit code:

- PHP files are automatically formatted with Pint
- JS/Vue files are automatically formatted with Prettier
- JS/Vue files are automatically linted with ESLint
- Files are only staged after formatting passes

To bypass pre-commit checks:

```bash
git commit --no-verify -m "Your message"
```

#### JavaScript/Vue Tests (Vitest)

```bash
npm run test          # Run tests in watch mode
npm run test:run      # Run tests once
npm run test:ui       # Run tests with UI
npm run test:coverage # Run tests with coverage
```

#### Coverage Reports

- **PHP**: `coverage/php-html/index.html`
- **JavaScript**: `coverage/js-html/index.html`

## Technology Stack

- **Backend**: Laravel 12.0 (PHP 8.2+)
- **Frontend**: Vue 3.5.24 with Composition API
- **Full-Stack Bridge**: Inertia.js (both client and server adapters)
- **Styling**: Tailwind CSS 4.0
- **Build Tool**: Vite 7.0.7
- **Database**: SQLite (default, easily switchable to MySQL/PostgreSQL)
- **Queue**: Database driver
- **Cache**: Database driver

## Architecture

This is a **full-stack Inertia.js application**. Key architectural notes:

- **No separate API layer**: Inertia.js handles server-client communication via standard requests
- **Traditional routing**: Laravel handles routing in `routes/web.php` and `routes/console.php`
- **Vue components as pages**: Route callbacks return `Inertia::render('PageName', props)`
- **SPA navigation**: Client-side transitions between pages managed by Inertia
- **Server-side rendering support**: Inertia handles SSR when needed

### Directory Structure

- **`app/Http/`** - Controllers and middleware (standard Laravel)
- **`app/Models/`** - Eloquent models (standard Laravel)
- **`resources/js/Pages/`** - Vue page components (Welcome.vue, Dashboard.vue)
- **`resources/js/`** - Frontend entry points (app.js, bootstrap.js)
- **`resources/css/`** - Stylesheets (app.css with Tailwind)
- **`routes/`** - Application routes (web.php, console.php, api.php)
- **`database/`** - Migrations, seeders, factories (SQLite database at `database/database.sqlite`)
- **`tests/`** - Feature and unit tests (PHPUnit)
  - **`tests/Unit/`** - Unit tests (e.g., UserTest.php)
  - **`tests/Feature/`** - Feature tests (e.g., InertiaRoutesTest.php)
  - **`tests/js/`** - JavaScript/Vue tests
    - **`tests/js/pages/`** - Page component tests
    - **`tests/js/components/`** - Reusable component tests

### Current Routes

- `GET /` - Welcome page (displays Laravel and PHP versions)
- `GET /dashboard` - Dashboard page (shows demo user data)

Both routes use Inertia to render Vue components without API calls.

## Available Commands

### Composer Scripts

```bash
composer run setup       # Full project setup
composer run dev         # Run all services (server, queue, logs, vite)
composer run test        # Run tests
composer run test:coverage # Run tests with coverage
```

### NPM Scripts

```bash
npm run dev          # Start Vite dev server
npm run build        # Build production assets
npm run test         # Run JS tests in watch mode
npm run test:run     # Run JS tests once
npm run test:ui      # Run JS tests with UI
npm run test:coverage # Run JS tests with coverage
```

### Laravel Artisan

```bash
php artisan serve          # Start development server
php artisan queue:listen   # Process queue jobs
php artisan pail          # View logs
php artisan migrate       # Run database migrations
php artisan test          # Run tests
```

### Code Quality

```bash
composer install  # Install PHP dependencies
npm install       # Install Node dependencies
```

## Custom Slash Commands

### `/commit [message] | --no-verify | --amend`

Smart git commit command that:

- Runs pre-commit checks (lint, build, tests) unless `--no-verify` is specified
- Auto-stages all modified/new files if none are staged
- Analyzes changes to determine if commit should be split into multiple commits
- Performs automatic code review (security, quality, best practices)
- Creates conventional commit messages
- Validates commit message format and content

### `/git-status`

Displays comprehensive git repository status including:

- Current branch and sync status with remote
- Staged vs unstaged changes
- Untracked files
- Commits ahead/behind remote
- Merge conflicts

## Development Notes

- **Database**: Uses SQLite by default (`database/database.sqlite`)
- **Session & Queue**: Both configured to use database driver
- **Cache**: Database driver configured
- **Tailwind CSS**: Version 4.0 with Vite plugin (@tailwindcss/vite)
- **Inertia.js**: v2.0 on server, v2.2.17 on client
- **Vue Version**: 3.5.24 with Composition API

## Configuration Files

- **`.env.example`** - Environment variables template
- **`vite.config.js`** - Vite build configuration (Vue + Tailwind plugins)
- **`vitest.config.js`** - Vitest testing configuration (JavaScript/Vue tests)
- **`composer.json`** - PHP dependencies and scripts
- **`package.json`** - Node dependencies and scripts
- **`phpunit.xml`** - PHPUnit testing configuration (with coverage settings)
- **`tests/setup.js`** - Test setup file for JavaScript/Vue tests

## Testing Stack

### PHP Testing

- **PHPUnit 11.5** - Testing framework for PHP
- **Laravel Testing Utilities** - Built-in Laravel testing helpers
- **Inertia Testing** - `AssertableInertia` for testing Inertia responses
- **Coverage** - HTML and XML reports (requires Xdebug or PCOV)

### JavaScript/Vue Testing

- **Vitest 4.0** - Fast unit testing framework for Vite
- **@vue/test-utils 2.4** - Vue 3 official testing utilities
- **@testing-library/vue 8.1** - DOM testing utilities for Vue
- **happy-dom** - Lightweight DOM implementation for faster tests
- **Coverage** - V8 coverage with HTML reports

## Example Tests

### PHP Unit Test (`tests/Unit/UserTest.php`)

Tests model behavior, database constraints, and business logic.

### PHP Feature Test (`tests/Feature/InertiaRoutesTest.php`)

Tests full HTTP requests, Inertia responses, and route behavior.

### JavaScript Page Test (`tests/js/pages/Dashboard.test.js`)

Tests Vue page components, props, and rendering.

### JavaScript Component Test (`tests/js/components/Button.test.js`)

Tests reusable Vue components and their interactions.

## Coverage Reports

Coverage reports are generated in:

- **`coverage/php-html/`** - HTML coverage for PHP code
- **`coverage/js-html/`** - HTML coverage for JavaScript/Vue code

View reports by opening `index.html` in your browser.

The project is pre-configured with optimal defaults for local development using SQLite, database-backed sessions/queues, concurrent service management via Composer scripts, and comprehensive testing setups for both PHP and JavaScript.
