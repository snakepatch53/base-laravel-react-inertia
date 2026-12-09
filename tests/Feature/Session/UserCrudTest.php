<?php

namespace Tests\Feature\Session;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_users_can_be_created_updated_and_deleted(): void
    {
        $admin = User::factory()->create();

        $this->actingAs($admin)->post(route('auth.users.store'), [
            'name' => 'Editor',
            'email' => 'editor@example.com',
            'type' => 'admin',
            'password' => 'password',
            'password_confirmation' => 'password',
        ])->assertRedirect();

        $user = User::where('email', 'editor@example.com')->firstOrFail();

        $this->actingAs($admin)->patch(route('auth.users.update', $user), [
            'name' => 'Editor actualizado',
            'email' => 'editor2@example.com',
            'type' => 'super',
            'password' => '',
            'password_confirmation' => '',
        ])->assertRedirect();

        $this->assertDatabaseHas('users', ['email' => 'editor2@example.com', 'type' => 'super']);

        $this->actingAs($admin)->delete(route('auth.users.destroy', $user))->assertRedirect();

        $this->assertDatabaseMissing('users', ['id' => $user->id]);
    }

    public function test_a_user_cannot_delete_their_own_account_from_the_panel(): void
    {
        $admin = User::factory()->create();

        $this->actingAs($admin)
            ->delete(route('auth.users.destroy', $admin))
            ->assertSessionHasErrors('error');

        $this->assertDatabaseHas('users', ['id' => $admin->id]);
    }
}
