<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MenuItem extends Model
{
    public $timestamps = false;
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'id', 'tab_id', 'title', 'description', 'price', 'old_price',
        'discount_percent', 'rating', 'rating_count', 'image',
        'category', 'category_label', 'is_bestseller',
    ];

    protected function casts(): array
    {
        return ['is_bestseller' => 'boolean'];
    }

    public function tab(): BelongsTo
    {
        return $this->belongsTo(MenuTab::class, 'tab_id');
    }

    public function images(): HasMany
    {
        return $this->hasMany(MenuItemImage::class, 'menu_item_id')->orderBy('sort_order');
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'tabId' => $this->tab_id,
            'title' => $this->title,
            'name' => $this->title,
            'description' => $this->description,
            'price' => (int) $this->price,
            'oldPrice' => $this->old_price ? (int) $this->old_price : null,
            'discountPercent' => $this->discount_percent ? (int) $this->discount_percent : 0,
            'rating' => (float) $this->rating,
            'ratingCount' => (int) $this->rating_count,
            'image' => $this->image,
            'category' => $this->category,
            'categoryLabel' => $this->category_label,
            'isBestseller' => (bool) $this->is_bestseller,
        ];
    }
}
