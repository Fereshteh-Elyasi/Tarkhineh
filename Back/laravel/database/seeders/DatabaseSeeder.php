<?php

namespace Database\Seeders;

use App\Models\Branch;
use App\Models\ContactMessage;
use App\Models\FranchiseRequest;
use App\Models\MenuItem;
use App\Models\MenuTab;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['phone' => '09055539645'],
            [
                'full_name' => 'مدیر ترخینه',
                'display_name' => 'ادمین',
                'is_admin' => true,
            ]
        );

        $branches = [
            [
                'slug' => 'ekbatan',
                'name' => 'شعبه اکباتان',
                'address' => 'اکباتان، خیابان ریاحی، کوچه سیزدهم، ساختمان آیسا، طبقه همکف',
                'phone1' => '۰۲۱-۵۴۸۹۱۲۵۴',
                'working_hours' => 'همه‌روزه از ساعت ۱۲ تا ۲۳',
                'lat' => 35.7219,
                'lng' => 51.2775,
            ],
            [
                'slug' => 'chaloos',
                'name' => 'شعبه چالوس',
                'address' => 'چالوس، خیابان امام، بعد از میدان شهرداری',
                'phone1' => '۰۱۱-۳۳۵۳۴۳۵۴',
                'working_hours' => 'همه‌روزه از ساعت ۱۲ تا ۲۳',
                'lat' => 36.6560,
                'lng' => 51.4206,
            ],
            [
                'slug' => 'aqdasie',
                'name' => 'شعبه اقدسیه',
                'address' => 'اقدسیه، خیابان شبستری، پلاک ۸',
                'phone1' => '۰۲۱-۲۲۲۲۱۱۱۱',
                'working_hours' => 'همه‌روزه از ساعت ۱۲ تا ۲۳',
                'lat' => 35.8100,
                'lng' => 51.4800,
            ],
            [
                'slug' => 'vanak',
                'name' => 'شعبه ونک',
                'address' => 'میدان ونک، خیابان ولیعصر، پلاک ۲۴',
                'phone1' => '۰۲۱-۸۸۸۸۷۷۷۷',
                'working_hours' => 'همه‌روزه از ساعت ۱۲ تا ۲۳',
                'lat' => 35.7563,
                'lng' => 51.4113,
            ],
        ];

        foreach ($branches as $b) {
            Branch::updateOrCreate(['slug' => $b['slug']], $b);
        }

        foreach ([
            ['id' => 'main', 'label' => 'غذای اصلی', 'sort_order' => 1],
            ['id' => 'appetizer', 'label' => 'پیش غذا', 'sort_order' => 2],
            ['id' => 'dessert', 'label' => 'دسر', 'sort_order' => 3],
            ['id' => 'drink', 'label' => 'نوشیدنی', 'sort_order' => 4],
        ] as $t) {
            MenuTab::updateOrCreate(['id' => $t['id']], $t);
        }

        foreach ([
            ['id' => 'koofteh', 'tab_id' => 'main', 'title' => 'کوفته برنجی', 'price' => 180000, 'rating' => 4.5],
            ['id' => 'mirza', 'tab_id' => 'main', 'title' => 'میرزاقاسمی', 'price' => 120000, 'rating' => 4.2],
            ['id' => 'kashk', 'tab_id' => 'appetizer', 'title' => 'کشک بادمجان', 'price' => 95000, 'rating' => 4.7],
            ['id' => 'doogh', 'tab_id' => 'drink', 'title' => 'دوغ محلی', 'price' => 25000, 'rating' => 4.0],
        ] as $item) {
            MenuItem::updateOrCreate(['id' => $item['id']], array_merge($item, [
                'description' => 'نمونه غذای ترخینه',
                'rating_count' => 10,
            ]));
        }

        $ekbatan = Branch::where('slug', 'ekbatan')->first();
        if ($ekbatan && Review::where('branch_id', $ekbatan->id)->count() === 0) {
            Review::create([
                'branch_id' => $ekbatan->id,
                'name' => 'سارا محمدی',
                'review_date' => '۱۴۰۳/۰۸/۱۲',
                'text' => 'غذا بسیار خوشمزه و بسته‌بندی مرتب بود.',
                'rating' => 5,
            ]);
            Review::create([
                'branch_id' => $ekbatan->id,
                'name' => 'علی رضایی',
                'review_date' => '۱۴۰۳/۰۷/۰۱',
                'text' => 'ارسال کمی دیر شد اما کیفیت عالی بود.',
                'rating' => 4,
            ]);
        }

        if (ContactMessage::count() === 0) {
            ContactMessage::create([
                'name' => 'نمونه‌کاربر',
                'phone' => '09121234567',
                'email' => 'sample@example.com',
                'message' => 'سلام، ساعت کاری شعبه ونک را می‌خواستم.',
            ]);
        }

        if (FranchiseRequest::count() === 0) {
            FranchiseRequest::create([
                'full_name' => 'رضا کریمی',
                'phone' => '09123334455',
                'province' => 'تهران',
                'city' => 'تهران',
                'type' => 'consult',
            ]);
        }
    }
}
