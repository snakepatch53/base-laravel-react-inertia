<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{

    protected $fillable = [
        'name',
        'description',
        'image_before_id',
        'image_after_id',
    ];

    // Relationships
    public function image_before()
    {
        return $this->belongsTo(Image::class, 'image_before_id');
    }

    public function image_after()
    {
        return $this->belongsTo(Image::class, 'image_after_id');
    }
}
