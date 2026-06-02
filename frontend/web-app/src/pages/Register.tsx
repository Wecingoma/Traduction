import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { register } from '../services/authService';

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | string[]>('');
  const [loading, setLoading] = useState(false);

  const parseBackendError = (err: unknown): string | string[] => {
    if (axios.isAxiosError(err) && err.response?.data) {
      const data = err.response.data as any;
      if (data.errors) {
        return Object.values(data.errors).flat().map(String);
      }
      if (data.message) {
        return String(data.message);
      }
    }

    return 'Impossible de communiquer avec le serveur.';
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await register({ name, email, password, password_confirmation: confirmPassword });
      navigate('/login');
    } catch (err) {
      setError(parseBackendError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft dark:bg-slate-900">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Inscription</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Créez votre compte et commencez à transcrire.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="text-sm text-slate-600 dark:text-slate-300">Nom</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-600 dark:text-slate-300">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-600 dark:text-slate-300">Mot de passe</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>
          <label className="block">
            <span className="text-sm text-slate-600 dark:text-slate-300">Confirmation</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </label>

          {error && (
            Array.isArray(error) ? (
              <div className="space-y-1 text-sm text-rose-500">
                {error.map((item, index) => (
                  <p key={index}>{item}</p>
                ))}
              </div>
            ) : (
              <p className="text-sm text-rose-500">{error}</p>
            )
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-indigo-600 px-4 py-3 text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? 'Création...' : 'S’inscrire'}
          </button>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            Déjà un compte ?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400">
              Connectez-vous
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
