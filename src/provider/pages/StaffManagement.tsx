import { useState } from 'react';
import { Plus, MoreHorizontal, Mail, Trash2, Edit2, RefreshCw } from 'lucide-react';
import { Card, Button, Badge, Modal, DataTable } from '../../shared/components';

type StaffRole = 'surgeon' | 'mid_level' | 'ma' | 'scheduler' | 'billing';
type StaffStatus = 'active' | 'invited' | 'inactive';

interface StaffMember {
    id: string;
    name: string;
    role: StaffRole;
    roleLabel: string;
    email: string;
    status: StaffStatus;
    lastActive: string | null;
    isAdmin: boolean;
}

const ROLE_COLORS: Record<StaffRole, { bg: string; text: string; border: string }> = {
    surgeon: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
    mid_level: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
    ma: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
    scheduler: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' },
    billing: { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' },
};

const ROLE_OPTIONS = [
    { value: 'surgeon', label: 'Surgeon' },
    { value: 'mid_level', label: 'Mid-Level Provider (PA/NP)' },
    { value: 'ma', label: 'Medical Assistant' },
    { value: 'scheduler', label: 'Scheduler' },
    { value: 'billing', label: 'Billing Staff' },
];

const PERMISSIONS = [
    { id: 'view_patients', label: 'View patient records' },
    { id: 'edit_patients', label: 'Edit patient records' },
    { id: 'view_referrals', label: 'View referrals' },
    { id: 'manage_referrals', label: 'Manage referrals' },
    { id: 'view_schedule', label: 'View schedule' },
    { id: 'manage_schedule', label: 'Manage schedule' },
    { id: 'billing_access', label: 'Billing access' },
    { id: 'admin_access', label: 'Admin access' },
];

const mockStaff: StaffMember[] = [
    {
        id: '1',
        name: 'Dr. Michael Torres',
        role: 'surgeon',
        roleLabel: 'Surgeon',
        email: 'mtorres@pacificspine.com',
        status: 'active',
        lastActive: 'Today',
        isAdmin: true,
    },
    {
        id: '2',
        name: 'Jennifer Park, PA-C',
        role: 'mid_level',
        roleLabel: 'Mid-Level',
        email: 'jpark@pacificspine.com',
        status: 'active',
        lastActive: 'Today',
        isAdmin: false,
    },
    {
        id: '3',
        name: 'David Kim',
        role: 'ma',
        roleLabel: 'MA',
        email: 'dkim@pacificspine.com',
        status: 'active',
        lastActive: 'Yesterday',
        isAdmin: false,
    },
    {
        id: '4',
        name: 'Lisa Chen',
        role: 'scheduler',
        roleLabel: 'Scheduler',
        email: 'lchen@pacificspine.com',
        status: 'active',
        lastActive: 'Today',
        isAdmin: false,
    },
    {
        id: '5',
        name: 'Maria Rodriguez',
        role: 'billing',
        roleLabel: 'Billing',
        email: 'mrodriguez@pacificspine.com',
        status: 'invited',
        lastActive: null,
        isAdmin: false,
    },
];

export function StaffManagement() {
    const [staff] = useState<StaffMember[]>(mockStaff);
    const [inviteModalOpen, setInviteModalOpen] = useState(false);
    const [inviteForm, setInviteForm] = useState({
        email: '',
        role: '',
        permissions: ['view_patients', 'view_referrals', 'view_schedule'] as string[],
    });
    const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null);

    const handleTogglePermission = (permId: string) => {
        setInviteForm(prev => ({
            ...prev,
            permissions: prev.permissions.includes(permId)
                ? prev.permissions.filter(p => p !== permId)
                : [...prev.permissions, permId]
        }));
    };

    const handleInvite = () => {
        // Mock invite
        console.log('Inviting:', inviteForm);
        setInviteModalOpen(false);
        setInviteForm({ email: '', role: '', permissions: ['view_patients', 'view_referrals', 'view_schedule'] });
    };

    const columns = [
        {
            key: 'name',
            header: 'Name',
            render: (row: StaffMember) => (
                <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold ${row.status === 'active'
                        ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                        }`}>
                        {row.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                        <p className="font-medium text-gray-900">{row.name}</p>
                        {row.isAdmin && (
                            <span className="text-xs text-gray-500">Practice Admin</span>
                        )}
                    </div>
                </div>
            ),
        },
        {
            key: 'role',
            header: 'Role',
            render: (row: StaffMember) => {
                const colors = ROLE_COLORS[row.role];
                return (
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border}`}>
                        {row.roleLabel}
                    </span>
                );
            },
        },
        {
            key: 'email',
            header: 'Email',
            render: (row: StaffMember) => (
                <span className="text-gray-600">{row.email}</span>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            render: (row: StaffMember) => (
                <Badge status={row.status === 'active' ? 'routine' : 'neutral'} size="sm">
                    {row.status === 'active' ? 'Active' : 'Invited'}
                </Badge>
            ),
        },
        {
            key: 'lastActive',
            header: 'Last Active',
            render: (row: StaffMember) => (
                <span className="text-gray-500 text-sm">
                    {row.lastActive || '—'}
                </span>
            ),
        },
        {
            key: 'actions',
            header: 'Actions',
            width: '120px',
            render: (row: StaffMember) => {
                if (row.isAdmin) {
                    return <span className="text-gray-400 text-sm">—</span>;
                }

                return (
                    <div className="relative">
                        <button
                            onClick={() => setActionMenuOpen(actionMenuOpen === row.id ? null : row.id)}
                            className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <MoreHorizontal size={18} className="text-gray-500" />
                        </button>

                        {actionMenuOpen === row.id && (
                            <>
                                <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setActionMenuOpen(null)}
                                />
                                <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-1">
                                    {row.status === 'invited' ? (
                                        <button
                                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                            onClick={() => {
                                                setActionMenuOpen(null);
                                                // Handle resend
                                            }}
                                        >
                                            <RefreshCw size={14} />
                                            Resend Invite
                                        </button>
                                    ) : (
                                        <button
                                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                            onClick={() => {
                                                setActionMenuOpen(null);
                                                // Handle edit
                                            }}
                                        >
                                            <Edit2 size={14} />
                                            Edit
                                        </button>
                                    )}
                                    <button
                                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                                        onClick={() => {
                                            setActionMenuOpen(null);
                                            // Handle remove
                                        }}
                                    >
                                        <Trash2 size={14} />
                                        Remove
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                );
            },
        },
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Team Members</h1>
                    <p className="text-gray-500 mt-1">Manage your practice staff and their permissions</p>
                </div>
                <Button onClick={() => setInviteModalOpen(true)} leftIcon={<Plus size={18} />}>
                    Invite Staff
                </Button>
            </div>

            {/* Staff Table */}
            <Card padding="none">
                <DataTable
                    columns={columns}
                    data={staff}
                    keyExtractor={(row) => row.id}
                    emptyMessage="No staff members yet"
                />
            </Card>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(ROLE_COLORS).map(([role, colors]) => {
                    const count = staff.filter(s => s.role === role).length;
                    const roleLabel = ROLE_OPTIONS.find(r => r.value === role)?.label.split(' ')[0] || role;

                    return (
                        <div
                            key={role}
                            className={`p-4 rounded-lg border ${colors.border} ${colors.bg}`}
                        >
                            <p className={`text-2xl font-bold ${colors.text}`}>{count}</p>
                            <p className={`text-sm ${colors.text} opacity-80`}>{roleLabel}{count !== 1 ? 's' : ''}</p>
                        </div>
                    );
                })}
            </div>

            {/* Invite Modal */}
            <Modal
                isOpen={inviteModalOpen}
                onClose={() => setInviteModalOpen(false)}
                title="Invite Staff Member"
                size="md"
                footer={
                    <>
                        <Button variant="outline" onClick={() => setInviteModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleInvite}
                            disabled={!inviteForm.email || !inviteForm.role}
                            leftIcon={<Mail size={16} />}
                        >
                            Send Invitation
                        </Button>
                    </>
                }
            >
                <div className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={inviteForm.email}
                            onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                            placeholder="colleague@practice.com"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                            Role
                        </label>
                        <select
                            value={inviteForm.role}
                            onChange={(e) => setInviteForm(prev => ({ ...prev, role: e.target.value }))}
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        >
                            <option value="">Select a role...</option>
                            {ROLE_OPTIONS.map(opt => (
                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Permissions
                        </label>
                        <div className="space-y-2 bg-gray-50 rounded-lg p-4 max-h-48 overflow-y-auto">
                            {PERMISSIONS.map(perm => (
                                <label
                                    key={perm.id}
                                    className="flex items-center gap-3 cursor-pointer hover:bg-white p-2 rounded transition-colors"
                                >
                                    <input
                                        type="checkbox"
                                        checked={inviteForm.permissions.includes(perm.id)}
                                        onChange={() => handleTogglePermission(perm.id)}
                                        className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                                    />
                                    <span className="text-sm text-gray-700">{perm.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}

export default StaffManagement;
