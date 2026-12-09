<?php

$ghlEnabledByDefault = env('APP_ENV', 'production') === 'production';

return [
    'form_enabled' => filter_var(env('GHL_FORM_ENABLED', $ghlEnabledByDefault), FILTER_VALIDATE_BOOLEAN),
    'chat_enabled' => filter_var(env('GHL_CHAT_ENABLED', $ghlEnabledByDefault), FILTER_VALIDATE_BOOLEAN),
    'reviews_enabled' => filter_var(env('GHL_REVIEWS_ENABLED', $ghlEnabledByDefault), FILTER_VALIDATE_BOOLEAN),

    'form_embed_url' => env('GHL_FORM_EMBED_URL', 'https://link.systemic-digital.net/widget/form/wHMexuKerjD5VlehxNs8'),
    'form_embed_script' => env('GHL_FORM_EMBED_SCRIPT', 'https://link.systemic-digital.net/js/form_embed.js'),
    'form_id' => env('GHL_FORM_ID', 'wHMexuKerjD5VlehxNs8'),
    'form_height' => (int) env('GHL_FORM_HEIGHT', 683),

    'chat_widget_id' => env('GHL_CHAT_WIDGET_ID', '6a2ae8c536eae7a61ca827cc'),

    'reviews_widget_url' => env('GHL_REVIEWS_WIDGET_URL', 'https://reputationhub.site/reputation/widgets/review_widget/EgmE8pJoTHGyHFWUCQwE'),
    'reviews_script_url' => env('GHL_REVIEWS_SCRIPT_URL', 'https://reputationhub.site/reputation/assets/review-widget.js'),

    'webhook_secret' => env('GHL_WEBHOOK_SECRET'),
];
