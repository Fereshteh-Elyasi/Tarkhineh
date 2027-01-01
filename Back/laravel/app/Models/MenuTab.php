<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class MenuTab extends Model
{
    public $timestamps = false;
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = ['id', 'label', 'sort_order'];

    public function items(): HasMany { return $this->hasMany(MenuItem::class, 'tab_id'); }

    public function toApiArray(): array
    {
        return ['id' => $this->id, 'label' => $this->label];
    }
}
