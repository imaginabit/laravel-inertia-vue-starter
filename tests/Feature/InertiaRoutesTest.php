<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Inertia\Inertia;
use Inertia\Testing\AssertableInertia as Assert;
use PHPUnit\Framework\Attributes\Test;

class InertiaRoutesTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function it_shows_welcome_page(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Welcome')
            ->has('laravelVersion')
            ->has('phpVersion')
        );
    }

    #[Test]
    public function it_shows_dashboard_page_with_user_data(): void
    {
        $response = $this->get('/dashboard');

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Dashboard')
            ->has('user')
            ->where('user.name', 'Usuario Demo')
            ->where('user.email', 'demo@example.com')
        );
    }

    #[Test]
    public function welcome_page_shows_laravel_and_php_versions(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->whereType('laravelVersion', 'string')
            ->whereType('phpVersion', 'string')
            ->where('laravelVersion', app()->version())
            ->where('phpVersion', PHP_VERSION)
        );
    }
}
