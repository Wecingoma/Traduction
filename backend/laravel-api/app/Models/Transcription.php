<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transcription extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'original_filename',
        'audio_path',
        'transcription_text',
        'duration',
        'language',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
