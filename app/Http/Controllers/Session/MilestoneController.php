<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Milestone;
use Illuminate\Http\Request;
use App\Services\Session\FileUploadService;

class MilestoneController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'icon' => 'required|string|max:100',
            'title' => 'required|string|max:255',
            'date' => 'required|integer|min:1900|max:' . date('Y'),
            'description' => 'required|string|max:1000',
        ];
    }
    public function index()
    {
        $milestones = Milestone::all();
        return inertia('session/milestones', compact('milestones'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        Milestone::create($request->all());
        return back();
    }

    public function update(Request $request, Milestone $milestone)
    {
        $request->validate($this->validations);
        $milestone->update($request->all());
        return back();
    }

    public function destroy(Milestone $milestone)
    {

        $milestone->delete();
        return back();
    }
}
