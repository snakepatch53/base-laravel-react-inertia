<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Partner;
use App\Services\Session\FileUploadService;
use Illuminate\Http\Request;

class PartnerController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'name' => 'required|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ];
    }
    public function index()
    {
        $partners = Partner::all();
        return inertia('session/partners', compact('partners'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        $data = FileUploadService::upload($request, 'image', config('paths.partners_url'));
        Partner::create($data);
        return back();
    }
    public function update(Request $request, Partner $partner)
    {
        $request->validate([...$this->validations, 'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048']);
        $data = FileUploadService::upload($request, 'image', config('paths.partners_url'), $partner->image);
        $partner->update($data);
        return back();
    }
    public function destroy(Partner $partner)
    {
        FileUploadService::delete(config('paths.partners_url'), $partner->image);
        $partner->delete();
        return back();
    }
}
