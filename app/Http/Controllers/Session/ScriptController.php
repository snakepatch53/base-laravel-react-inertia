<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Script;
use Illuminate\Http\Request;

class ScriptController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'name' => 'required|string|max:255',
            'content' => 'required|string',
            'location' => 'required|in:head,body',
            'is_active' => 'boolean'
        ];
    }

    public function index()
    {
        $scripts = Script::all();
        return inertia('session/scripts', compact('scripts'));
    }

    public function store(Request $request)
    {
        $request->validate($this->validations);
        Script::create($request->all());
        return back();
    }

    public function update(Request $request, Script $script)
    {
        $request->validate($this->validations);
        $script->update($request->all());
        return back();
    }

    public function destroy(Script $script)
    {
        $script->delete();
        return back();
    }
}
