import { useEffect, useState } from 'react';

// Custom hook: mengambil repositori GitHub milik `username`.
// Mengembalikan { repos, loading, error } supaya komponen cukup memakai hasilnya.
export default function useGithubRepos(username, perPage = 6) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(
          `https://api.github.com/users/${username}/repos?per_page=${perPage}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`GitHub API mengembalikan status ${response.status}`);
        }
        setRepos(await response.json());
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Gagal memuat data repositori.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchRepos();
    return () => controller.abort(); // batalkan request jika komponen ditutup
  }, [username, perPage]); // jalankan ulang hanya jika username / perPage berubah

  return { repos, loading, error };
}
