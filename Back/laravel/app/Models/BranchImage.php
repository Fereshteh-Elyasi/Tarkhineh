<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BranchImage extends Model
{
    public $timestamps = false;

    protected $fillable = ['branch_id', 'image_url', 'sort_order'];

    public function branch(): BelongsTo
    {
        return $this->belongsTo(Branch::class);
    }
}
