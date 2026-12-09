<?php

namespace Tests\Feature\Session;

use App\Models\Lead;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LeadTest extends TestCase
{
    use RefreshDatabase;

    public function test_leads_store_json_content_and_can_be_deleted(): void
    {
        $user = User::factory()->create();
        $lead = Lead::create([
            'name' => 'Formulario de contacto',
            'content' => [
                'name' => 'Ana',
                'email' => 'ana@example.com',
                'phone' => '0999999999',
                'message' => 'Hola',
            ],
        ]);

        $this->assertSame('Ana', $lead->content['name']);

        $this->actingAs($user)
            ->delete(route('auth.leads.destroy', $lead))
            ->assertRedirect();

        $this->assertDatabaseMissing('leads', ['id' => $lead->id]);
    }
}
