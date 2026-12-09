<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class WebContactFormMail extends Mailable
{
    use Queueable, SerializesModels;

    public $data;
    public $info;

    public function __construct($data, $info)
    {
        $this->data = $data;
        $this->info = $info;
    }

    public function envelope(): Envelope
    {
        $subject = 'Web Contact Form Mail';
        if (isset($this->data['service'])) $subject = 'You have a new lead from - ' . $this->data['service'];
        return new Envelope(subject: $subject);
    }

    public function content(): Content
    {
        $data = $this->data;
        $info = $this->info;

        return new Content(
            view: 'mails.WebContactFormMail',
            with: compact('data', 'info'),
        );
    }

    public function attachments(): array
    {
        return [];
    }
}
