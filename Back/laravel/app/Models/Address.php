<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Address extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'user_id', 'label', 'phone', 'full_address', 'is_self',
        'recipient_name', 'lat', 'lng', 'is_default',
    ];

    protected function casts(): array
    {
        return [
            'is_self' => 'boolean',
            'is_default' => 'boolean',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'label' => $this->label,
            'phone' => $this->phone,
            'fullAddress' => $this->full_address,
            'isSelf' => (bool) $this->is_self,
            'recipientName' => $this->recipient_name,
            'lat' => $this->lat ? (float) $this->lat : null,
            'lng' => $this->lng ? (float) $this->lng : null,
            'isDefault' => (bool) $this->is_default,
        ];
    }
}
