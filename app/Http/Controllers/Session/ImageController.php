<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Image;
use App\Models\Service;
use App\Services\Session\FileUploadService;
use Illuminate\Http\Request;

class ImageController extends Controller
{
    public function index()
    {
        $images = Image::all();
        return inertia('session/images', compact('images'));
    }
    public function store(Request $request)
    {
        $request->validate([
            'images' => 'required|array',
            'images.*.name' => 'required|string',
            'images.*.file' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);
        $data = [];
        foreach ($request->file('images') as  $index => $image) {
            $fileName = 'images.' . $index . '.file';
            $uploadedData = FileUploadService::upload($request, $fileName, config('paths.images_url'));
            $data[] = [
                'name' => $uploadedData[$fileName],
                'alt' => $request->input('images')[$index]['name'] ?? '',
            ];
        }
        Image::insert($data);
        return back();
    }

    public function update(Request $request, Image $image)
    {
        $request->validate(['alt' => 'required|string|max:255']);
        $image->update($request->only('alt'));
        return back();
    }

    public function destroy(Image $image)
    {
        $services = Service::whereJsonContains('image_ids', $image->id)->get();
        if ($services->count() > 0) return back()->withErrors(['error' => 'Cannot delete image because it is in use.']);
        try {
            $image->delete();
        } catch (\Illuminate\Database\QueryException $e) {
            return back()->withErrors(['error' => 'Cannot delete image because it is in use.']);
        }
        FileUploadService::delete(config('paths.images_url'), $image->name);
        return back();
    }
}
