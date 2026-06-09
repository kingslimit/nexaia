<?php

namespace App\Helpers;

use App\Mail\AppMail;
use Illuminate\Support\Facades\Mail;

class SendEmail
{
    public static function send_email(string $to, string $subjectText, string $title, string $bodyText, ?string $buttonText = null, ?string $buttonUrl = null)
    {
        Mail::to($to)->send(new AppMail(
            subjectText: $subjectText,
            title: $title,
            body: $bodyText,
            buttonText: $buttonText,
            buttonUrl: $buttonUrl,
        ));
    }

}
