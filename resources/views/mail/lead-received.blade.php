<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <title>Nuevo lead</title>
</head>
<body style="margin: 0; padding: 24px; background: #f6f8f7; color: #101828; font-family: Inter, Arial, sans-serif;">
    <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border: 1px solid rgba(16, 24, 40, 0.1); border-radius: 12px; padding: 28px;">
        <p style="margin: 0 0 6px; color: #5b6472; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;">Contacto web</p>
        <h1 style="margin: 0 0 20px; color: #202986; font-size: 24px; line-height: 1.2;">Nuevo lead</h1>

        <p style="margin: 0 0 18px; color: #5b6472; font-size: 14px;"><strong style="color: #101828;">Etiqueta:</strong> {{ $lead->name }}</p>

        @foreach ($lead->content as $key => $value)
            @continue(in_array($key, ['name', 'message']))
            <p style="margin: 0 0 12px; font-size: 14px;">
                <strong style="display: block; margin-bottom: 2px; color: #5b6472; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase;">{{ ucfirst(str_replace('_', ' ', $key)) }}</strong>
                {{ is_array($value) ? implode(', ', $value) : $value }}
            </p>
        @endforeach

        <div style="margin-top: 20px; padding-top: 18px; border-top: 1px solid rgba(16, 24, 40, 0.1);">
            <p style="margin: 0 0 6px; color: #5b6472; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;">Mensaje</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-line;">{{ $lead->content['message'] ?? 'Sin mensaje.' }}</p>
        </div>
    </div>
</body>
</html>
