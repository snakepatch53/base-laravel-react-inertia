<!DOCTYPE html>
<html>

<head>
    <title>New website lead</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body
    style="margin: 0; padding: 0; background-color: #f4ede4; font-family: Arial, Helvetica, sans-serif; color: #202020;">
    <table border="0" cellpadding="0" cellspacing="0" width="100%"
        style="background-color: #f4ede4; padding: 24px 12px;">
        <tr>
            <td align="center">
                <table border="0" cellpadding="0" cellspacing="0" width="100%"
                    style="max-width: 640px; background-color: #ffffff; border-radius: 18px; overflow: hidden; border: 1px solid #d4a97a;">
                    <tr>
                        <td style="height: 4px; background-color: #c98a4a;"></td>
                    </tr>

                    <tr>
                        <td style="background-color: #202020; padding: 28px 24px 22px;">
                            <p
                                style="margin: 0; color: #e0a860; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">
                                Website Lead Alert</p>
                            <h1 style="margin: 10px 0 0; color: #ffffff; font-size: 30px; line-height: 1.2;">New Quote
                                Request</h1>
                            <p style="margin: 10px 0 0; color: #c8b090; font-size: 14px; line-height: 1.7;">
                                A new prospect contacted {{ $info['name'] }} through the website contact form.
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding: 24px;">
                            <table border="0" cellpadding="0" cellspacing="0" width="100%"
                                style="margin-bottom: 20px; background-color: #f9ede0; border: 1px solid #d4a97a; border-radius: 12px;">
                                <tr>
                                    <td style="padding: 14px 16px; font-size: 13px; line-height: 1.7; color: #4f6665;">
                                        Review the details below and follow up promptly to keep this lead warm.
                                    </td>
                                </tr>
                            </table>

                            <table border="0" cellpadding="0" cellspacing="0" width="100%"
                                style="margin-bottom: 22px; border: 1px solid #d4a97a; border-radius: 12px; overflow: hidden;">
                                <tr>
                                    <td colspan="2"
                                        style="padding: 12px 14px; background-color: #f9ede0; border-bottom: 1px solid #d4a97a; color: #4f6665; font-size: 13px; font-weight: bold; letter-spacing: 0.3px; text-transform: uppercase;">
                                        Contact Details
                                    </td>
                                </tr>
                                @foreach ([['Name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['Address', 'address'], ['Service', 'service']] as $d)
                                    <tr>
                                        <td width="135"
                                            style="padding: 12px 14px; background-color: #fdf8f2; color: #202020; font-size: 13px; font-weight: bold; border-bottom: 1px solid #e8cba4;">
                                            {{ $d[0] }}
                                        </td>
                                        <td
                                            style="padding: 12px 14px; font-size: 14px; color: #202020; border-bottom: 1px solid #e8cba4;">
                                            {{ $data[$d[1]] ?? '-' }}
                                        </td>
                                    </tr>
                                @endforeach
                            </table>

                            <table border="0" cellpadding="0" cellspacing="0" width="100%"
                                style="border: 1px solid #d4a97a; border-radius: 12px; overflow: hidden; margin-bottom: 22px;">
                                <tr>
                                    <td
                                        style="padding: 12px 14px; background-color: #f9ede0; color: #202020; font-size: 13px; font-weight: bold; text-transform: uppercase; border-bottom: 1px solid #d4a97a;">
                                        Message
                                    </td>
                                </tr>
                                <tr>
                                    <td
                                        style="padding: 16px 14px 18px; border-left: 4px solid #c98a4a; background-color: #fdf8f2;">
                                        <p
                                            style="margin: 0; font-size: 15px; line-height: 1.75; color: #202020; white-space: pre-line;">
                                            {{ $data['message'] }}
                                        </p>
                                    </td>
                                </tr>
                            </table>

                            <table border="0" cellpadding="0" cellspacing="0" width="100%"
                                style="background-color: #202020; border-radius: 12px;">
                                <tr>
                                    <td style="padding: 14px 16px; color: #c8956a; font-size: 12px; line-height: 1.7;">
                                        This message was sent automatically from the website contact form. Please reply
                                        to the lead using the contact details above.
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <tr>
                        <td style="background-color: #2a1e14; padding: 22px 24px; color: #e8ddd0;">
                            <h2 style="margin: 0 0 12px; color: #ffffff; font-size: 18px;">{{ $info['name'] }}</h2>
                            @foreach (['address', 'phone', 'email'] as $f)
                                <p style="margin: 0 0 6px; font-size: 13px; line-height: 1.5; color: #c8b8a8;">
                                    {{ $info[$f] }}</p>
                            @endforeach

                            <table border="0" cellpadding="0" cellspacing="0" width="100%"
                                style="margin-top: 14px;">
                                <tr>
                                    <td
                                        style="border-top: 1px solid #c98a4a; padding-top: 12px; color: #a08060; font-size: 12px;">
                                        © {{ date('Y') }} {{ $info['name'] }}. All rights reserved.
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>

</html>
