<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Http\Requests\Guest\ContactRequest;
use App\Mail\LeadReceived;
use App\Models\Info;
use App\Models\Lead;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('guest/contact');
    }

    public function store(ContactRequest $request): RedirectResponse
    {
        $data = $request->validated();

        $lead = Lead::create([
            'name' => "Contacto web · {$data['name']}",
            'content' => $data,
        ]);

        $this->notify($lead);

        return back()->with('success', 'Mensaje enviado. Te respondemos a la brevedad.');
    }

    private function notify(Lead $lead): void
    {
        $receivers = Info::leadReceivers();

        if (empty($receivers)) {
            return;
        }

        try {
            Mail::to($receivers)->send(new LeadReceived($lead));
        } catch (\Throwable $exception) {
            Log::warning('No se pudo enviar la notificación del lead.', [
                'lead_id' => $lead->id,
                'error' => $exception->getMessage(),
            ]);
        }
    }
}
