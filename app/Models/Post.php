<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Post extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'author',
        'content',
        'description',
        'tags',
        'image_id',
    ];

    protected $appends = ['date_str', 'tags_list'];

    public function getDateStrAttribute()
    {
        $locale =  app()->getLocale();
        return $this->created_at->locale($locale)->translatedFormat('F j, Y');
    }

    public function getTagsListAttribute()
    {
        return array_filter(array_map('trim', explode("\n", $this->tags)));
    }

    // Relationships
    public function image()
    {
        return $this->belongsTo(Image::class);
    }
}
