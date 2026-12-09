<?php

namespace Tests\Feature\Session;

use App\Models\Info;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class InfoTest extends TestCase
{
    use RefreshDatabase;

    public function test_info_values_can_be_updated(): void
    {
        $user = User::factory()->create();
        $name = Info::create([
            'label' => 'Nombre',
            'field' => 'name',
            'type' => 'text',
            'section' => 'info',
            'access' => 'unlocked',
            'value' => 'Anterior',
        ]);
        $founded = Info::create([
            'label' => 'Año',
            'field' => 'founded',
            'type' => 'number',
            'section' => 'info',
            'access' => 'unlocked',
            'value' => '1997',
        ]);
        $receivers = Info::create([
            'label' => 'Destinatarios',
            'field' => 'email_receivers',
            'type' => 'tag',
            'section' => 'integrations',
            'access' => 'unlockable',
            'value' => 'uno@example.com',
        ]);

        $this->actingAs($user)->put(route('auth.infos.update'), [
            'infos' => [
                ['id' => $name->id, 'value' => 'Nuevo nombre'],
                ['id' => $founded->id, 'value' => '2001'],
                ['id' => $receivers->id, 'value' => "uno@example.com, dos@example.com\ntres@example.com"],
            ],
        ])->assertRedirect();

        $this->assertDatabaseHas('infos', ['id' => $name->id, 'value' => 'Nuevo nombre']);
        $this->assertDatabaseHas('infos', ['id' => $founded->id, 'value' => '2001']);
        $this->assertSame(
            ['uno@example.com', 'dos@example.com', 'tres@example.com'],
            $receivers->fresh()->formatted,
        );
        $this->assertSame(['uno@example.com', 'dos@example.com', 'tres@example.com'], Info::leadReceivers());
    }

    public function test_info_rejects_invalid_receiver_emails(): void
    {
        $user = User::factory()->create();
        $receivers = Info::create([
            'label' => 'Destinatarios',
            'field' => 'email_receivers',
            'type' => 'tag',
            'section' => 'integrations',
            'access' => 'unlockable',
            'value' => '',
        ]);

        $this->actingAs($user)->put(route('auth.infos.update'), [
            'infos' => [
                ['id' => $receivers->id, 'value' => 'no-es-un-correo'],
            ],
        ])->assertSessionHasErrors();

        $this->assertDatabaseHas('infos', ['id' => $receivers->id, 'value' => '']);
    }
}
