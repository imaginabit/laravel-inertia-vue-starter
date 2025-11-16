# Testing Guide

This project has a comprehensive testing setup for both PHP (Laravel) and JavaScript (Vue) code.

## Quick Start

Run all tests:
```bash
composer run test && npm run test:run
```

## Testing Stack

### PHP Testing
- **PHPUnit 11.5** - Testing framework
- **Laravel Testing Utilities** - Built-in testing helpers
- **Inertia Testing** - `AssertableInertia` for testing Inertia responses

### JavaScript Testing
- **Vitest 4.0** - Fast testing framework for Vite
- **@vue/test-utils** - Official Vue testing utilities
- **@testing-library/vue** - DOM testing utilities
- **happy-dom** - Lightweight DOM implementation

## Running Tests

### PHP Tests (Laravel/PHPUnit)

```bash
# Run all PHP tests
composer run test

# Run tests with coverage (requires Xdebug)
composer run test:coverage

# Run specific test
php artisan test --filter=UserTest

# Run unit tests only
php artisan test --group=unit

# Run feature tests only
php artisan test --group=feature
```

### JavaScript/Vue Tests (Vitest)

```bash
# Run tests in watch mode
npm run test

# Run tests once
npm run test:run

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- Dashboard.test.js

# Run tests matching pattern
npm test -- --run --reporter=verbose --reporter=hanging-process
```

## Test Structure

### PHP Tests

```
tests/
├── Unit/
│   ├── ExampleTest.php
│   └── UserTest.php          # Tests for User model
├── Feature/
│   ├── ExampleTest.php
│   └── InertiaRoutesTest.php # Tests for Inertia routes
└── TestCase.php
```

**Unit Tests** (`tests/Unit/`):
- Test individual components in isolation
- Fast execution
- No database access (or use in-memory SQLite)
- Example: User model, helpers, services

**Feature Tests** (`tests/Feature/`):
- Test complete features
- Full HTTP requests/responses
- Database integration
- Example: Routes, controllers, Inertia pages

### JavaScript Tests

```
tests/
├── js/
│   ├── setup.js              # Test setup
│   ├── pages/
│   │   ├── Welcome.test.js   # Welcome page tests
│   │   └── Dashboard.test.js # Dashboard page tests
│   └── components/
│       └── Button.test.js    # Button component tests
└── setup.js                  # Test setup for JS
```

## Writing Tests

### PHP Unit Test Example

```php
<?php

namespace Tests\Unit;

use Tests\TestCase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

class UserTest extends TestCase
{
    use RefreshDatabase;

    /** @test */
    public function it_can_create_a_user(): void
    {
        $user = User::factory()->create([
            'name' => 'Juan Pérez',
            'email' => 'juan@example.com',
        ]);

        $this->assertDatabaseHas('users', [
            'email' => 'juan@example.com',
        ]);

        $this->assertEquals('Juan Pérez', $user->name);
    }
}
```

### PHP Feature Test Example

```php
<?php

namespace Tests\Feature;

use Tests\TestCase;
use Inertia\Testing\AssertableInertia as Assert;

class InertiaRoutesTest extends TestCase
{
    /** @test */
    public function it_shows_dashboard_page(): void
    {
        $response = $this->get('/dashboard');

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Dashboard')
            ->has('user')
            ->where('user.name', 'Usuario Demo')
        );
    }
}
```

### JavaScript Page Test Example

```javascript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Dashboard from '../../../resources/js/Pages/Dashboard.vue'

describe('Dashboard Page', () => {
  it('renders correctly with user data', () => {
    const user = {
      name: 'Usuario Demo',
      email: 'demo@example.com'
    }

    const wrapper = mount(Dashboard, {
      props: { user }
    })

    expect(wrapper.text()).toContain('Usuario Demo')
    expect(wrapper.text()).toContain('demo@example.com')
  })
})
```

## Coverage Reports

### PHP Coverage

Generate coverage:
```bash
composer run test:coverage
```

View HTML report:
```bash
open coverage/php-html/index.html
```

Reports:
- HTML: `coverage/php-html/index.html`
- Clover XML: `coverage/php-clover.xml`
- XML: `coverage/php-xml/`

### JavaScript Coverage

Generate coverage:
```bash
npm run test:coverage
```

View HTML report:
```bash
open coverage/js-html/index.html
```

Coverage is configured in `vitest.config.js` with:
- V8 provider for fast coverage
- Excludes: node_modules, tests/, vendor/, etc.
- HTML, text, and JSON reporters

## Best Practices

### PHP Tests
1. **Use descriptive test names**: `it_can_create_a_user()` not `testCreateUser()`
2. **Group related tests**: Use `@test` annotation or `test_` prefix
3. **Test in isolation**: Unit tests should not depend on other tests
4. **Use factories**: Create test data with model factories
5. **Refresh database**: Use `RefreshDatabase` trait for isolation
6. **Test Inertia responses**: Use `assertInertia()` for Inertia pages

### JavaScript Tests
1. **Follow AAA pattern**: Arrange, Act, Assert
2. **Mock props**: Provide all required props for components
3. **Test behavior, not implementation**: Focus on what the component does
4. **Use data-testid**: Add `data-testid` attributes for reliable queries
5. **Clean up after tests**: Use `afterEach` cleanup from setup.js
6. **Test with realistic data**: Use data similar to production

## Continuous Integration

Example CI pipeline:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  php-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-php@v3
        with:
          php-version: '8.2'
      - run: composer install
      - run: composer run test:coverage

  js-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:coverage
```

## Troubleshooting

### PHP Tests

**Error: "Class 'PHPUnit\\Framework\\TestCase' not found"**
- Solution: Run `composer install`

**Coverage not generating**
- Solution: Install Xdebug: `pecl install xdebug`
- Or use PCOV: `pecl install pcov`

**Database errors in tests**
- Solution: Ensure `RefreshDatabase` trait is used
- Check `.env.testing` exists (or use in-memory SQLite)

### JavaScript Tests

**"Module not found" errors**
- Solution: Check paths in `vitest.config.js`
- Ensure happy-dom or jsdom is installed

**Vue components not rendering**
- Solution: Add `@vue/test-utils` to tests
- Mock router/inertia if needed

**Coverage not working**
- Solution: Ensure Vitest 0.26+ for native V8 coverage
- Check coverage config in `vitest.config.js`

## Resources

- [PHPUnit Documentation](https://phpunit.de/documentation.html)
- [Laravel Testing Guide](https://laravel.com/docs/testing)
- [Inertia Testing](https://inertiajs.com/testing)
- [Vitest Documentation](https://vitest.dev/)
- [Vue Test Utils Guide](https://vue-test-utils.vuejs.org/)
- [Testing Library Vue](https://testing-library.com/docs/vue-testing-library/intro/)
