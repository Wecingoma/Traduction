<?php

namespace Database\Seeders;

use App\Models\Transcription;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()
            ->count(5)
            ->has(Transcription::factory()->count(4), 'transcriptions')
            ->create();
    }
}
