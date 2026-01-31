'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/providers/AuthProvider';
import { api } from '@/lib/api';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [stats, setStats] = useState<{
    resources: number;
    requests: number;
    pending: number;
    approved: number;
    rejected: number;
  } | null>(null);

  useEffect(() => {
    if (!user || user.role !== 'ADMIN') return;
    let cancelled = false;
    Promise.all([
      api.get<{ resources: unknown[]; pagination: { total: number } }>('/resources?limit=1'),
      api.get<{ requests: unknown[]; pagination: { total: number } }>('/requests?limit=1'),
      api.get<{ requests: unknown[]; pagination: { total: number } }>('/requests?limit=1&status=pending'),
      api.get<{ requests: unknown[]; pagination: { total: number } }>('/requests?limit=1&status=approved'),
      api.get<{ requests: unknown[]; pagination: { total: number } }>('/requests?limit=1&status=rejected'),
    ])
      .then(([res, req, pend, appr, rej]) => {
        if (!cancelled) {
          setStats({
            resources: res.pagination.total,
            requests: req.pagination.total,
            pending: pend.pagination.total,
            approved: appr.pagination.total,
            rejected: rej.pagination.total,
          });
        }
      })
      .catch(() => {
        if (!cancelled) setStats(null);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (authLoading) return <div className="mx-auto max-w-4xl px-4 py-12">Loading…</div>;
  if (!user || user.role !== 'ADMIN') {
    router.replace('/login');
    return null;
  }

  return (
    <div className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-mesh-admin">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5" />
      
      <div className="relative mx-auto max-w-7xl px-6 py-12 sm:px-8">
        {/* Admin Header */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-6 w-20 h-20 rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-500 p-5 shadow-xl shadow-blue-500/30 float-animation">
            <span className="text-3xl">⚡</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            <span className="gradient-text-admin">Admin Dashboard</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Manage resources, review requests, and oversee campus operations.
          </p>
        </div>

        {/* Stats Overview */}
        {stats && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 mb-12">
            <div className="card-admin text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-500 p-3 mb-4 shadow-lg shadow-blue-500/25">
                <span className="text-xl">📚</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.resources}</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Total Resources</div>
            </div>
            
            <div className="card-admin text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 p-3 mb-4 shadow-lg shadow-indigo-500/25">
                <span className="text-xl">📋</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.requests}</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Total Requests</div>
            </div>
            
            <div className="card-admin text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 p-3 mb-4 shadow-lg shadow-amber-500/25">
                <span className="text-xl">⏳</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.pending}</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Pending</div>
            </div>
            
            <div className="card-admin text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-3 mb-4 shadow-lg shadow-emerald-500/25">
                <span className="text-xl">✅</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.approved}</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Approved</div>
            </div>
            
            <div className="card-admin text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 p-3 mb-4 shadow-lg shadow-red-500/25">
                <span className="text-xl">❌</span>
              </div>
              <div className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{stats.rejected}</div>
              <div className="text-sm font-medium text-slate-600 dark:text-slate-300">Rejected</div>
            </div>
          </div>
        )}

        {/* Admin Actions */}
        <div className="grid gap-8 lg:grid-cols-2 mb-12">
          <div className="card-admin">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <span className="text-2xl">🛠️</span>
              Resource Management
            </h2>
            <div className="space-y-4">
              <Link
                href="/admin/resources"
                className="group flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 hover:from-blue-200 hover:to-indigo-200 dark:hover:from-blue-900/50 dark:hover:to-indigo-900/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">📚</div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Manage Resources</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">View, edit, and organize resources</div>
                  </div>
                </div>
                <div className="text-blue-600 dark:text-blue-400">→</div>
              </Link>
              
              <Link
                href="/admin/resources/new"
                className="group flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 hover:from-emerald-200 hover:to-teal-200 dark:hover:from-emerald-900/50 dark:hover:to-teal-900/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">➕</div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Add New Resource</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">Create a new campus resource</div>
                  </div>
                </div>
                <div className="text-emerald-600 dark:text-emerald-400">→</div>
              </Link>
            </div>
          </div>

          <div className="card-admin">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <span className="text-2xl">📋</span>
              Request Management
            </h2>
            <div className="space-y-4">
              <Link
                href="/requests"
                className="group flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-900/50 dark:hover:to-pink-900/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center gap-4">
                  <div className="text-2xl">📝</div>
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Review Requests</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">Approve or reject pending requests</div>
                  </div>
                </div>
                <div className="text-purple-600 dark:text-purple-400">→</div>
              </Link>
              
              {stats && stats.pending > 0 && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800">
                  <div className="flex items-center gap-3">
                    <div className="text-xl">⚠️</div>
                    <div>
                      <div className="font-semibold text-amber-800 dark:text-amber-300">
                        {stats.pending} requests need your attention
                      </div>
                      <div className="text-sm text-amber-600 dark:text-amber-400">
                        Review pending requests to keep operations running smoothly
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="card-admin">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
            <span className="text-2xl">📊</span>
            System Overview
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">
                {stats ? Math.round((stats.approved / Math.max(stats.requests, 1)) * 100) : 0}%
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">Approval Rate</div>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50">
              <div className="text-2xl mb-2">⚡</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">Active</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">System Status</div>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50">
              <div className="text-2xl mb-2">👥</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">Online</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">Admin Status</div>
            </div>
            
            <div className="text-center p-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50">
              <div className="text-2xl mb-2">🔄</div>
              <div className="text-lg font-semibold text-slate-900 dark:text-white">Real-time</div>
              <div className="text-sm text-slate-600 dark:text-slate-300">Updates</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
