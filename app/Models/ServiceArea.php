<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ServiceArea extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'description',
        'features',
    ];

    protected $appends = ['features_list', 'images', 'google'];

    public function getFeaturesListAttribute()
    {
        return array_filter(array_map('trim', explode("\n", $this->features)));
    }

    public function getImagesAttribute()
    {
        return [
            'thumbnail' => "https://picsum.photos/seed/{$this->slug}/600/400",
            'full' => "https://picsum.photos/seed/{$this->slug}/1200/800",
        ];
    }

    public function getGoogleAttribute()
    {
        $title = str_replace(' ', '+', $this->title);
        return [
            'maps_url' => "https://www.google.com/maps/search/{$title}",
            'iframe_src' => "https://www.google.com/maps?q={$title}&output=embed"
        ];
    }
}
