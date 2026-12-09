<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Milestone extends Model
{
    protected $fillable = [
        'icon',
        'title',
        'date',
        'description'
    ];

    protected static function booted()
    {
        static::addGlobalScope('date_asc', fn($query) => $query->orderBy('date', 'asc'));
    }
}
