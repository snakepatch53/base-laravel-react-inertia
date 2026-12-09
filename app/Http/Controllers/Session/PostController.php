<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;
use App\Http\Requests\Session\PostRequest;
use App\Models\Image;
use App\Models\Post;
use Inertia\Inertia;
use Inertia\Response;

class PostController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('session/posts', [
            'posts' => Post::with('image')->latest()->paginate(8)->withQueryString(),
            'images' => Image::orderByDesc('id')->get(),
        ]);
    }

    public function store(PostRequest $request)
    {
        Post::create($request->validated());

        return back()->with('success', 'Publicación creada.');
    }

    public function update(PostRequest $request, Post $post)
    {
        $post->update($request->validated());

        return back()->with('success', 'Publicación actualizada.');
    }

    public function destroy(Post $post)
    {
        $post->delete();

        return back()->with('success', 'Publicación eliminada.');
    }
}
