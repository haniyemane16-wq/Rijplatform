'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ResetButton({ slug }: { slug: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleReset = async () => {
    if (!confirm('Voortgang resetten voor dit onderwerp? Dit kan niet ongedaan worden gemaakt.')) return;
    setLoading(true);
    try {
      await fetch(`/api/progress/reset?slug=${encodeURIComponent(slug)}`, { method: 'DELETE' });
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleReset}
      disabled={loading}
      className="text-sm text-red-600 border border-red-200 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
    >
      {loading ? 'Bezig...' : 'Reset voortgang'}
    </button>
  );
}
