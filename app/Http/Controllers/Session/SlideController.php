<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Image;
use App\Models\Slide;
use Illuminate\Http\Request;


class SlideController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'title' => 'required|string|max:255',
            'description' => 'required|string|max:1000',
            'cta' => 'required|string|max:100',
            'cta_link' => 'required|string|max:1000',
            'image_id' => 'required|exists:images,id',
        ];
    }
    public function index()
    {
        $images = Image::all();
        $slides = Slide::with(['image'])->get();
        return inertia('session/slides', compact('images', 'slides'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        Slide::create($request->all());
        return back();
    }
    public function update(Request $request, Slide $slide)
    {
        $request->validate($this->validations);
        $slide->update($request->all());
        return back();
    }

    public function destroy(Slide $slide)
    {
        $slide->delete();
        return back();
    }
}
