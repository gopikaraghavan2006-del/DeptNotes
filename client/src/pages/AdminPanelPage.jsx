import { useCallback, useEffect, useMemo, useState } from 'react';
import { Building2, Check, Search, ShieldAlert, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { fetchAdminUsers, updateAdminUserStatus } from '../api/adminApi';
import { createDepartment, fetchDepartments, updateDepartment } from '../api/departmentsApi';
import AlertBanner from '../components/ui/AlertBanner';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader } from '../components/ui/Card';
import EmptyState from '../components/ui/EmptyState';
import { Input } from '../components/ui/Input';
import { TableSkeleton } from '../components/ui/Skeleton';

const STATUS_BADGE = {
  active: 'success',
  pending: 'warning',
  suspended: 'danger',
};

export default function AdminPanelPage() {
  const { user } = useAuth();
  const toast = useToast();
  const isSuperAdmin = user?.role === 'super_admin';

  const [activeTab, setActiveTab] = useState('users');
  const [statusFilter, setStatusFilter] = useState('pending');
  const [userSearch, setUserSearch] = useState('');
  const [users, setUsers] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [newDept, setNewDept] = useState({ code: '', name: '', accentColor: '#6366F1' });
  const [creatingDept, setCreatingDept] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = statusFilter === 'all' ? {} : { status: statusFilter };
      const data = await fetchAdminUsers(params);
      setUsers(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load users.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  const loadDepartments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchDepartments(true);
      setDepartments(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load departments.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === 'users') {
      loadUsers();
    } else if (activeTab === 'departments' && isSuperAdmin) {
      loadDepartments();
    }
  }, [activeTab, isSuperAdmin, loadUsers, loadDepartments]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.department?.code || '').toLowerCase().includes(q)
    );
  }, [users, userSearch]);

  const handleUserAction = async (targetId, payload) => {
    setError('');
    try {
      await updateAdminUserStatus(targetId, payload);
      toast.success('Account updated successfully.');
      await loadUsers();
    } catch (err) {
      const msg = err.response?.data?.error || 'Action failed.';
      setError(msg);
      toast.error(msg);
    }
  };

  const handleCreateDept = async (e) => {
    e.preventDefault();
    setError('');
    setCreatingDept(true);
    try {
      await createDepartment(newDept);
      setNewDept({ code: '', name: '', accentColor: '#6366F1' });
      toast.success('Department created.');
      await loadDepartments();
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to create department.';
      setError(msg);
      toast.error(msg);
    } finally {
      setCreatingDept(false);
    }
  };

  const handleToggleDept = async (dept) => {
    setError('');
    try {
      await updateDepartment(dept._id, { isActive: !dept.isActive });
      toast.success(`Department ${dept.code} updated.`);
      await loadDepartments();
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to update department.';
      setError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            Admin &amp; Moderation Console
          </h1>
          <p className="mt-1 text-sm text-secondary">
            {isSuperAdmin
              ? 'Global user approvals, suspensions, and department settings'
              : `Department administration scoped to ${user.department?.code}`}
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant={activeTab === 'users' ? 'primary' : 'secondary'}
            onClick={() => setActiveTab('users')}
          >
            <Users className="h-4 w-4" />
            Users &amp; Approvals
          </Button>
          {isSuperAdmin && (
            <Button
              variant={activeTab === 'departments' ? 'primary' : 'secondary'}
              onClick={() => setActiveTab('departments')}
            >
              <Building2 className="h-4 w-4" />
              Departments
            </Button>
          )}
        </div>
      </div>

      <AlertBanner type="error" message={error} />

      {activeTab === 'users' && (
        <div className="space-y-4">
          <Card>
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                {['pending', 'active', 'suspended', 'all'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition duration-150 ${
                      statusFilter === status
                        ? 'brand-gradient text-white shadow-glow'
                        : 'border border-subtle bg-page/60 text-secondary hover:bg-raised hover:text-primary'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
                <Input
                  id="admin-user-search"
                  aria-label="Filter users by name, email, or department"
                  type="search"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search user or dept..."
                  className="py-2 pl-9 text-xs"
                />
              </div>
            </CardContent>
          </Card>

          {loading ? (
            <TableSkeleton rows={5} />
          ) : filteredUsers.length === 0 ? (
            <EmptyState
              icon={Users}
              title={`No ${statusFilter === 'all' ? '' : statusFilter + ' '}users found`}
              description="Accounts matching this filter will appear here for review."
            />
          ) : (
            <Card className="overflow-hidden">
              <div className="max-h-[560px] overflow-auto">
                <table className="min-w-full divide-y divide-subtle text-sm">
                  <thead className="sticky top-0 z-10 border-b border-subtle bg-surface/95 text-left text-xs font-semibold uppercase tracking-wider text-secondary backdrop-blur">
                    <tr>
                      <th className="px-5 py-3.5">User</th>
                      <th className="px-5 py-3.5">Department</th>
                      <th className="px-5 py-3.5">Role</th>
                      <th className="px-5 py-3.5">Status</th>
                      <th className="px-5 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-subtle">
                    {filteredUsers.map((u) => {
                      const isSelf = u._id === user.id;
                      return (
                        <tr
                          key={u._id}
                          className="odd:bg-surface even:bg-raised/35 transition hover:bg-raised/70"
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <Avatar name={u.name} size="sm" />
                              <div>
                                <div className="font-semibold text-primary">{u.name}</div>
                                <div className="text-xs text-secondary">{u.email}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5">
                            <Badge
                              className="border-0 text-white"
                              style={{ backgroundColor: u.department?.accentColor || '#6366F1' }}
                            >
                              {u.department?.code || '—'}
                            </Badge>
                          </td>
                          <td className="px-5 py-3.5">
                            {isSuperAdmin && !isSelf && u.role !== 'super_admin' ? (
                              <select
                                aria-label={`Role for ${u.name}`}
                                value={u.role}
                                onChange={(e) => handleUserAction(u._id, { role: e.target.value })}
                                className="rounded-lg border border-subtle bg-page px-2.5 py-1 text-xs font-medium text-primary"
                              >
                                <option value="student">student</option>
                                <option value="faculty">faculty</option>
                                <option value="hod">hod</option>
                              </select>
                            ) : (
                              <span className="capitalize text-secondary">
                                {u.role.replace('_', ' ')}
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-3.5">
                            <Badge variant={STATUS_BADGE[u.status] || 'neutral'} className="capitalize">
                              {u.status}
                            </Badge>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            {!isSelf && u.role !== 'super_admin' && (
                              <div className="inline-flex gap-2">
                                {u.status !== 'active' && (
                                  <button
                                    type="button"
                                    onClick={() => handleUserAction(u._id, { status: 'active' })}
                                    className="inline-flex items-center gap-1 rounded-xl bg-[#22C55E] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.98]"
                                  >
                                    <Check className="h-3.5 w-3.5" />
                                    Approve
                                  </button>
                                )}
                                {u.status !== 'suspended' && (
                                  <button
                                    type="button"
                                    onClick={() => handleUserAction(u._id, { status: 'suspended' })}
                                    className="inline-flex items-center gap-1 rounded-xl border border-[#EF4444]/40 bg-[#EF4444]/15 px-3 py-1.5 text-xs font-semibold text-[#DC2626] transition hover:bg-[#EF4444]/25 dark:text-[#FCA5A5] active:scale-[0.98]"
                                  >
                                    <ShieldAlert className="h-3.5 w-3.5" />
                                    Suspend
                                  </button>
                                )}
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      )}

      {activeTab === 'departments' && isSuperAdmin && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="h-fit">
            <CardHeader accent title="Add Department" subtitle="Define code, name, and accent color" />
            <CardContent>
              <form onSubmit={handleCreateDept} className="space-y-4">
                <Input
                  id="dept-code"
                  label="Code"
                  required
                  value={newDept.code}
                  onChange={(e) => setNewDept({ ...newDept, code: e.target.value.toUpperCase() })}
                  placeholder="AIDS"
                />

                <Input
                  id="dept-name"
                  label="Full Name"
                  required
                  value={newDept.name}
                  onChange={(e) => setNewDept({ ...newDept, name: e.target.value })}
                  placeholder="Artificial Intelligence & Data Science"
                />

                <div>
                  <label htmlFor="dept-color" className="mb-1.5 block text-sm font-medium text-primary">
                    Accent Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      id="dept-color"
                      type="color"
                      value={newDept.accentColor}
                      onChange={(e) => setNewDept({ ...newDept, accentColor: e.target.value })}
                      className="h-10 w-14 cursor-pointer rounded-xl border border-subtle bg-transparent"
                    />
                    <span className="font-mono text-xs text-secondary">{newDept.accentColor}</span>
                  </div>
                </div>

                <Button type="submit" loading={creatingDept} className="w-full">
                  Create Department
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-3 lg:col-span-2">
            {loading ? (
              <TableSkeleton rows={4} />
            ) : (
              departments.map((d) => (
                <Card key={d._id}>
                  <CardContent className="flex items-center justify-between gap-4 p-4">
                    <div className="flex items-center gap-3.5">
                      <span
                        className="h-10 w-10 shrink-0 rounded-xl border border-white/15 shadow-sm"
                        style={{ backgroundColor: d.accentColor }}
                      />
                      <div>
                        <p className="font-semibold text-primary">
                          {d.code} — {d.name}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-xs text-secondary">
                          <Badge variant={d.isActive ? 'success' : 'neutral'}>
                            {d.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                          <span className="font-mono">{d.accentColor}</span>
                        </div>
                      </div>
                    </div>

                    <Button variant="secondary" size="sm" onClick={() => handleToggleDept(d)}>
                      {d.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
