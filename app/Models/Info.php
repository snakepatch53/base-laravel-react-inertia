<?php

namespace App\Models;

use App\Enums\InfoTypeEnum;
use Illuminate\Database\Eloquent\Model;

class Info extends Model
{
    protected $fillable = ['value'];

    protected $appends = ['formatted'];

    public function getFormattedAttribute()
    {
        if ($this->type === InfoTypeEnum::IMAGE->value) {
            if (!$this->value) return  asset(config('paths.statics') . '/' . $this->field . '.webp');
            else return asset('storage/' . config('paths.info_image') . '/' . $this->value);
        }
        return $this->value;
    }
}
