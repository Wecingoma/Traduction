import { useEffect, useState } from 'react';
import { listTranscriptions, deleteTranscription } from '../services/transcriptionService';
import { Transcription } from '../types';

function History() {
  const [items, setItems] = useState<Transcription[]>([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = () => {
    setLoading(true);
    listTranscriptions()
      .then((response) => setItems(response.data.data))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id: number) => {
    await deleteTranscription(id);
    fetchHistory();
  };

  const filteredItems = items.filter((item) => item.original_filename.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Historique</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Accédez à vos transcriptions précédentes et gérez vos fichiers.</p>
          </div>
          <input
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Rechercher un enregistrement"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {loading ? (
        <p className="text-slate-500 dark:text-slate-400">Chargement de l’historique...</p>
      ) : filteredItems.length === 0 ? (
        <p className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">Aucune transcription trouvée.</p>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <div key={item.id} className="rounded-3xl bg-white p-6 shadow-soft dark:bg-slate-900">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{item.original_filename}</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.created_at}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {item.audio_url && (
                    <audio controls className="rounded-2xl bg-slate-100 p-2 dark:bg-slate-950">
                      <source src={item.audio_url} />
                    </audio>
                  )}
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="rounded-2xl bg-rose-500 px-4 py-2 text-white transition hover:bg-rose-400"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
              <p className="mt-4 text-slate-600 dark:text-slate-300">{item.transcription_text}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default History;
