<?php

namespace Tests\Feature\Session;

use App\Models\Image;
use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PostCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_posts_can_be_created_updated_and_deleted(): void
    {
        $user = User::factory()->create();
        $image = Image::create(['name' => 'test.jpg', 'alt' => 'Test']);

        $this->actingAs($user)->post(route('auth.posts.store'), [
            'title' => 'Entrada de prueba',
            'slug' => 'entrada-de-prueba',
            'author' => 'Equipo',
            'description' => 'Un resumen.',
            'tags' => "laravel\nreact",
            'content' => '## Contenido',
            'image_id' => $image->id,
        ])->assertRedirect();

        $post = Post::where('slug', 'entrada-de-prueba')->firstOrFail();
        $this->assertSame('Un resumen.', $post->description);

        $this->actingAs($user)->patch(route('auth.posts.update', $post), [
            'title' => 'Entrada actualizada',
            'slug' => 'entrada-actualizada',
            'author' => 'Equipo',
            'description' => 'Otro resumen.',
            'tags' => 'laravel',
            'content' => '## Nuevo contenido',
            'image_id' => $image->id,
        ])->assertRedirect();

        $this->assertDatabaseHas('posts', ['slug' => 'entrada-actualizada']);

        $this->actingAs($user)->delete(route('auth.posts.destroy', $post))->assertRedirect();

        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }

    public function test_post_validation_rejects_missing_fields(): void
    {
        $this->actingAs(User::factory()->create())
            ->post(route('auth.posts.store'), [])
            ->assertSessionHasErrors(['title', 'slug', 'author', 'image_id']);
    }
}
