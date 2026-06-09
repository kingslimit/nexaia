<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <title>{{ config('app.name') }}</title>
</head>

<body style="margin:0; padding:0; background:#f4f6f8; font-family: Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
            <td align="center" style="padding:30px 15px;">
                <table width="600" cellpadding="0" cellspacing="0"
                    style="background:#ffffff; border-radius:8px; overflow:hidden;">

                    <!-- Header -->
                    <tr>
                        <td style="background:#2563eb; padding:20px; color:#ffffff; text-align:center;">
                            <h2 style="margin:0;">{{ config('app.name') }}</h2>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td style="padding:30px; color:#333;">
                            <h3 style="margin-top:0;">{{ $title }}</h3>

                            <p style="line-height:1.6;">
                                {!! nl2br(e($body)) !!}
                            </p>

                            @if($buttonText && $buttonUrl)
                                <div style="text-align:center; margin-top:30px;">
                                    <a href="{{ $buttonUrl }}"
                                        style="background:#2563eb; color:white; text-decoration:none; padding:12px 26px; border-radius:6px; display:inline-block;">
                                        {{ $buttonText }}
                                    </a>
                                </div>
                            @endif
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td style="background:#f1f1f1; padding:12px; text-align:center; font-size:12px; color:#777;">
                            © {{ date('Y') }} {{ config('app.name') }}. All rights reserved.
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>

</html>