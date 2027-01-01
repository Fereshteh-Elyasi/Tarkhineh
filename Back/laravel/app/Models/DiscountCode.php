<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DiscountCode extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'code', 'percent', 'amount', 'max_discount', 'expires_at', 'is_active',
    ];

    protected function casts(): array
    {
        return [
            'expires_at' => 'date',
            'is_active' => 'boolean',
        ];
    }

    public function calculateAmount(int $subtotal): int
    {
        if ($this->percent) {
            $value = (int) floor($subtotal * $this->percent / 100);
            if ($this->max_discount) {
                $value = min($value, (int) $this->max_discount);
            }
            return $value;
        }
        return min((int) ($this->amount ?? 0), $subtotal);
    }
}
