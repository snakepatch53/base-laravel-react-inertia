<?php

namespace App\Http\Controllers\Session;

use App\Http\Controllers\Controller;

use App\Models\Schedule;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    private $validations = [];
    public function __construct()
    {
        $this->validations = [
            'days' => 'required|string|max:255',
            'hours' => 'required|string|max:255',
        ];
    }
    public function index()
    {
        $schedules = Schedule::all();
        return inertia('session/schedules', compact('schedules'));
    }
    public function store(Request $request)
    {
        $request->validate($this->validations);
        Schedule::create($request->all());
        return back();
    }

    public function update(Request $request, Schedule $schedule)
    {
        $request->validate($this->validations);
        $schedule->update($request->all());
        return back();
    }

    public function destroy(Schedule $schedule)
    {
        $schedule->delete();
        return back();
    }
}
