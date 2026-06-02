<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreTranscriptionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'file' => 'required|file|mimes:wav,mp3,m4a,ogg,webm|mimetypes:audio/wav,audio/mpeg,audio/mp4,audio/ogg,audio/webm,video/webm,application/octet-stream|max:20480',
            'duration' => 'nullable|numeric|min:0',
            'language' => 'nullable|string|max:10',
        ];
    }
}
