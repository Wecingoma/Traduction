import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { uploadTranscription } from '../services/transcriptionService';

const LANGUAGE_OPTIONS = [
  { value: 'auto', label: 'Auto (détection)' },
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'Anglais' },
  { value: 'es', label: 'Espagnol' },
];

function VoiceTranslate() {
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [transcript, setTranscript] = useState('');
  const [language, setLanguage] = useState('auto');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [supported, setSupported] = useState(true);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    const supportedDevices = typeof navigator !== 'undefined' && 'mediaDevices' in navigator && 'getUserMedia' in navigator.mediaDevices;
    const supportedRecorder = typeof window !== 'undefined' && 'MediaRecorder' in window;
    setSupported(Boolean(supportedDevices && supportedRecorder));
  }, []);

  const startRecording = async () => {
    if (!supported) {
      setMessage('Votre navigateur ne prend pas en charge l’enregistrement audio.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setMessage('Enregistrement terminé, vous pouvez maintenant envoyer le fichier pour transcription.');
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop());
          streamRef.current = null;
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setTranscript('');
      setMessage('Enregistrement en cours…');
    } catch (error) {
      setMessage('Impossible de démarrer l’enregistrement. Vérifiez l’accès au micro.');
    }
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current) {
      return;
    }

    mediaRecorderRef.current.stop();
    mediaRecorderRef.current = null;
    setRecording(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (loading) {
      return;
    }

    if (!audioBlob) {
      setMessage('Enregistrez d’abord un message audio avant d’envoyer.');
      return;
    }

    setLoading(true);
    setTranscript('');
    setMessage('Envoi en cours...');

    try {
      const file = new File([audioBlob], 'recording.webm', { type: audioBlob.type });
      const formData = new FormData();
      formData.append('file', file);
      formData.append('language', language);

      const response = await uploadTranscription(formData);
      setTranscript(response.data.data.transcription_text);
      setMessage('Transcription terminée avec succès.');
    } catch (error) {
      const apiMessage = axios.isAxiosError(error) ? (error.response?.data as { message?: string } | undefined)?.message : null;
      setMessage(apiMessage || 'Erreur pendant la transcription. Vérifiez votre connexion ou réessayez.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Traduction vocale</CardTitle>
          <CardDescription>Enregistrez votre voix et obtenez une transcription directe sur la page.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-[240px_1fr]">
            <div className="space-y-4">
              <div>
                <Label htmlFor="language">Langue d’entrée</Label>
                <select
                  id="language"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  disabled={loading}
                  className="mt-2 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {LANGUAGE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">État</p>
                <p className="text-sm text-slate-600 dark:text-slate-300">{recording ? 'Enregistrement actif' : 'Prêt à enregistrer'}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{message || 'Cliquez sur Enregistrer pour commencer.'}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <Button variant="default" onClick={startRecording} disabled={recording || loading || !supported}>
                  Démarrer
                </Button>
                <Button variant="secondary" onClick={stopRecording} disabled={!recording || loading}>
                  Arrêter
                </Button>
                <Button variant="outline" onClick={handleSubmit} disabled={!audioBlob || loading}>
                  {loading ? 'Transcription...' : 'Transcrire'}
                </Button>
              </div>

              {audioUrl && (
                <Card className="border-slate-200 bg-slate-100 p-4 dark:border-slate-700 dark:bg-slate-950">
                  <CardTitle className="text-base">Lecture audio</CardTitle>
                  <CardContent>
                    <audio controls src={audioUrl} className="w-full" />
                  </CardContent>
                </Card>
              )}

              {transcript && (
                <Card className="border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
                  <CardHeader>
                    <CardTitle className="text-base">Texte généré</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="whitespace-pre-wrap rounded-3xl bg-white p-4 text-slate-800 dark:bg-slate-900 dark:text-slate-100">
                      {transcript}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

export default VoiceTranslate;
