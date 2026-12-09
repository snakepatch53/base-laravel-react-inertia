<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Post;
use App\Services\Common\InfoFormatService;
use Inertia\Inertia;
use Inertia\Response;

class BlogController extends Controller
{
    public function index(): Response
    {
        [, $info] = InfoFormatService::format();

        return Inertia::render('guest/blog/index', [
            'info' => $info,
            'posts' => Post::with('image')->latest()->paginate(6),
        ]);
    }

    public function show(string $slug): Response
    {
        $post = Post::with('image')->where('slug', $slug)->firstOrFail();

        [, $info] = InfoFormatService::format();

        return Inertia::render('guest/blog/show', [
            'info' => $info,
            'post' => $post,
            'related' => Post::with('image')->whereKeyNot($post->id)->latest()->take(3)->get(),
        ]);
    }
}
