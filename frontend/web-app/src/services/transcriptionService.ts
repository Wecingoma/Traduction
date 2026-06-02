import api from './api';
import { Transcription } from '../types';

export const uploadTranscription = (formData: FormData) =>
  api.post<{ success: boolean; data: Transcription }>('/transcriptions', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const listTranscriptions = () =>
  api.get<{ success: boolean; data: Transcription[] }>('/transcriptions');

export const deleteTranscription = (id: number) => api.delete(`/transcriptions/${id}`);
