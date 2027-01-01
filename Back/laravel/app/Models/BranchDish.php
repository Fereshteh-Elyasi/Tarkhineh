<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BranchDish extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'branch_id', 'section', 'name', 'price', 'discount_percent',
        'rating', 'rating_count', 'image', 'sort_order',
    ];

    public function branch(): BelongsTo
    {
        return $this->belongsTo(Branch::class);
    }

    public function toApiArray(): array
    {
        return [
            'id' => 'b-' . $this->id,
            'name' => $this->name,
            'price' => (int) $this->price,
            'discountPercent' => (int) $this->discount_percent,
            'rating' => (float) $this->rating,
            'ratingCount' => (int) $this->rating_count,
            'image' => $this->image,
        ];
    }
}
