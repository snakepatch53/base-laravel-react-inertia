<?php

namespace App\Http\Requests\Session;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $post = $this->route('post');

        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => [
                'required',
                'string',
                'max:255',
                'regex:/^[a-z0-9-]+$/',
                Rule::unique('posts', 'slug')->ignore($post?->id),
            ],
            'author' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:500'],
            'tags' => ['nullable', 'string', 'max:2000'],
            'content' => ['nullable', 'string'],
            'image_id' => ['required', 'integer', 'exists:images,id'],
        ];
    }

    public function messages(): array
    {
        return [
            'slug.regex' => 'El slug solo puede tener minúsculas, números y guiones.',
            'image_id.required' => 'Elegí una imagen de portada.',
            'image_id.exists' => 'La imagen seleccionada no existe.',
        ];
    }
}
