<?php

namespace Database\Factories;

use App\Models\Transcription;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class TranscriptionFactory extends Factory
{
    protected $model = Transcription::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'original_filename' => $this->faker->word() . '.mp3',
            'audio_path' => 'transcriptions/' . $this->faker->uuid() . '.mp3',
            'transcription_text' => $this->faker->paragraphs(2, true),
            'duration' => $this->faker->randomFloat(2, 5, 180),
            'language' => 'fr',
        ];
    }
}
