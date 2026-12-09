<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Image;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|regex:/^[a-z0-9-]+$/|unique:posts,slug',
            'author' => 'required|string|max:255',
            'tags' => 'required|string',
            'content' => 'string|nullable',
            'image_id' => 'required|exists:images,id',
        ];
    }
    public function index()
    {
        $images = Image::all();
        $posts = Post::with(['image'])->latest()->get();
        return inertia('session/posts', compact('images', 'posts'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        Post::create($request->all());
        return back();
    }
    public function update(Request $request, Post $post)
    {
        $request->validate([
            ...$this->validations,
            'slug' => 'required|string|max:255|regex:/^[a-z0-9-]+$/|unique:posts,slug,' . $post->id
        ]);
        $post->update($request->all());
        return back();
    }
    public function destroy(Post $post)
    {
        $post->delete();
        return back();
    }
}
