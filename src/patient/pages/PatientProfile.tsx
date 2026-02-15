import React, { useState } from 'react';
import { User, Phone, Mail, ChevronDown, ChevronUp, Download, Trash2, Edit2, Shield, HeartPulse } from 'lucide-react';
import { Button } from '../../shared/components/Button';
import { Card } from '../../shared/components/Card';

// Mock Data
const patientData = {
    name: 'Maria Santos',
    memberSince: 'January 2025',
    personal: {
        dob: '1982-05-14',
        gender: 'Female',
        phone: '(555) 123-4567',
        email: 'maria.santos@example.com',
        address: '123 Maple Street, Springfield, IL 62704',
    },
    emergency: {
        name: 'Carlos Santos',
        relation: 'Spouse',
        phone: '(555) 987-6543',
    },
    insurance: {
        provider: 'Blue Cross Blue Shield',
        memberId: 'BCBS-8847291',
        group: 'GRP-445',
    },
    pcp: {
        name: 'Dr. Rebecca Palmer',
        practice: 'Pacific Family Medicine',
        phone: '(555) 555-0199',
    },
    preferences: {
        email: true,
        sms: true,
        appointments: true,
    },
};

const SectionCard = ({ title, icon: Icon, children, onEdit }: { title: string, icon: any, children: React.ReactNode, onEdit?: () => void }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <Card className="mb-4 overflow-hidden border border-gray-200 shadow-sm">
            <div
                className="flex items-center justify-between p-4 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-white rounded-lg border border-gray-200 text-teal-600">
                        <Icon size={20} />
                    </div>
                    <h3 className="font-semibold text-gray-800">{title}</h3>
                </div>
                <div className="flex items-center gap-2">
                    {isExpanded ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                </div>
            </div>
            {isExpanded && (
                <div className="p-4 border-t border-gray-200 bg-white">
                    {children}
                    {onEdit && (
                        <div className="mt-4 flex justify-end">
                            <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); onEdit(); }}>
                                <Edit2 size={14} className="mr-2" /> Edit
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </Card>
    );
};

const InfoRow = ({ label, value }: { label: string, value: string }) => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-2 border-b border-gray-100 last:border-0 hover:bg-gray-50 px-2 rounded">
        <span className="text-sm font-medium text-gray-500">{label}</span>
        <span className="text-sm text-gray-800 sm:col-span-2 font-medium">{value}</span>
    </div>
);

const ToggleRow = ({ label, checked }: { label: string, checked: boolean }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 px-2">
        <span className="text-sm text-gray-700 font-medium">{label}</span>
        <div className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-teal-600' : 'bg-gray-300'}`}>
            <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${checked ? 'translate-x-5' : ''}`} />
        </div>
    </div>
);

export default function PatientProfile() {
    return (
        <div className="max-w-3xl mx-auto pb-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>

            {/* Profile Header */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-teal-100 flex items-center justify-center border-4 border-white shadow-md text-3xl font-bold text-teal-700">
                    MS
                </div>
                <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-gray-900">{patientData.name}</h2>
                    <p className="text-gray-500 mt-1">Member since {patientData.memberSince}</p>
                    <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-sm font-medium border border-teal-100">
                        <Shield size={14} className="mr-1.5" /> Verified Patient
                    </div>
                </div>
            </div>

            {/* Expandable Sections */}
            <div className="space-y-4">
                <SectionCard title="Personal Information" icon={User} onEdit={() => { }}>
                    <InfoRow label="Full Name" value={patientData.name} />
                    <InfoRow label="Date of Birth" value={patientData.personal.dob} />
                    <InfoRow label="Gender" value={patientData.personal.gender} />
                    <InfoRow label="Phone" value={patientData.personal.phone} />
                    <InfoRow label="Email" value={patientData.personal.email} />
                    <InfoRow label="Address" value={patientData.personal.address} />
                </SectionCard>

                <SectionCard title="Emergency Contact" icon={Phone} onEdit={() => { }}>
                    <InfoRow label="Name" value={patientData.emergency.name} />
                    <InfoRow label="Relationship" value={patientData.emergency.relation} />
                    <InfoRow label="Phone" value={patientData.emergency.phone} />
                </SectionCard>

                <SectionCard title="Insurance Information" icon={Shield} onEdit={() => { }}>
                    <InfoRow label="Provider" value={patientData.insurance.provider} />
                    <InfoRow label="Member ID" value={patientData.insurance.memberId} />
                    <InfoRow label="Group Number" value={patientData.insurance.group} />
                </SectionCard>

                <SectionCard title="Primary Care Physician" icon={HeartPulse} onEdit={() => { }}>
                    <InfoRow label="Physician" value={patientData.pcp.name} />
                    <InfoRow label="Practice" value={patientData.pcp.practice} />
                    <InfoRow label="Phone" value={patientData.pcp.phone} />
                </SectionCard>

                <SectionCard title="Communication Preferences" icon={Mail}>
                    <ToggleRow label="Email Notifications" checked={patientData.preferences.email} />
                    <ToggleRow label="SMS Reminders" checked={patientData.preferences.sms} />
                    <ToggleRow label="Appointment Reminders" checked={patientData.preferences.appointments} />
                </SectionCard>
            </div>

            {/* Bottom Actions */}
            <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
                <Button variant="outline" className="w-full sm:w-auto text-gray-600 border-gray-300">
                    <Download size={18} className="mr-2" /> Download My Data
                </Button>
                <button className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center transition-colors">
                    <Trash2 size={16} className="mr-1.5" /> Delete Account
                </button>
            </div>
        </div>
    );
}
