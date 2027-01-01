<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Branch extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'slug', 'name', 'address', 'phone1', 'phone2',
        'working_hours', 'lat', 'lng', 'image',
    ];

    public function images(): HasMany
    {
        return $this->hasMany(BranchImage::class)->orderBy('sort_order');
    }

    public function dishes(): HasMany
    {
        return $this->hasMany(BranchDish::class);
    }

    public function reviews(): HasMany
    {
        return $this->hasMany(Review::class);
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'name' => $this->name,
            'address' => $this->address,
            'phone1' => $this->phone1,
            'phone2' => $this->phone2,
            'workingHours' => $this->working_hours,
            'lat' => $this->lat ? (float) $this->lat : null,
            'lng' => $this->lng ? (float) $this->lng : null,
            'image' => $this->image,
            'images' => $this->relationLoaded('images')
                ? $this->images->pluck('image_url')->values()->all()
                : [],
        ];
    }
}
