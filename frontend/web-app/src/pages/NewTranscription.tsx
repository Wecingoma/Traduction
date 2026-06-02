import { useState } from 'react';
import axios from 'axios';
import { uploadTranscription } from '../services/transcriptionService';

function NewTranscription() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const [transcript, setTranscript] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] || null;
    setFile(selected);
    setTranscript('');
    setMessage('');
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (loading) {
      return;
    }

    if (!file) {
      setMessage('Veuillez sélectionner un fichier audio.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('language', 'fr');

    try {
      setLoading(true);
      setTranscript('');
      const response = await uploadTranscription(formData);
      setTranscript(response.data.data.transcription_text);
      setMessage('Transcription réussie.');
    } catch (error) {
      const apiMessage = axios.isAxiosError(error) ? (error.response?.data as { message?: string } | undefined)?.message : null;
      setMessage(apiMessage || 'Erreur pendant la transcription. Vérifiez le format et réessayez.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-8">
      <div className="rounded-3xl bg-white p-8 shadow-soft dark:bg-slate-900">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Nouvelle transcription</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">Importez un audio ou faites un glisser-déposer pour lancer la transcription.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <label className={`block rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-800 ${loading ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
            <div className="text-slate-600 dark:text-slate-300">
              <p className="text-lg font-medium">Glissez-déposez un fichier audio ou cliquez pour sélectionner</p>
              <p className="mt-2 text-sm">Formats pris en charge : wav, mp3, m4a, ogg, webm</p>
            </div>
            <input type="file" accept="audio/*,.webm" onChange={handleFileChange} disabled={loading} className="sr-only" />
          </label>

          {file && (
            <div className="rounded-3xl bg-slate-100 p-4 text-slate-700 dark:bg-slate-950 dark:text-slate-200">
              Fichier sélectionné : <strong>{file.name}</strong>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !file}
            className="rounded-2xl bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? 'Transcription en cours...' : 'Transcrire'}
          </button>

          {message && <p className="text-sm text-slate-600 dark:text-slate-300">{message}</p>}
        </form>
      </div>

      {transcript && (
        <div className="rounded-3xl bg-white p-8 shadow-soft dark:bg-slate-900">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Résultat de la transcription</h3>
          <pre className="mt-4 whitespace-pre-wrap rounded-3xl bg-slate-100 p-6 text-slate-700 dark:bg-slate-950 dark:text-slate-200">
            {transcript}
          </pre>
        </div>
      )}
    </section>
  );
}

export default NewTranscription;
