<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;

use App\Mail\WebContactFormMail;
use App\Models\Email;
use App\Services\Common\DynamicMailService;
use App\Services\Common\InfoFormatService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail as MailFacade;

class GhlWebhookController extends Controller
{
    public function formSubmission(Request $request)
    {
        $secret = config('ghl.webhook_secret');
        if ($secret && $request->header('X-GHL-Webhook-Secret') !== $secret) {
            abort(403, 'Invalid webhook secret');
        }

        $payload = $request->all();
        $data = $this->normalizePayload($payload);

        if (empty($data['email']) && empty($data['phone']) && empty($data['name'])) {
            Log::warning('GHL webhook received with insufficient contact data', ['payload' => $payload]);
            return response()->json(['status' => 'ignored'], 422);
        }

        [, $info] = InfoFormatService::format(null, true);
        DynamicMailService::apply($info);

        $recipients = Email::all();
        foreach ($recipients as $recipient) {
            MailFacade::to($recipient->email)->send(new WebContactFormMail($data, $info));
        }

        return response()->json(['status' => 'ok']);
    }

    private function normalizePayload(array $payload): array
    {
        $contact = $payload['contact'] ?? $payload['data']['contact'] ?? $payload['data'] ?? $payload;

        $customFields = $contact['customFields'] ?? $contact['custom_fields'] ?? [];
        $custom = collect($customFields)->mapWithKeys(function ($field) {
            $key = $field['key'] ?? $field['name'] ?? $field['id'] ?? null;
            $value = $field['value'] ?? $field['field_value'] ?? null;
            return $key ? [$key => $value] : [];
        })->all();

        return [
            'name' => $contact['name'] ?? $contact['full_name'] ?? trim(($contact['firstName'] ?? $contact['first_name'] ?? '') . ' ' . ($contact['lastName'] ?? $contact['last_name'] ?? '')),
            'email' => $contact['email'] ?? $custom['email'] ?? '',
            'phone' => $contact['phone'] ?? $contact['phoneNumber'] ?? $custom['phone'] ?? '',
            'address' => $contact['address'] ?? $contact['address1'] ?? $custom['address'] ?? '',
            'service' => $contact['service'] ?? $custom['service'] ?? ($payload['form_name'] ?? 'GHL Form'),
            'servicearea' => $contact['servicearea'] ?? $custom['servicearea'] ?? $custom['service_area'] ?? '',
            'message' => $contact['message'] ?? $contact['notes'] ?? $custom['message'] ?? json_encode($payload, JSON_PRETTY_PRINT),
        ];
    }
}
