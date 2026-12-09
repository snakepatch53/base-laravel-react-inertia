<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Image;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'name' => 'required|string|max:255',
            'slug' => 'required|string|max:255|regex:/^[a-z0-9-]+$/|unique:services,slug',
            'icon' => 'required|string|max:100',
            'description' => 'required|string|max:500',
            'features' => 'required|string',
            'page' => 'nullable|string',
            'faqs' => 'nullable|array',
            'image_ids' => 'nullable|array',
            'image_id' => 'required|exists:images,id',
            'parent_service_id' => 'nullable|exists:services,id',
        ];
    }

    public function index()
    {
        $images = Image::all();
        $allServices = Service::with(['image'])->get();
        $services = $allServices->whereNull('parent_service_id')->load('parent_service')->values();
        $parent = null;
        return inertia('session/services', compact('images', 'allServices', 'services', 'parent'));
    }
    public function show(string $slug)
    {
        $images = Image::all();
        $allServices = Service::with(['image'])->get();
        $service = $allServices->firstWhere('slug', $slug);
        if (!$service) return redirect()->route('auth.services.index');
        $services = $service->load(['sub_services', 'sub_services.image'])['sub_services'];
        $parent = $service;
        return inertia('session/services', compact('images', 'allServices', 'services', 'parent'));
    }
    // Service Page Editor
    public function edit(string $id)
    {
        $images = Image::all();
        $service = Service::with(['image'])->findOrFail($id);
        return inertia('session/service-page', compact('service', 'images'));
    }

    public function store(Request $request)
    {
        $request->validate($this->validations);
        Service::create($request->all());
        return back();
    }

    public function update(Request $request, Service $service)
    {
        $request->validate([
            ...$this->validations,
            'slug' => 'required|string|max:255|regex:/^[a-z0-9-]+$/|unique:services,slug,' . $service->id
        ]);
        $service->update($request->all());
        return back();
    }

    public function destroy(Service $service)
    {
        $service->delete();
        return back();
    }
}
