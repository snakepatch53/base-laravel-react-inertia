<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Social;
use Illuminate\Http\Request;

class SocialController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'name' => 'required|string|max:255',
            'link' => 'required|url|max:255',
            'icon' => 'required|string|max:255',
        ];
    }
    public function index(Request $request)
    {
        $request->validate(['orderedIds' => 'nullable|array', 'orderedIds.*' => 'integer|exists:socials,id',]);
        if ($request->has('orderedIds')) {
            $this->reorder($request->input('orderedIds', []));
            return back();
        }
        $socials = Social::all();
        return inertia('session/socials', compact('socials'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        Social::create($request->all());
        return back();
    }

    public function update(Request $request, Social $social)
    {
        $request->validate($this->validations);
        $social->update($request->all());
        return back();
    }

    public function destroy(Social $social)
    {
        $social->delete();
        return back();
    }

    private function reorder($orderedIds)
    {
        foreach ($orderedIds as $index => $id) Social::where('id', $id)->update(['order' => $index]);
    }
}
