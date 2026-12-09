<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\ServiceArea;
use App\Services\Common\GoogleService;
use App\Services\SearchLocationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;

class ServiceAreaController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'title' => 'required|string|max:255',
            'slug' => 'required|string|max:255|regex:/^[a-z0-9-]+$/|unique:service_areas,slug',
            'description' => 'required|string',
            'features' => 'required|string',
        ];
    }

    public function index(Request $request)
    {
        $locationResults = GoogleService::search($request->input('search', ''), true) ?? [];
        $serviceAreas = ServiceArea::all();
        return inertia('session/service-areas', compact('serviceAreas', 'locationResults'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        ServiceArea::create($request->all());
        return back();
    }
    public function update(Request $request, ServiceArea $serviceArea)
    {
        $request->validate([
            ...$this->validations,
            'slug' => 'required|string|max:255|regex:/^[a-z0-9-]+$/|unique:service_areas,slug,' . $serviceArea->id
        ]);
        $serviceArea->update($request->all());
        return back();
    }
    public function destroy(ServiceArea $serviceArea)
    {
        $serviceArea->delete();
        return back();
    }
}
