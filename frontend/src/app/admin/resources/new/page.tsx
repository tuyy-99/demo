'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { api } from '@/lib/api';
import { useAuth } from '@/components/providers/AuthProvider';

export default function NewResourcePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [availability, setAvailability] = useState<'available' | 'unavailable'>('available');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (authLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }
  
  if (!user || user.role !== 'ADMIN') {
    router.replace('/login');
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim() || !category.trim()) {
      setError('Name and category are required.');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/resources', {
        name: name.trim(),
        category: category.trim(),
        description: description.trim(),
        availability,
      });
      router.push('/admin/resources');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create resource.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-mesh-admin">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5" />
      
      <div className="relative mx-auto max-w-3xl px-6 py-12 sm:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mx-auto mb-6 w-20 h-20 rounded-3xl bg-gradient-to-r from-emerald-500 to-teal-500 p-5 shadow-xl shadow-emerald-500/30 float-animation">
            <span className="text-3xl">➕</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            <span className="gradient-text-admin">Add New Resource</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Create a new campus resource for students and staff to request.
          </p>
          <Link
            href="/admin/resources"
            className="inline-flex items-center gap-2 mt-4 text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
          >
            ← Back to Resources
          </Link>
        </div>

        {/* Form */}
        <div className="card-admin">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="rounded-2xl bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 p-6 dark:from-red-900/20 dark:to-pink-900/20 dark:border-red-800">
                <div className="flex items-center gap-3">
                  <span className="text-xl">⚠️</span>
                  <p className="text-red-600 dark:text-red-400 font-medium">
                    {error}
                  </p>
                </div>
              </div>
            )}

            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                📝 Resource Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter resource name (e.g., Projector, Meeting Room A)"
                className="input"
                required
                maxLength={200}
              />
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Choose a clear, descriptive name for the resource
              </p>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                📂 Category
              </label>
              <input
                id="category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Enter category (e.g., Equipment, Rooms, Vehicles)"
                className="input"
                required
                maxLength={100}
              />
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Group similar resources together with categories
              </p>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                📄 Description
              </label>
              <textarea
                id="description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide details about the resource, its features, and usage guidelines..."
                className="input resize-none"
                maxLength={2000}
              />
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Help users understand what this resource is and how to use it
              </p>
            </div>

            <div>
              <label htmlFor="availability" className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                🔄 Availability Status
              </label>
              <select
                id="availability"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as 'available' | 'unavailable')}
                className="input"
              >
                <option value="available">✅ Available for requests</option>
                <option value="unavailable">❌ Currently unavailable</option>
              </select>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Set whether users can currently request this resource
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary text-base px-8 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <span className="flex items-center gap-2">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Creating Resource...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    ➕ Create Resource
                  </span>
                )}
              </button>
              
              <Link
                href="/admin/resources"
                className="btn-secondary text-base px-8 py-4"
              >
                Cancel
              </Link>
            </div>
          </form>
        </div>

        {/* Help Section */}
        <div className="card-admin mt-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-3">
            <span className="text-xl">💡</span>
            Tips for Creating Resources
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20">
              <div className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Clear Naming</div>
              <div className="text-sm text-blue-700 dark:text-blue-400">
                Use specific names that users will easily recognize and search for.
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20">
              <div className="font-semibold text-emerald-900 dark:text-emerald-300 mb-2">Detailed Descriptions</div>
              <div className="text-sm text-emerald-700 dark:text-emerald-400">
                Include specifications, usage guidelines, and any special requirements.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
