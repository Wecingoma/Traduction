export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Transcription {
  id: number;
  original_filename: string;
  audio_url: string | null;
  transcription_text: string;
  duration: number;
  language: string;
  created_at: string;
}
