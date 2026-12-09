<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;
use App\Models\Image;
use App\Models\Post;
use App\Services\Session\FileUploadService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ImageController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('session/images', [
            'images' => Image::orderByDesc('id')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'images' => ['required', 'array'],
            'images.*.name' => ['required', 'string', 'max:255'],
            'images.*.file' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:2048'],
        ]);

        foreach ($request->file('images', []) as $index => $file) {
            $key = "images.{$index}.file";
            $uploaded = FileUploadService::upload($request, $key, config('paths.images_url'));

            Image::create([
                'name' => $uploaded[$key],
                'alt' => $request->input("images.{$index}.name") ?: '',
            ]);
        }

        return back()->with('success', 'Imágenes subidas.');
    }

    public function update(Request $request, Image $image)
    {
        $request->validate([
            'alt' => ['required', 'string', 'max:255'],
        ]);

        $image->update($request->only('alt'));

        return back()->with('success', 'Imagen actualizada.');
    }

    public function destroy(Image $image)
    {
        if (Post::where('image_id', $image->id)->exists()) {
            return back()->withErrors(['error' => 'No podés eliminar una imagen que está en uso por el blog.']);
        }

        try {
            $image->delete();
        } catch (\Illuminate\Database\QueryException) {
            return back()->withErrors(['error' => 'No podés eliminar una imagen que está en uso.']);
        }

        FileUploadService::delete(config('paths.images_url'), $image->name);

        return back()->with('success', 'Imagen eliminada.');
    }
}
