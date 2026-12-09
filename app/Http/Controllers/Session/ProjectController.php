<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Image;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'image_before_id' => 'required|exists:images,id',
            'image_after_id' => 'required|exists:images,id',
        ];
    }

    public function index()
    {
        $images = Image::all();
        $projects = Project::with(['image_before', 'image_after'])->get();
        return inertia('session/projects', compact('images', 'projects'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        Project::create($request->all());
        return back();
    }
    public function update(Request $request, Project $project)
    {
        $request->validate($this->validations);
        $project->update($request->all());
        return back();
    }
    public function destroy(Project $project)
    {
        $project->delete();
        return back();
    }
}
