import { Link, Routes, Route, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Dashboard from '../pages/Dashboard';
import NewTranscription from '../pages/NewTranscription';
import VoiceTranslate from '../pages/VoiceTranslate';
import History from '../pages/History';
import Profile from '../pages/Profile';
import { logout } from '../services/authService';

function AppLayout() {
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const initialTheme = stored === 'dark' ? 'dark' : 'light';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    localStorage.setItem('theme', nextTheme);
  };

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem('auth_token');
      navigate('/login');
    } catch (exception) {
      setError('Impossible de se déconnecter.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <div className="flex min-h-screen">
        <aside className="w-72 bg-white p-6 shadow-soft dark:bg-slate-900">
          <div className="mb-10">
            <Link to="/" className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
              WhisperDesk
            </Link>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Plateforme de transcription vocale moderne.
            </p>
          </div>

          <nav className="space-y-2">
            <Link className="block rounded-xl px-4 py-3 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/">
              Dashboard
            </Link>
            <Link className="block rounded-xl px-4 py-3 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/new">
              Nouvelle transcription
            </Link>
            <Link className="block rounded-xl px-4 py-3 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/voice">
              Enregistrement audio
            </Link>
            <Link className="block rounded-xl px-4 py-3 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/history">
              Historique
            </Link>
            <Link className="block rounded-xl px-4 py-3 text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/profile">
              Profil
            </Link>
          </nav>

          <button
            onClick={handleLogout}
            className="mt-8 w-full rounded-xl bg-indigo-600 px-4 py-3 text-white transition hover:bg-indigo-500"
          >
            Déconnexion
          </button>

          {error && <p className="mt-3 text-sm text-rose-500">{error}</p>}
        </aside>

        <main className="flex-1 p-6 md:p-10">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">Tableau de bord</h1>
              <p className="mt-2 text-slate-500 dark:text-slate-400">Gérez vos transcriptions, écoutez et téléchargez le résultat.</p>
            </div>
            <div className="flex items-center gap-3 rounded-3xl bg-white px-4 py-3 shadow-soft dark:bg-slate-900">
              <span className="text-sm text-slate-600 dark:text-slate-300">Mode</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-700 transition hover:border-indigo-500 dark:border-slate-700 dark:text-slate-200"
              >
                {theme === 'dark' ? 'Clair' : 'Sombre'}
              </button>
            </div>
          </div>

          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="new" element={<NewTranscription />} />
            <Route path="voice" element={<VoiceTranslate />} />
            <Route path="history" element={<History />} />
            <Route path="profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default AppLayout;
