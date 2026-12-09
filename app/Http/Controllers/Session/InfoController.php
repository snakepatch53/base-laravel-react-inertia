<?php

namespace App\Http\Controllers\Session;

use App\Enums\InfoAccessEnum;
use App\Enums\InfoTypeEnum;
use App\Http\Controllers\Controller;
use App\Models\Info;
use App\Services\Session\FileUploadService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;
use Inertia\Response;

class InfoController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('session/infos', [
            'infos' => Info::orderBy('id')->get(),
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'infos' => ['required', 'array'],
            'infos.*.id' => ['required', 'integer', 'exists:infos,id'],
        ]);

        foreach ($request->input('infos', []) as $infoData) {
            $info = Info::find($infoData['id']);

            if (! $info || $info->access === InfoAccessEnum::LOCKED->value) {
                continue;
            }

            if ($info->type === InfoTypeEnum::IMAGE->value) {
                if (($infoData['value'] ?? null) instanceof \Illuminate\Http\UploadedFile) {
                    $uploadRequest = Request::create('/', 'POST', $infoData, [], ['value' => $infoData['value']]);
                    $uploaded = FileUploadService::upload($uploadRequest, 'value', config('paths.info_image'), $info->value);
                    $info->update(['value' => $uploaded['value']]);
                }

                continue;
            }

            if ($info->type === InfoTypeEnum::TAG->value) {
                $values = collect(preg_split('/[\n,]+/', $infoData['value'] ?? ''))
                    ->map(fn (string $value) => trim($value))
                    ->filter()
                    ->values();

                if ($info->field === 'email_receivers') {
                    $validator = Validator::make(
                        ['values' => $values->all()],
                        ['values.*' => ['email']],
                    );

                    if ($validator->fails()) {
                        return back()->withErrors(["infos.{$info->id}.value" => $validator->errors()->first()]);
                    }
                }

                $info->update(['value' => $values->implode("\n")]);

                continue;
            }

            $rules = $info->type === InfoTypeEnum::NUMBER->value
                ? ['nullable', 'numeric']
                : ['nullable', 'string', 'max:5000'];

            $validator = Validator::make(
                ['value' => $infoData['value'] ?? null],
                ['value' => $rules],
            );

            if ($validator->fails()) {
                return back()->withErrors(["infos.{$info->id}.value" => $validator->errors()->first('value')]);
            }

            $info->update(['value' => $infoData['value'] ?? null]);
        }

        return back()->with('success', 'Información actualizada.');
    }
}
