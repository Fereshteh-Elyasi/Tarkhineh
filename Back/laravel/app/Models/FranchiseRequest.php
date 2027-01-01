<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FranchiseRequest extends Model
{
    protected $fillable = [
        'full_name', 'phone', 'national_id', 'province', 'city', 'address',
        'building_age', 'area', 'ownership_type', 'facilities', 'type', 'is_read',
    ];

    protected function casts(): array
    {
        return [
            'facilities' => 'array',
            'is_read' => 'boolean',
        ];
    }
}
