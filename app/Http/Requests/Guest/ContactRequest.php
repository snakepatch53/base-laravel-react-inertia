<?php

namespace App\Http\Requests\Guest;

use Illuminate\Foundation\Http\FormRequest;

class ContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:30'],
            'subject' => ['nullable', 'string', 'max:120'],
            'message' => ['required', 'string', 'max:5000'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Escribí tu nombre.',
            'email.required' => 'Escribí tu correo.',
            'email.email' => 'El correo no es válido.',
            'message.required' => 'Escribí tu mensaje.',
            'message.max' => 'El mensaje no puede superar los 5000 caracteres.',
        ];
    }
}
