<?php

namespace Tests\Feature\Guest;

use App\Mail\LeadReceived;
use App\Models\Info;
use App\Models\Lead;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ContactTest extends TestCase
{
    use RefreshDatabase;

    public function test_contact_page_can_be_rendered(): void
    {
        $this->get('/contacto')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('guest/contact'));
    }

    public function test_contact_form_creates_a_lead_and_notifies_receivers(): void
    {
        Mail::fake();

        Info::create([
            'label' => 'Destinatarios',
            'field' => 'email_receivers',
            'type' => 'tag',
            'section' => 'integrations',
            'access' => 'unlockable',
            'value' => 'destino@example.com',
        ]);

        $this->post('/contacto', [
            'name' => 'Ana Torres',
            'email' => 'ana@example.com',
            'phone' => '0999999999',
            'subject' => 'Consulta general',
            'message' => 'Quiero información.',
        ])->assertRedirect()->assertSessionHas('success');

        $lead = Lead::firstOrFail();
        $this->assertSame('Ana Torres', $lead->content['name']);
        $this->assertSame('Consulta general', $lead->content['subject']);
        $this->assertSame('Quiero información.', $lead->content['message']);

        Mail::assertSent(LeadReceived::class, fn (LeadReceived $mail) => $mail->hasTo('destino@example.com'));
    }

    public function test_contact_form_still_saves_the_lead_without_receivers(): void
    {
        Mail::fake();

        $this->post('/contacto', [
            'name' => 'Ana Torres',
            'email' => 'ana@example.com',
            'message' => 'Quiero información.',
        ])->assertRedirect();

        $this->assertDatabaseCount('leads', 1);
        Mail::assertNothingSent();
    }

    public function test_contact_form_validates_required_fields(): void
    {
        $this->post('/contacto', [])
            ->assertSessionHasErrors(['name', 'email', 'message']);
    }
}
