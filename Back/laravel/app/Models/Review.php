<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Review extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'branch_id', 'name', 'review_date', 'text', 'rating', 'avatar',
    ];

    public function branch(): BelongsTo
    {
        return $this->belongsTo(Branch::class);
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'date' => $this->review_date,
            'text' => $this->text,
            'rating' => (int) $this->rating,
            'avatar' => $this->avatar,
        ];
    }
}
