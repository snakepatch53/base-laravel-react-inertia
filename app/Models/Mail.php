<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mail extends Model
{
    protected $fillable = [
        'name',
        'first_name',
        'last_name',
        'email',
        'phone',
        'address',
        'zip_code',
        'service',
        'servicearea',
        'message',
        'marketing_consent',
        'non_marketing_consent',
    ];
}
