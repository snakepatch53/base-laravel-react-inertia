<?php

namespace App\Http\Controllers\Common;

use App\Http\Controllers\Controller;

use App\Mail\WebContactFormMail;
use App\Models\Email;
use App\Models\Mail;
use App\Services\Common\DynamicMailService;
use App\Services\Common\GoogleService;
use App\Services\Common\InfoFormatService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail as MailFacade;

class MailController extends Controller
{
    public function index()
    {
        $mails = Mail::latest()->paginate(10)->withQueryString();

        return inertia('session/mails', compact('mails'));
    }
    public function store(Request $request)
    {
        $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'name' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:255',
            'zip_code' => 'nullable|string|max:20',
            'service' => 'nullable|string|max:255',
            'servicearea' => 'nullable|string|max:255',
            'message' => 'nullable|string|max:1000',
            'marketing_consent' => 'nullable|boolean',
            'non_marketing_consent' => 'nullable|boolean',
            'captcha_token' => ['nullable', 'string', function (string $attribute, $value, $fail) {
                if (empty($value)) return;
                if (!GoogleService::verifyCaptcha($value, request()->ip())) {
                    $fail(__('La verificación de seguridad ha fallado o el token ha expirado.'));
                }
            }],
        ]);

        $data = $request->all();
        $data['name'] = trim(($data['name'] ?? '') ?: trim(($data['first_name'] ?? '') . ' ' . ($data['last_name'] ?? '')));
        $data['email'] = $data['email'] ?? '';
        $data['phone'] = $data['phone'] ?? '';
        $data['address'] = $data['address'] ?? '';
        $data['service'] = $data['service'] ?? '';
        $data['servicearea'] = $data['servicearea'] ?? '';
        $data['message'] = $data['message'] ?? '';
        Mail::create($data);
        $recipients = Email::all();
        [, $info] = InfoFormatService::format(null, true);
        DynamicMailService::apply($info);
        foreach ($recipients as $recipient) MailFacade::to($recipient->email)->send(new WebContactFormMail($request->all(), $info));
        return back();
    }

    public function destroy(Mail $mail)
    {
        $mail->delete();

        return back()->with('success', 'Mensaje eliminado.');
    }
}
