import { useState, useMemo } from 'react';
import {
    Calendar,
    Phone,
    ChevronRight,
    AlertTriangle,
    X,
    Clock,
    FileText,
    User,
    Building,
    Stethoscope,
    ArrowUpDown,
    UserPlus,
    MessageCircle,
    Flag,
    PauseCircle,
} from 'lucide-react';
import {
    Badge,
    Card,
    Tabs,
    SearchInput,
    SurgicalLikelihoodGauge,
    BodyMap,
    TimelineEvent,
    Button,
} from '../../shared/components';
import { referrals, type Referral } from '../../data/referrals';
import { patients, type Patient } from '../../data/patients';
import { assessments, type Assessment } from '../../data/assessments';

// Helper to get relative time
function getTimeAgo(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date('2026-02-07T12:00:00');
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return '1 week ago';
    return `${Math.floor(diffDays / 7)} weeks ago`;
}

// Map referral data to display the 8 referrals as specified
function mapReferralForDisplay(ref: Referral) {
    return {
        ...ref,
        timeAgo: getTimeAgo(ref.receivedDate),
        referredByDisplay: ref.referredBy.name === 'Self-Referral'
            ? 'Self-referral'
            : `${ref.referredBy.name} (${ref.referredBy.specialty})`,
    };
}

type SortOption = 'urgency' | 'date' | 'surgical';

export function ReferralQueue() {
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<SortOption>('urgency');
    const [selectedReferral, setSelectedReferral] = useState<Referral | null>(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    // Tab configuration with counts
    const tabs = useMemo(() => {
        const newCount = referrals.filter(r => r.status === 'new').length;
        const inReviewCount = referrals.filter(r => r.status === 'in_review').length;
        const scheduledCount = referrals.filter(r => r.status === 'scheduled').length;
        const completedCount = referrals.filter(r => r.status === 'completed').length;

        return [
            { id: 'all', label: 'All', count: referrals.length },
            { id: 'new', label: 'New', count: newCount },
            { id: 'in_review', label: 'In Review', count: inReviewCount },
            { id: 'scheduled', label: 'Scheduled', count: scheduledCount },
            { id: 'completed', label: 'Completed', count: completedCount },
        ];
    }, []);

    // Filter and sort referrals
    const filteredReferrals = useMemo(() => {
        let result = referrals.map(mapReferralForDisplay);

        // Filter by status
        if (activeTab !== 'all') {
            result = result.filter(r => r.status === activeTab);
        }

        // Filter by search query
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(r =>
                r.patient.name.toLowerCase().includes(q) ||
                r.chiefComplaint.toLowerCase().includes(q) ||
                r.referredByDisplay.toLowerCase().includes(q)
            );
        }

        // Sort
        result.sort((a, b) => {
            switch (sortBy) {
                case 'urgency': {
                    const urgencyOrder = { urgent: 0, soon: 1, routine: 2 };
                    return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
                }
                case 'date':
                    return new Date(b.receivedDate).getTime() - new Date(a.receivedDate).getTime();
                case 'surgical':
                    return b.surgicalLikelihood - a.surgicalLikelihood;
                default:
                    return 0;
            }
        });

        return result;
    }, [activeTab, searchQuery, sortBy]);

    // Get urgency color for left bar
    const getUrgencyColor = (urgency: string) => {
        switch (urgency) {
            case 'urgent': return 'bg-red-500';
            case 'soon': return 'bg-amber-500';
            case 'routine': return 'bg-green-500';
            default: return 'bg-gray-400';
        }
    };

    // Get badge status for urgency
    const getUrgencyBadgeStatus = (urgency: string): 'urgent' | 'moderate' | 'routine' => {
        switch (urgency) {
            case 'urgent': return 'urgent';
            case 'soon': return 'moderate';
            default: return 'routine';
        }
    };

    // Get status badge
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'new':
                return <Badge status="info" size="sm">New</Badge>;
            case 'in_review':
                return <Badge status="moderate" size="sm">In Review</Badge>;
            case 'scheduled':
                return <Badge status="routine" size="sm">Scheduled</Badge>;
            case 'completed':
                return <Badge status="neutral" size="sm">Completed</Badge>;
            default:
                return null;
        }
    };

    // Open detail panel
    const openDetailPanel = (referral: Referral) => {
        setSelectedReferral(referral);
        setIsPanelOpen(true);
    };

    // Close detail panel
    const closeDetailPanel = () => {
        setIsPanelOpen(false);
        setTimeout(() => setSelectedReferral(null), 300);
    };

    // Find related patient and assessment for detail panel
    const getPatientData = (referral: Referral): Patient | undefined => {
        // Try to match by name
        return patients.find(p =>
            `${p.firstName} ${p.lastName}`.toLowerCase() === referral.patient.name.toLowerCase()
        );
    };

    const getAssessmentData = (patient?: Patient): Assessment | undefined => {
        if (!patient) return undefined;
        return assessments.find(a => a.patientId === patient.id);
    };

    return (
        <div className="relative">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Incoming Referrals</h1>
                <p className="text-gray-500 mt-1">Review and triage incoming patient referrals</p>
            </div>

            {/* Filter Row */}
            <div className="mb-6 space-y-4">
                {/* Tabs */}
                <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

                {/* Search and Sort */}
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1 max-w-md">
                        <SearchInput
                            placeholder="Search patients, complaints, sources..."
                            value={searchQuery}
                            onChange={setSearchQuery}
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <ArrowUpDown size={16} className="text-gray-400" />
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        >
                            <option value="urgency">Sort by Urgency</option>
                            <option value="date">Sort by Date</option>
                            <option value="surgical">Sort by Surgical Likelihood</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Referral Cards */}
            <div className="space-y-4">
                {filteredReferrals.map((referral) => (
                    <Card key={referral.id} className="overflow-hidden hover:shadow-md transition-shadow">
                        <div className="flex">
                            {/* Urgency Color Bar */}
                            <div className={`w-1.5 ${getUrgencyColor(referral.urgency)} flex-shrink-0`} />

                            {/* Card Content Wrapper - Split into Left (Info) and Right (Gauge) */}
                            <div className="flex flex-1 p-4 gap-4">

                                {/* Left Column: Patient Info & Actions */}
                                <div className="flex-1 min-w-0">
                                    {/* Top Row: Patient Info */}
                                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-3">
                                            <h3 className="font-semibold text-gray-900 text-lg">
                                                {referral.patient.name}
                                            </h3>
                                            <span className="text-gray-500 text-sm">
                                                {referral.patient.age}{referral.patient.gender}
                                            </span>
                                            <Badge status={getUrgencyBadgeStatus(referral.urgency)} size="sm">
                                                {referral.urgency === 'urgent' ? 'RED FLAG' :
                                                    referral.urgency === 'soon' ? 'Urgent' : 'Routine'}
                                            </Badge>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            {getStatusBadge(referral.status)}
                                        </div>
                                    </div>

                                    {/* Referral Source and Time */}
                                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <User size={14} />
                                            Referred by: {referral.referredByDisplay}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={14} />
                                            Received: {referral.timeAgo}
                                        </span>
                                    </div>

                                    {/* Chief Complaint */}
                                    <p className="text-gray-700 mb-3 line-clamp-2">
                                        {referral.chiefComplaint}
                                    </p>

                                    {/* Key Findings */}
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {referral.keyFindings.slice(0, 3).map((finding, i) => (
                                            <span
                                                key={i}
                                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                                            >
                                                {finding}
                                            </span>
                                        ))}
                                        {referral.keyFindings.length > 3 && (
                                            <span className="px-2 py-1 text-gray-400 text-xs">
                                                +{referral.keyFindings.length - 3} more
                                            </span>
                                        )}
                                    </div>

                                    {/* Red Flags */}
                                    {referral.redFlags.length > 0 && (
                                        <div className="mb-3">
                                            {referral.redFlags.slice(0, 2).map((flag, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-center gap-1 text-red-600 text-sm font-medium"
                                                >
                                                    <AlertTriangle size={14} />
                                                    {flag}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-100 mt-auto">
                                        {referral.status !== 'scheduled' && referral.status !== 'completed' && (
                                            <Button variant="outline" size="sm">
                                                <Calendar size={14} className="mr-1" />
                                                Schedule
                                            </Button>
                                        )}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => openDetailPanel(referral)}
                                        >
                                            <FileText size={14} className="mr-1" />
                                            Review Full Assessment
                                            <ChevronRight size={14} className="ml-1" />
                                        </Button>
                                        <Button variant="ghost" size="sm">
                                            <Phone size={14} className="mr-1" />
                                            Contact
                                        </Button>
                                    </div>
                                </div>

                                {/* Right Column: Surgical Likelihood Gauge */}
                                <div className="flex flex-col items-center justify-center border-l border-gray-100 pl-4 min-w-[100px]">
                                    <SurgicalLikelihoodGauge
                                        score={referral.surgicalLikelihood}
                                        size="sm"
                                        showDisclaimer={false}
                                    />
                                    {/* Additional spacing or text if needed, but the gauge component has the label */}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}

                {filteredReferrals.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        <p>No referrals match your current filters.</p>
                    </div>
                )}
            </div>

            {/* Detail Panel Overlay */}
            {isPanelOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 transition-opacity"
                    onClick={closeDetailPanel}
                />
            )}

            {/* Detail Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-full md:w-1/2 lg:w-2/5 bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-hidden ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {selectedReferral && (
                    <DetailPanel
                        referral={selectedReferral}
                        patient={getPatientData(selectedReferral)}
                        assessment={getAssessmentData(getPatientData(selectedReferral))}
                        onClose={closeDetailPanel}
                    />
                )}
            </div>
        </div>
    );
}

// Detail Panel Component
interface DetailPanelProps {
    referral: Referral;
    patient?: Patient;
    assessment?: Assessment;
    onClose: () => void;
}

function DetailPanel({ referral, patient, assessment, onClose }: DetailPanelProps) {
    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">{referral.patient.name}</h2>
                    <p className="text-sm text-gray-500">
                        {referral.patient.age}{referral.patient.gender} • {referral.patient.insurance}
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                    <X size={20} />
                </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Demographics */}
                <section>
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <User size={18} />
                        Patient Information
                    </h3>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                            <span className="text-gray-500">Date of Birth:</span>
                            <p className="font-medium">{referral.patient.dob}</p>
                        </div>
                        <div>
                            <span className="text-gray-500">Phone:</span>
                            <p className="font-medium">{referral.patient.phone}</p>
                        </div>
                        <div>
                            <span className="text-gray-500">Insurance:</span>
                            <p className="font-medium">{referral.patient.insurance}</p>
                        </div>
                        <div>
                            <span className="text-gray-500">Referred Date:</span>
                            <p className="font-medium">{referral.receivedDate}</p>
                        </div>
                    </div>
                </section>

                {/* Referring Provider */}
                <section>
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Building size={18} />
                        Referring Provider
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4 text-sm">
                        <p className="font-medium">{referral.referredBy.name}</p>
                        <p className="text-gray-600">{referral.referredBy.specialty}</p>
                        <p className="text-gray-600">{referral.referredBy.practice}</p>
                        {referral.referredBy.phone && (
                            <p className="text-gray-500 mt-2">
                                <Phone size={12} className="inline mr-1" />
                                {referral.referredBy.phone}
                            </p>
                        )}
                    </div>
                </section>

                {/* Clinical Summary */}
                <section>
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Stethoscope size={18} />
                        AI Clinical Summary
                    </h3>
                    <div className="prose prose-sm max-w-none">
                        {assessment ? (
                            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                {assessment.clinicalSummary}
                            </p>
                        ) : (
                            <p className="text-gray-700 leading-relaxed">
                                {referral.clinicalSummary}
                            </p>
                        )}
                    </div>
                </section>

                {/* Key Findings */}
                <section>
                    <h3 className="font-semibold text-gray-800 mb-3">Key Findings</h3>
                    <ul className="space-y-2">
                        {referral.keyFindings.map((finding, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <span className="w-1.5 h-1.5 mt-2 rounded-full bg-teal-500 flex-shrink-0" />
                                {finding}
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Red Flags */}
                {referral.redFlags.length > 0 && (
                    <section className="bg-red-50 rounded-lg p-4 border border-red-200">
                        <h3 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                            <AlertTriangle size={18} />
                            Red Flag Indicators
                        </h3>
                        <ul className="space-y-2">
                            {referral.redFlags.map((flag, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-red-700 font-medium">
                                    <AlertTriangle size={14} className="mt-0.5 flex-shrink-0" />
                                    {flag}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Body Map - Symptom Visualization */}
                {patient && (
                    <section>
                        <h3 className="font-semibold text-gray-800 mb-3">Symptom Inventory</h3>
                        <div className="flex justify-center">
                            <BodyMap
                                painRegions={patient.painScores.map(p => p.location.toLowerCase().replace(' ', '-'))}
                                numbnessRegions={patient.neuroFindings
                                    .filter(n => n.type === 'sensory' && n.severity === 'diminished')
                                    .map(n => n.location.toLowerCase())}
                                weaknessRegions={patient.neuroFindings
                                    .filter(n => n.type === 'motor' && n.severity === 'diminished')
                                    .map(n => n.location.toLowerCase())}
                                interactive={false}
                                className="max-w-[200px]"
                            />
                        </div>
                    </section>
                )}

                {/* Imaging Findings */}
                {patient && patient.imagingStudies.length > 0 && (
                    <section>
                        <h3 className="font-semibold text-gray-800 mb-3">Imaging Findings</h3>
                        {patient.imagingStudies.map((study, i) => (
                            <div key={i} className="bg-gray-50 rounded-lg p-4 mb-3">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium text-gray-800">
                                        {study.modality} - {study.bodyRegion}
                                    </span>
                                    <span className="text-xs text-gray-500">{study.date}</span>
                                </div>
                                <p className="text-sm text-gray-700">{study.findingsSummary}</p>
                                <ul className="mt-2 space-y-1">
                                    {study.keyFindings.slice(0, 4).map((finding, j) => (
                                        <li key={j} className="text-xs text-gray-600 flex items-start gap-1">
                                            <span>•</span>
                                            {finding}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </section>
                )}

                {/* Treatment Timeline */}
                {patient && patient.treatments.length > 0 && (
                    <section>
                        <h3 className="font-semibold text-gray-800 mb-3">Treatment Timeline</h3>
                        <div className="space-y-0">
                            {patient.treatments.map((treatment, i) => (
                                <TimelineEvent
                                    key={i}
                                    type={treatment.type === 'injection' ? 'injection' :
                                        treatment.type === 'physical_therapy' ? 'therapy' :
                                            treatment.type === 'medication' ? 'medication' :
                                                treatment.type === 'surgery' ? 'surgery' : 'default'}
                                    title={treatment.name}
                                    description={`Response: ${treatment.response}${treatment.notes ? ` - ${treatment.notes}` : ''}`}
                                    timestamp={treatment.startDate}
                                    isLast={i === patient.treatments.length - 1}
                                />
                            ))}
                        </div>
                    </section>
                )}

                {/* Surgical Likelihood */}
                <section>
                    <h3 className="font-semibold text-gray-800 mb-3">Assessment Scores</h3>
                    <div className="flex justify-center">
                        <SurgicalLikelihoodGauge
                            score={referral.surgicalLikelihood}
                            size="md"
                            showDisclaimer={true}
                        />
                    </div>
                    {assessment && (
                        <p className="text-sm text-gray-600 mt-4">
                            {assessment.surgicalLikelihood.explanation}
                        </p>
                    )}
                </section>

                {/* Documents */}
                <section>
                    <h3 className="font-semibold text-gray-800 mb-3">Received Documents</h3>
                    <div className="space-y-2">
                        {referral.documents.map((doc, i) => (
                            <div
                                key={i}
                                className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg"
                            >
                                <span className="text-sm text-gray-700">{doc.name}</span>
                                <span className={`text-xs px-2 py-0.5 rounded ${doc.received
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-gray-200 text-gray-500'
                                    }`}>
                                    {doc.received ? 'Received' : 'Pending'}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Action Bar */}
            <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
                <div className="flex flex-wrap gap-2">
                    <Button variant="primary" size="sm" className="flex-1 sm:flex-none">
                        <Calendar size={14} className="mr-1" />
                        Schedule Consult
                    </Button>
                    <Button variant="outline" size="sm">
                        <UserPlus size={14} className="mr-1" />
                        Assign to PA/NP
                    </Button>
                    <Button variant="outline" size="sm">
                        <MessageCircle size={14} className="mr-1" />
                        Request Info
                    </Button>
                    <Button variant="ghost" size="sm">
                        <PauseCircle size={14} className="mr-1" />
                        Defer
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Flag size={14} className="mr-1" />
                        Flag
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default ReferralQueue;
