<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Wishlist extends Model
{
    protected $table = 'wishlist';
    public $timestamps = false;
    protected $fillable = ['user_id', 'menu_item_id'];

    public function user(): BelongsTo { return $this->belongsTo(User::class); }
    public function menuItem(): BelongsTo { return $this->belongsTo(MenuItem::class, 'menu_item_id'); }
}
