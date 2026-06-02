import { useEffect, useState } from 'react';
import { fetchUser } from '../services/authService';
import { User } from '../types';

function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser()
      .then((response) => setUser(response.data.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-slate-500 dark:text-slate-400">Chargement du profil...</p>;
  }

  return (
    <section className="rounded-3xl bg-white p-8 shadow-soft dark:bg-slate-900">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Mon profil</h2>
      {user ? (
        <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-200">
          <div>
            <span className="block text-sm text-slate-500 dark:text-slate-400">Nom</span>
            <p className="mt-2 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-950">{user.name}</p>
          </div>
          <div>
            <span className="block text-sm text-slate-500 dark:text-slate-400">Email</span>
            <p className="mt-2 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-950">{user.email}</p>
          </div>
        </div>
      ) : (
        <p className="text-slate-500 dark:text-slate-400">Impossible de charger les informations du profil.</p>
      )}
    </section>
  );
}

export default Profile;
