<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AppMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $title;
    public string $body;
    public ?string $buttonText;
    public ?string $buttonUrl;

    protected string $subjectText;

    /**
     * Create a new message instance.
     */
    public function __construct(
        string $subjectText,
        string $title,
        string $body,
        ?string $buttonText = null,
        ?string $buttonUrl = null
    ) {
        $this->subjectText = $subjectText;
        $this->title = $title;
        $this->body = $body;
        $this->buttonText = $buttonText;
        $this->buttonUrl = $buttonUrl;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->subjectText,
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.app',
        );
    }

    /**
     * Get the attachments for the message.
     */
    public function attachments(): array
    {
        return [];
    }
}
