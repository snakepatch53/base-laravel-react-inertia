<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'icon',
        'tagline',
        'projects',
        'description',
        'features',
        'process',
        'page',
        'faqs',
        'sub_services',
        'cta',
        'image_ids',
        'image_id',
        'parent_service_id',
    ];

    protected $casts = [
        'image_ids' => 'array',
        'faqs' => 'array',
        'sub_services' => 'array',
        'cta' => 'array',
    ];

    protected $appends = [
        'features_list',
        'process_list',
        'images',
    ];

    public function getFeaturesListAttribute()
    {
        return array_filter(array_map('trim', explode("\n", $this->features)));
    }

    public function getProcessListAttribute()
    {
        return array_filter(array_map('trim', explode("\n", $this->process)));
    }

    public function getImagesAttribute()
    {
        if (!$this->image_ids) return [];
        return Image::whereIn('id', $this->image_ids)->get();
    }

    // Relationships
    public function image()
    {
        return $this->belongsTo(Image::class);
    }
    public function parent_service()
    {
        return $this->belongsTo(Service::class, 'parent_service_id');
    }
}
