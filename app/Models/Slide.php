<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Slide extends Model
{
    protected $fillable = [
        'badge',
        'title',
        'subtitle',
        'description',
        'cta',
        'cta_link',
        'image_id'
    ];

    // Relationships
    public function image()
    {
        return $this->belongsTo(Image::class);
    }
}
