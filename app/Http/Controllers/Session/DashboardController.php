<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;
use App\Models\Image;
use App\Models\Lead;
use App\Models\Post;
use App\Models\User;
use App\Services\Guest\DocsService;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(DocsService $docs): Response
    {
        return Inertia::render('session/home', [
            'stats' => [
                'posts' => Post::count(),
                'images' => Image::count(),
                'leads' => Lead::count(),
                'users' => User::count(),
                'docs' => count(glob(base_path('docs/*.md')) ?: []),
            ],
            'recentPosts' => Post::with('image')->latest()->take(5)->get(),
            'recentLeads' => Lead::latest()->take(5)->get(),
            'groups' => $docs->grouped(),
        ]);
    }

    public function components(): Response
    {
        return Inertia::render('session/components');
    }
}
