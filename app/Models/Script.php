<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Script extends Model
{
    protected $fillable = ['name', 'content', 'location', 'is_active', 'branch_id'];
}
