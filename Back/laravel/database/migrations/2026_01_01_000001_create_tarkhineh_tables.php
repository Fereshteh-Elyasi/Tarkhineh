<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('phone', 11)->unique();
            $table->string('full_name', 150)->nullable();
            $table->string('display_name', 150)->nullable();
            $table->string('email', 150)->nullable();
            $table->date('birth_date')->nullable();
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('otp_codes', function (Blueprint $table) {
            $table->id();
            $table->string('phone', 11);
            $table->char('code', 5);
            $table->timestamp('expires_at');
            $table->boolean('is_used')->default(false);
            $table->timestamp('created_at')->useCurrent();
            $table->index('phone');
        });

        Schema::create('personal_access_tokens', function (Blueprint $table) {
            $table->id();
            $table->morphs('tokenable');
            $table->string('name');
            $table->string('token', 64)->unique();
            $table->text('abilities')->nullable();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
        });

        Schema::create('branches', function (Blueprint $table) {
            $table->id();
            $table->string('slug', 100)->unique();
            $table->string('name', 150);
            $table->string('address', 500);
            $table->string('phone1', 100)->nullable();
            $table->string('phone2', 100)->nullable();
            $table->string('working_hours', 200)->nullable();
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->string('image')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });

        Schema::create('branch_images', function (Blueprint $table) {
            $table->id();
            $table->foreignId('branch_id')->constrained()->cascadeOnDelete();
            $table->string('image_url');
            $table->unsignedInteger('sort_order')->default(0);
        });

        Schema::create('menu_tabs', function (Blueprint $table) {
            $table->string('id', 30)->primary();
            $table->string('label', 100);
            $table->unsignedInteger('sort_order')->default(0);
        });

        Schema::create('menu_items', function (Blueprint $table) {
            $table->string('id', 60)->primary();
            $table->string('tab_id', 30);
            $table->string('title', 150);
            $table->text('description')->nullable();
            $table->unsignedInteger('price');
            $table->unsignedInteger('old_price')->nullable();
            $table->unsignedTinyInteger('discount_percent')->nullable();
            $table->decimal('rating', 2, 1)->default(0);
            $table->unsignedInteger('rating_count')->default(0);
            $table->string('image')->nullable();
            $table->string('category', 50)->nullable();
            $table->string('category_label', 100)->nullable();
            $table->boolean('is_bestseller')->default(false);
            $table->timestamp('created_at')->useCurrent();
            $table->foreign('tab_id')->references('id')->on('menu_tabs');
            $table->index('tab_id');
        });

        Schema::create('menu_item_images', function (Blueprint $table) {
            $table->id();
            $table->string('menu_item_id', 60);
            $table->string('image_url');
            $table->unsignedInteger('sort_order')->default(0);
            $table->foreign('menu_item_id')->references('id')->on('menu_items')->cascadeOnDelete();
        });

        Schema::create('branch_dishes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('branch_id')->constrained()->cascadeOnDelete();
            $table->enum('section', ['featured', 'popular', 'non_iranian']);
            $table->string('name', 150);
            $table->unsignedInteger('price');
            $table->unsignedTinyInteger('discount_percent')->default(0);
            $table->decimal('rating', 2, 1)->default(0);
            $table->unsignedInteger('rating_count')->default(0);
            $table->string('image')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->index(['branch_id', 'section']);
        });

        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('branch_id')->constrained()->cascadeOnDelete();
            $table->string('name', 150);
            $table->string('review_date', 50)->nullable();
            $table->text('text');
            $table->unsignedTinyInteger('rating');
            $table->string('avatar')->nullable();
            $table->timestamp('created_at')->useCurrent();
        });

        Schema::create('addresses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('label', 100);
            $table->string('phone', 20)->nullable();
            $table->string('full_address', 500);
            $table->boolean('is_self')->default(true);
            $table->string('recipient_name', 150)->nullable();
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->boolean('is_default')->default(false);
            $table->timestamp('created_at')->useCurrent();
        });

        Schema::create('discount_codes', function (Blueprint $table) {
            $table->id();
            $table->string('code', 50)->unique();
            $table->unsignedTinyInteger('percent')->nullable();
            $table->unsignedInteger('amount')->nullable();
            $table->unsignedInteger('max_discount')->nullable();
            $table->date('expires_at')->nullable();
            $table->boolean('is_active')->default(true);
        });

        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('branch_id')->nullable()->constrained()->nullOnDelete();
            $table->foreignId('address_id')->nullable()->constrained()->nullOnDelete();
            $table->enum('delivery_type', ['courier', 'pickup'])->default('courier');
            $table->text('note')->nullable();
            $table->enum('status', ['active', 'delivered', 'cancelled'])->default('active');
            $table->unsignedInteger('subtotal')->default(0);
            $table->unsignedInteger('discount_total')->default(0);
            $table->unsignedInteger('shipping_cost')->default(0);
            $table->string('discount_code', 50)->nullable();
            $table->unsignedInteger('discount_code_amount')->default(0);
            $table->unsignedInteger('total')->default(0);
            $table->enum('payment_method', ['online', 'cod'])->default('online');
            $table->string('payment_gateway', 30)->nullable();
            $table->enum('payment_status', ['pending', 'paid', 'failed'])->default('pending');
            $table->string('tracking_code', 50)->nullable();
            $table->string('delivery_estimate', 50)->nullable();
            $table->timestamp('created_at')->useCurrent();
            $table->index('user_id');
        });

        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            $table->string('menu_item_id', 60)->nullable();
            $table->string('name', 150);
            $table->unsignedInteger('price');
            $table->unsignedInteger('qty')->default(1);
        });

        Schema::create('wishlist', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('menu_item_id', 60);
            $table->timestamp('created_at')->useCurrent();
            $table->foreign('menu_item_id')->references('id')->on('menu_items')->cascadeOnDelete();
            $table->unique(['user_id', 'menu_item_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('wishlist');
        Schema::dropIfExists('order_items');
        Schema::dropIfExists('orders');
        Schema::dropIfExists('discount_codes');
        Schema::dropIfExists('addresses');
        Schema::dropIfExists('reviews');
        Schema::dropIfExists('branch_dishes');
        Schema::dropIfExists('menu_item_images');
        Schema::dropIfExists('menu_items');
        Schema::dropIfExists('menu_tabs');
        Schema::dropIfExists('branch_images');
        Schema::dropIfExists('branches');
        Schema::dropIfExists('personal_access_tokens');
        Schema::dropIfExists('otp_codes');
        Schema::dropIfExists('users');
    }
};
