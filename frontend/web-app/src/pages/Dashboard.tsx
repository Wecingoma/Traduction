import { useEffect, useState } from 'react';
import { listTranscriptions } from '../services/transcriptionService';
import { Transcription } from '../types';

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, latest: 0 });
  const [recent, setRecent] = useState<Transcription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listTranscriptions()
      .then((response) => {
        const data = response.data.data;
        setStats({ total: data.length, latest: data.length ? 1 : 0 });
        setRecent(data.slice(0, 3));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">Transcriptions total</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{stats.total}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">Dernière transcription</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{stats.latest}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
          <p className="text-sm text-slate-500 dark:text-slate-400">Format supporté</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">wav, mp3, m4a, ogg</p>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Dernières transcriptions</h2>
        </div>

        {loading ? (
          <p className="mt-6 text-slate-500 dark:text-slate-400">Chargement...</p>
        ) : recent.length === 0 ? (
          <p className="mt-6 text-slate-500 dark:text-slate-400">Aucune transcription disponible.</p>
        ) : (
          <div className="mt-6 space-y-4">
            {recent.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-slate-100">{item.original_filename}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.created_at}</p>
                  </div>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700 dark:bg-indigo-200 dark:text-indigo-900">
                    {item.language}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 line-clamp-2">
                  {item.transcription_text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Dashboard;
