<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class TranscriptionResource extends JsonResource
{
    public function toArray($request): array
    {
        return [
            'id' => $this->id,
            'original_filename' => $this->original_filename,
            'audio_url' => $this->audio_path ? asset('storage/' . $this->audio_path) : null,
            'transcription_text' => $this->transcription_text,
            'duration' => $this->duration,
            'language' => $this->language,
            'created_at' => $this->created_at->toDateTimeString(),
        ];
    }
}
