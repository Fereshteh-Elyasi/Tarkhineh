<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    protected $fillable = [
        'phone',
        'full_name',
        'display_name',
        'email',
        'birth_date',
        'is_admin',
    ];

    protected $hidden = [
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
            'is_admin' => 'boolean',
        ];
    }

    public function addresses(): HasMany
    {
        return $this->hasMany(Address::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function wishlistItems(): HasMany
    {
        return $this->hasMany(Wishlist::class);
    }

    public function toApiArray(): array
    {
        return [
            'id' => $this->id,
            'phone' => $this->phone,
            'fullName' => $this->full_name,
            'displayName' => $this->display_name,
            'email' => $this->email,
            'birthDate' => $this->birth_date?->format('Y-m-d'),
            'isAdmin' => (bool) $this->is_admin,
        ];
    }
}
