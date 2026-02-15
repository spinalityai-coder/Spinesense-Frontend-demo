import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    ChevronLeft,
    Calendar,
    MessageSquare,
    FileText,
    Mic,
    MoreVertical,
    Brain,
    ClipboardList,
    History,
    Image,
    Pill,
    Edit3
} from 'lucide-react';
import { patients } from '../../data/patients';
import { journalData } from '../../data/journal';
import { Avatar } from '../../shared/components/Avatar';
import { Badge } from '../../shared/components/Badge';
import { Button } from '../../shared/components/Button';
import { Card } from '../../shared/components/Card';
import { Tabs } from '../../shared/components/Tabs';
import { StatsCard } from '../../shared/components/StatsCard';
import { BodyMap } from '../../shared/components/BodyMap';
import { DataTable } from '../../shared/components/DataTable';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine
} from 'recharts';
import { format, parseISO } from 'date-fns';

export default function PatientChart() {
    const { id } = useParams();
    const navigate = useNavigate();
    const patient = patients.find(p => p.id === id) || patients[0]; // Fallback to first patient for demo
    const [activeTab, setActiveTab] = useState('summary');

    // Stats for Key Metrics Row
    // Stats for Key Metrics Row
    const stats = [
        { label: 'Back Pain', value: '7/10', trend: { direction: 'up' as const, value: 'from 5' } },
        { label: 'Leg Pain', value: '6/10', trend: { direction: 'up' as const, value: 'from 4' } },
        { label: 'Walking Tol', value: '2 blks', trend: { direction: 'down' as const, value: 'from 4' } },
        { label: 'Func. Score', value: '6/10', trend: { direction: 'down' as const, value: 'from 4' } },
    ];

    const tabs = [
        { id: 'summary', label: 'Summary' },
        { id: 'symptoms', label: 'Symptoms' },
        { id: 'imaging', label: 'Imaging' },
        { id: 'journal', label: 'Journal' },
        { id: 'notes', label: 'Notes' },
        { id: 'medications', label: 'Medications' },
        { id: 'documents', label: 'Documents' },
    ];

    return (
        <div className="flex flex-col h-full bg-gray-50">
            {/* Sticky Header */}
            <header className="sticky top-0 z-20 bg-white border-b border-gray-200 shadow-sm">
                <div className="px-6 py-4">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => navigate('/provider/patients')}
                                className="p-2 -ml-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <Avatar
                                src={`https://i.pravatar.cc/150?u=${patient.id}`}
                                name={`${patient.firstName} ${patient.lastName}`}
                                size="lg"
                                className="w-16 h-16 border-2 border-white shadow-sm"
                            />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                                    {patient.firstName} {patient.lastName}
                                    <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                                        {patient.age}{patient.gender}
                                    </span>
                                </h1>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                                    <div className="flex items-center gap-1.5">
                                        <Calendar size={14} />
                                        <span>DOB: {format(parseISO(patient.dob), 'MM/dd/yyyy')}</span>
                                    </div>
                                    <div className="w-1 h-1 bg-gray-300 rounded-full" />
                                    <span>MRN: SS-2024-00847</span>
                                    <div className="w-1 h-1 bg-gray-300 rounded-full" />
                                    <span>{patient.insurance.carrier} {patient.insurance.planType}</span>
                                </div>
                                <div className="flex items-center gap-4 mt-2 text-sm">
                                    <span className="text-gray-600">
                                        <span className="font-medium text-gray-900">Last Visit:</span> Jan 22, 2026 — Follow-Up
                                    </span>
                                    <div className="w-1 h-1 bg-gray-300 rounded-full" />
                                    <span className="text-gray-600">
                                        <span className="font-medium text-gray-900">Next Visit:</span> Today — New Consult
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button variant="outline" size="sm" leftIcon={<MessageSquare size={16} />}>
                                Message
                            </Button>
                            <Button variant="outline" size="sm" leftIcon={<FileText size={16} />}>
                                New Note
                            </Button>
                            <Button
                                onClick={() => navigate(`/provider/visit/${patient.id}`)}
                                className="bg-red-600 hover:bg-red-700 text-white"
                                size="sm"
                                leftIcon={<Mic size={16} />}
                            >
                                Start Visit Recording
                            </Button>
                            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                                <MoreVertical size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="px-6 border-t border-gray-100 overflow-x-auto">
                    <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
                </div>
            </header>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">

                {/* SUMMARY TAB */}
                {activeTab === 'summary' && (
                    <div className="space-y-6">
                        {/* Key Metrics Row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((stat, i) => (
                                <StatsCard key={i} {...stat} />
                            ))}
                        </div>

                        <div className="grid grid-cols-12 gap-6">
                            {/* Left Column - Clinical Info */}
                            <div className="col-span-12 lg:col-span-8 space-y-6">
                                {/* AI Clinical Summary */}
                                <Card className="bg-blue-50/50 border-blue-100">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <div className="p-1.5 bg-blue-100 rounded-lg">
                                                <Brain size={20} className="text-blue-600" />
                                            </div>
                                            <h2 className="text-lg font-bold text-gray-900">AI Clinical Summary</h2>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs text-blue-600 font-medium bg-blue-100 px-2 py-1 rounded-full">
                                                AI Generated
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                Updated Feb 5, 2026
                                            </span>
                                            <Button variant="ghost" size="sm" leftIcon={<Edit3 size={14} />} className="text-blue-600 hover:text-blue-700 hover:bg-blue-100">
                                                Edit
                                            </Button>
                                        </div>
                                    </div>
                                    <div className="prose prose-sm max-w-none text-gray-700 space-y-4">
                                        <p>
                                            <strong>History:</strong> 67-year-old female presents with progressive neurogenic claudication symptoms present for 8 months. She reports bilateral leg pain (L{'>'}R) and heaviness with walking more than 2 blocks or standing {'>'}10 minutes. Symptoms are relieved by sitting or leaning forward (shopping cart sign). No bowel/bladder dysfunction.
                                        </p>
                                        <p>
                                            <strong>interventions:</strong> Conservative management has included a 12-week course of physical therapy with minimal relief, and two epidural steroid injections at L4-5. The first ESI provided 50% relief for 3 weeks; the second provided minimal relief. She is currently taking Gabapentin 300mg TID and Naproxen with limited efficacy.
                                        </p>
                                        <p>
                                            <strong>Assessment:</strong> MRI demonstrates moderate-to-severe central stenosis at L4-5 (AP diameter 7mm) secondary to ligamentum flavum hypertrophy and facet arthropathy. There is also mild foraminal narrowing. Clinical picture is consistent with L4-5 spinal stenosis with neurogenic claudication refractory to conservative care.
                                        </p>
                                    </div>
                                </Card>

                                {/* Discrete Symptom List */}
                                <Card title="Active Problems & Symptoms"
                                    headerActions={<Button variant="ghost" size="sm">Add New</Button>}
                                >
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {[
                                            { label: 'L4-5 Central Stenosis', type: 'Imaging', color: 'blue' },
                                            { label: 'Left L5 Radiculopathy', type: 'Exam', color: 'red' },
                                            { label: 'Neurogenic Claudication', type: 'History', color: 'amber' },
                                            { label: 'Mechanical LBP', type: 'History', color: 'gray' },
                                            { label: 'Bilateral Leg Pain', type: 'Symptom', color: 'orange' },
                                        ].map((symptom, i) => (
                                            <div key={i} className={`flex items-center gap-2 pl-3 pr-2 py-1.5 rounded-full border bg-white ${symptom.color === 'blue' ? 'border-blue-200 text-blue-700' :
                                                symptom.color === 'red' ? 'border-red-200 text-red-700' :
                                                    symptom.color === 'amber' ? 'border-amber-200 text-amber-700' :
                                                        symptom.color === 'orange' ? 'border-orange-200 text-orange-700' :
                                                            'border-gray-200 text-gray-700'
                                                }`}>
                                                <span className="text-sm font-medium">{symptom.label}</span>
                                                <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-full ${symptom.color === 'blue' ? 'bg-blue-100' :
                                                    symptom.color === 'red' ? 'bg-red-100' :
                                                        symptom.color === 'amber' ? 'bg-amber-100' :
                                                            symptom.color === 'orange' ? 'bg-orange-100' :
                                                                'bg-gray-100'
                                                    }`}>
                                                    {symptom.type}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>

                            {/* Right Column - Body Map */}
                            <div className="col-span-12 lg:col-span-4">
                                <Card title="Patient Reported Pain" className="h-full">
                                    <div className="mt-4 flex flex-col items-center h-full">
                                        <BodyMap
                                            painRegions={['low-back', 'left-leg-upper', 'left-leg-lower', 'right-leg-upper']}
                                            interactive={false}
                                        />
                                        <div className="mt-6 w-full space-y-2">
                                            <div className="flex items-center gap-2 text-sm">
                                                <div className="w-3 h-3 rounded-full bg-red-500" />
                                                <span className="text-gray-600">Primary Pain (7/10)</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <div className="w-3 h-3 rounded-full bg-orange-400" />
                                                <span className="text-gray-600">Radiating Pain (6/10)</span>
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>
                )}

                {/* SYMPTOMS TAB */}
                {activeTab === 'symptoms' && (
                    <div className="space-y-6">
                        <Card title="Symptom Inventory">
                            <DataTable
                                keyExtractor={(item) => item.name}
                                columns={[
                                    { header: 'Symptom', key: 'name' },
                                    {
                                        header: 'Severity', key: 'severity', render: (item) => (
                                            <Badge status={item.severity === 'severe' ? 'urgent' : item.severity === 'moderate' ? 'moderate' : 'routine'}>
                                                {item.severity}
                                            </Badge>
                                        )
                                    },
                                    { header: 'Frequency', key: 'frequency' },
                                    { header: 'Duration', key: 'duration' },
                                    { header: 'Aggravating', key: 'aggravatingFactors', render: (item) => item.aggravatingFactors.join(', ') },
                                    { header: 'Alleviating', key: 'relievingFactors', render: (item) => item.relievingFactors.join(', ') },
                                ]}
                                data={patient.symptoms}
                            />
                        </Card>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Card title="Neurological Examination">
                                <div className="space-y-4 pt-2">
                                    {patient.neuroFindings.map((finding, i) => (
                                        <div key={i} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                                            <div className={`mt-1 w-2 h-2 rounded-full ${finding.severity === 'normal' ? 'bg-green-500' : 'bg-red-500'
                                                }`} />
                                            <div>
                                                <div className="font-medium text-gray-900">{finding.location}</div>
                                                <div className="text-sm text-gray-600">
                                                    <span className="capitalize font-medium text-gray-700">{finding.type}:</span> {finding.finding}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            <Card title="Red Flag Screening">
                                <div className="p-4 bg-green-50 border border-green-100 rounded-lg flex items-start gap-3">
                                    <div className="p-1.5 bg-green-100 rounded-full text-green-700 mt-0.5">
                                        <ClipboardList size={18} />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-green-900">No Red Flags Identified</h4>
                                        <p className="text-sm text-green-700 mt-1">
                                            Patient denies bowel/bladder dysfunction, saddle anesthesia, recent fevers, significant weight loss, or history of cancer.
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

                {/* IMAGING TAB */}
                {activeTab === 'imaging' && (
                    <div className="space-y-4">
                        {patient.imagingStudies.map((study) => (
                            <Card key={study.id} className="overflow-hidden">
                                <div className="flex items-start justify-between">
                                    <div className="flex gap-4">
                                        <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0 text-slate-400">
                                            <Image size={32} />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">
                                                {study.modality} {study.bodyRegion}
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                {format(parseISO(study.date), 'MMM d, yyyy')} • {study.facility}
                                            </p>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {study.keyFindings.slice(0, 3).map((finding, i) => (
                                                    <div key={i} className="px-2.5 py-1 bg-yellow-50 text-yellow-800 text-sm font-medium rounded-md border border-yellow-100">
                                                        {finding}
                                                    </div>
                                                ))}
                                                {study.keyFindings.length > 3 && (
                                                    <span className="text-xs text-gray-500 self-center">
                                                        +{study.keyFindings.length - 3} more
                                                    </span>
                                                )}
                                            </div>

                                            <p className="mt-3 text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                                <span className="font-semibold">Impression:</span> {study.findingsSummary}
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="outline">Open Viewer</Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {/* JOURNAL TAB */}
                {activeTab === 'journal' && (
                    <div className="space-y-6">
                        <Card title="Pain & Function Trends" subtitle="Patient logged entries (Last 60 days)">
                            <div className="h-80 w-full mt-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={journalData.entries} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                        <XAxis
                                            dataKey="date"
                                            tickFormatter={(val: string) => format(parseISO(val), 'MMM d')}
                                            tick={{ fontSize: 10 }}
                                            tickLine={false}
                                        />
                                        <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} tickLine={false} />
                                        <Tooltip
                                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                            labelFormatter={(val) => format(parseISO(val as string), 'MMMM d, yyyy')}
                                        />
                                        <ReferenceLine y={5} stroke="#e5e7eb" strokeDasharray="3 3" />
                                        <Line type="monotone" dataKey="backPain" stroke="#2563eb" strokeWidth={2} name="Back Pain" dot={false} />
                                        <Line type="monotone" dataKey="legPain" stroke="#ef4444" strokeWidth={2} name="Leg Pain" dot={false} />
                                        <Line type="monotone" dataKey="functionalScore" stroke="#10b981" strokeWidth={2} name="Function" dot={false} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex justify-center gap-6 mt-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-blue-600 rounded-full" />
                                    <span className="text-sm text-gray-600">Back Pain</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                                    <span className="text-sm text-gray-600">Leg Pain</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                                    <span className="text-sm text-gray-600">Function Score</span>
                                </div>
                            </div>
                        </Card>

                        <Card title="Recent Entries" subtitle="Last 45 entries logged">
                            <div className="space-y-4">
                                {journalData.entries.slice(0, 5).map((entry, i) => (
                                    <div key={i} className="flex gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                        <div className="flex-shrink-0 w-16 text-center">
                                            <div className="text-xs font-bold text-gray-400 uppercase">{format(parseISO(entry.date), 'MMM')}</div>
                                            <div className="text-xl font-bold text-gray-900">{format(parseISO(entry.date), 'dd')}</div>
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-4 mb-2">
                                                <Badge status={entry.backPain > 6 ? 'urgent' : 'moderate'}>Back: {entry.backPain}/10</Badge>
                                                <Badge status={entry.legPain > 6 ? 'urgent' : 'moderate'}>Leg: {entry.legPain}/10</Badge>
                                            </div>
                                            <p className="text-gray-600 line-clamp-2 md:line-clamp-none">
                                                "{entry.journalEntry}"
                                            </p>
                                        </div>
                                    </div>
                                ))}
                                <Button variant="outline" className="w-full">View All Entries</Button>
                            </div>
                        </Card>
                    </div>
                )}

                {/* NOTES TAB */}
                {activeTab === 'notes' && (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center mb-4">
                            <div className="relative w-64">
                                <input
                                    type="text"
                                    placeholder="Search notes..."
                                    className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-teal-500"
                                />
                                <div className="absolute left-3 top-2.5 text-gray-400">
                                    {/* Search Icon Placeholder */}
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                                </div>
                            </div>
                            <Button leftIcon={<FileText size={16} />}>Create Clinical Note</Button>
                        </div>

                        {[
                            { date: '2026-01-22', title: 'Follow-up Visit', provider: 'Dr. Torres', type: 'Clinical Note', status: 'Signed' },
                            { date: '2025-11-15', title: 'Initial Consultation', provider: 'Dr. Torres', type: 'Consultation', status: 'Signed' },
                            { date: '2025-10-01', title: 'Referral Letter', provider: 'Dr. Nguyen (PCP)', type: 'External', status: 'Received' },
                        ].map((note, i) => (
                            <Card key={i} className="hover:border-teal-400 cursor-pointer transition-colors group">
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <div className="p-3 bg-gray-100 rounded-lg group-hover:bg-teal-50 transition-colors">
                                            <FileText className="text-gray-600 group-hover:text-teal-600" size={24} />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{note.title}</h3>
                                            <p className="text-sm text-gray-500">
                                                {format(parseISO(note.date), 'MMMM d, yyyy')} • {note.provider}
                                            </p>
                                            <p className="mt-2 text-sm text-gray-600 line-clamp-1">
                                                Patient returns for follow-up of lumbar stenosis. Symptoms stable but persistent...
                                            </p>
                                        </div>
                                    </div>
                                    <Badge status={note.status === 'Signed' ? 'routine' : 'neutral'}>{note.status}</Badge>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}

                {/* MEDICATIONS TAB */}
                {activeTab === 'medications' && (
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Pill size={20} className="text-teal-600" />
                                Active Medications
                            </h3>
                            <Card className="overflow-hidden p-0">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 font-medium">
                                        <tr>
                                            <th className="px-6 py-3">Medication</th>
                                            <th className="px-6 py-3">Dosage</th>
                                            <th className="px-6 py-3">Start Date</th>
                                            <th className="px-6 py-3">Prescriber</th>
                                            <th className="px-6 py-3">Pt Efficacy</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        <tr>
                                            <td className="px-6 py-4 font-medium text-gray-900">Gabapentin</td>
                                            <td className="px-6 py-4 text-gray-600">300mg TID</td>
                                            <td className="px-6 py-4 text-gray-500">Oct 2024</td>
                                            <td className="px-6 py-4 text-gray-600">Dr. Palmer</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1 text-amber-500">
                                                    ⭐⭐ <span className="text-xs text-gray-500 ml-1">"Minimal"</span>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4 font-medium text-gray-900">Naproxen</td>
                                            <td className="px-6 py-4 text-gray-600">500mg PRN</td>
                                            <td className="px-6 py-4 text-gray-500">Aug 2024</td>
                                            <td className="px-6 py-4 text-gray-600">Dr. Palmer</td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-1 text-yellow-500">
                                                    ⭐⭐⭐ <span className="text-xs text-gray-500 ml-1">"Takes edge off"</span>
                                                </div>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="px-6 py-4 font-medium text-gray-900">Omeprazole</td>
                                            <td className="px-6 py-4 text-gray-600">20mg Daily</td>
                                            <td className="px-6 py-4 text-gray-500">Sep 2024</td>
                                            <td className="px-6 py-4 text-gray-600">GI Protection</td>
                                            <td className="px-6 py-4 text-gray-400">
                                                -
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </Card>
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <History size={20} className="text-gray-400" />
                                Past Medications
                            </h3>
                            <Card className="overflow-hidden p-0 opacity-75">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 font-medium">
                                        <tr>
                                            <th className="px-6 py-3">Medication</th>
                                            <th className="px-6 py-3">Dosage</th>
                                            <th className="px-6 py-3">Stop Date</th>
                                            <th className="px-6 py-3">Reason for Stopping</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        <tr>
                                            <td className="px-6 py-4 font-medium text-gray-700">Cyclobenzaprine</td>
                                            <td className="px-6 py-4 text-gray-600">10mg QHS</td>
                                            <td className="px-6 py-4 text-gray-500">Dec 2024</td>
                                            <td className="px-6 py-4 text-gray-600">Too sedating, groggy in morning</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </Card>
                        </div>
                    </div>
                )}

                {/* DOCUMENTS TAB */}
                {activeTab === 'documents' && (
                    <div className="space-y-6">
                        <Card title="Patient Documents"
                            headerActions={<Button variant="outline" size="sm" leftIcon={<FileText size={16} />}>Upload Document</Button>}
                        >
                            <div className="divide-y divide-gray-100">
                                {[
                                    { name: 'MRI Lumbar Spine Report.pdf', type: 'Imaging Report', date: '2026-01-15', size: '2.4 MB' },
                                    { name: 'Referral Letter - Dr. Nguyen.pdf', type: 'Referral', date: '2026-01-10', size: '156 KB' },
                                    { name: 'Patient Intake Forms.pdf', type: 'Administrative', date: '2026-01-22', size: '845 KB' },
                                    { name: 'Insurance Card Front.jpg', type: 'Insurance', date: '2026-01-22', size: '1.2 MB' },
                                    { name: 'Prior Authorization Approval.pdf', type: 'Insurance', date: '2026-01-20', size: '120 KB' },
                                ].map((doc, i) => (
                                    <div key={i} className="py-4 flex items-center justify-between hover:bg-gray-50 -mx-4 px-4 transition-colors cursor-pointer group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-gray-100 rounded-lg text-gray-500 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                                                <FileText size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-gray-900">{doc.name}</h4>
                                                <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                                                    <span className="bg-gray-100 px-2 py-0.5 rounded-full">{doc.type}</span>
                                                    <span>•</span>
                                                    <span>{format(parseISO(doc.date), 'MMM d, yyyy')}</span>
                                                    <span>•</span>
                                                    <span>{doc.size}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100">
                                            Download
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}
