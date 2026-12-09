<?php

namespace App\Models;

use App\Enums\InfoTypeEnum;
use Illuminate\Database\Eloquent\Model;

class Info extends Model
{
    protected $fillable = [
        'type',
        'section',
        'access',
        'label',
        'field',
        'value',
    ];

    protected $appends = ['formatted'];

    public function getFormattedAttribute(): mixed
    {
        return match ($this->type) {
            InfoTypeEnum::IMAGE->value => $this->value
                ? asset('storage/' . config('paths.info_image') . '/' . $this->value)
                : asset(config('paths.statics') . '/' . $this->field . '.webp'),
            InfoTypeEnum::NUMBER->value => is_numeric($this->value) ? $this->value + 0 : null,
            InfoTypeEnum::TAG->value => collect(preg_split('/[\n,]+/', $this->value ?? ''))
                ->map(fn (string $value) => trim($value))
                ->filter()
                ->values()
                ->all(),
            default => $this->value,
        };
    }

    public static function leadReceivers(): array
    {
        return static::where('field', 'email_receivers')->first()?->formatted ?? [];
    }
}
