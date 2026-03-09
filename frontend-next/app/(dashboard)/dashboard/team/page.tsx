"use client";

import { useState } from "react";
import { Badge } from "@/components/Badge";
import { DataTable } from "@/components/DataTable";
import { getUsers, createUser, deleteUser } from "@/lib/api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, X, Shield, Mail, User as UserIcon } from "lucide-react";

export default function TeamPage() {
  const queryClient = useQueryClient();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "DEALER_VIEWER" });
  const [error, setError] = useState<string | null>(null);

  const { data: team = [], isLoading } = useQuery({
    queryKey: ["team"],
    queryFn: getUsers,
  });

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
      setShowAdd(false);
      setForm({ name: "", email: "", password: "", role: "DEALER_VIEWER" });
    },
    onError: (err: any) => setError(err.message),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["team"] });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    createMutation.mutate(form);
  };

  const inputCls = "w-full border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black";

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Team Management</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">Manage your team members and their access levels.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 rounded-2xl bg-black px-5 py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all shadow-lg active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add Member
        </button>
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-[2rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Add Team Member</h2>
              <button onClick={() => setShowAdd(false)} className="text-gray-400 hover:text-black">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Username</label>
                <input
                  className={inputCls}
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. jsmith"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  className={inputCls}
                  required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="user@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Initial Password</label>
                <input
                  type="password"
                  className={inputCls}
                  required
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Role</label>
                <select
                  className={`${inputCls} appearance-none`}
                  value={form.role}
                  onChange={e => setForm({ ...form, role: e.target.value })}
                >
                  <option value="DEALER_VIEWER">Viewer</option>
                  <option value="DEALER_SALES">Sales Agent</option>
                  <option value="DEALER_MANAGER">Manager</option>
                  <option value="DEALER_OWNER">Owner</option>
                  <option value="ADMIN">System Admin</option>
                </select>
              </div>

              {error && <p className="text-xs font-bold text-red-500 mt-2">{error}</p>}

              <button
                type="submit"
                disabled={createMutation.isPending}
                className="w-full bg-black py-3 text-sm font-bold text-white hover:bg-zinc-800 transition-all disabled:opacity-50 mt-4"
              >
                {createMutation.isPending ? "Adding..." : "Add Member"}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
        <DataTable
          loading={isLoading}
          data={team}
          searchKey="name"
          columns={[
            {
              key: "name",
              label: "User",
              render: (row) => (
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <UserIcon className="h-4 w-4 text-gray-400" />
                  </div>
                  <span className="font-bold text-gray-900">{row.name}</span>
                </div>
              )
            },
            {
              key: "email",
              label: "Email",
              render: (row) => (
                <div className="flex items-center gap-2 text-gray-500">
                  <Mail className="h-3.5 w-3.5" />
                  {row.email}
                </div>
              )
            },
            {
              key: "role",
              label: "Role",
              render: (row) => (
                <div className="flex items-center gap-2">
                  <Shield className="h-3.5 w-3.5 text-blue-500" />
                  <Badge variant={row.role === "ADMIN" ? "destructive" : "default"}>{row.role}</Badge>
                </div>
              )
            },
            {
              key: "actions",
              label: "",
              render: (row) => (
                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to delete this user?")) {
                      deleteMutation.mutate(row.id);
                    }
                  }}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )
            }
          ]}
        />
      </div>
    </div>
  );
}
