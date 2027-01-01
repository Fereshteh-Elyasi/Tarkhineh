<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    public $timestamps = false;

    protected $fillable = [
        'user_id', 'branch_id', 'address_id', 'delivery_type', 'note',
        'status', 'subtotal', 'discount_total', 'shipping_cost',
        'discount_code', 'discount_code_amount', 'total',
        'payment_method', 'payment_gateway', 'payment_status',
        'tracking_code', 'delivery_estimate',
    ];

    private const STATUS_LABEL = [
        'active' => 'جاری', 'delivered' => 'تحویل شده', 'cancelled' => 'لغو شده',
    ];
    private const DELIVERY_LABEL = [
        'courier' => 'ارسال توسط پیک', 'pickup' => 'تحویل حضوری',
    ];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function branch(): BelongsTo { return $this->belongsTo(Branch::class); }
    public function address(): BelongsTo { return $this->belongsTo(Address::class); }
    public function items(): HasMany { return $this->hasMany(OrderItem::class); }

    public function toApiArray(): array
    {
        $createdAt = $this->created_at ? strtotime((string) $this->created_at) : time();
        return [
            'id' => (string) $this->id,
            'branch' => $this->branch ? ['name' => $this->branch->name, 'address' => $this->branch->address] : null,
            'date' => date('Y-m-d', $createdAt),
            'time' => date('H:i', $createdAt),
            'deliveryEstimate' => $this->delivery_estimate,
            'deliveryType' => self::DELIVERY_LABEL[$this->delivery_type] ?? $this->delivery_type,
            'status' => self::STATUS_LABEL[$this->status] ?? $this->status,
            'subtotal' => (int) $this->subtotal,
            'discount' => (int) $this->discount_total,
            'shippingCost' => (int) $this->shipping_cost,
            'discountCode' => $this->discount_code,
            'discountCodeAmount' => (int) $this->discount_code_amount,
            'total' => (int) $this->total,
            'paymentMethod' => $this->payment_method,
            'paymentStatus' => $this->payment_status,
            'trackingCode' => $this->tracking_code,
            'items' => $this->items->map(fn ($i) => [
                'name' => $i->name, 'price' => (int) $i->price, 'qty' => (int) $i->qty,
            ])->values()->all(),
        ];
    }
}
