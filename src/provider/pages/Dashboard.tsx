import { useNavigate } from 'react-router-dom';
import {
    Calendar,
    Inbox,
    FileText,
    CheckCircle,
    ChevronLeft,
    ChevronRight,
    Clock,
    FileEdit,
    ClipboardList,
    Camera,
    BarChart3,
    MessageCircle,
    ArrowRight
} from 'lucide-react';
import { StatsCard, Card, Badge, Avatar, SurgicalLikelihoodGauge } from '../../shared/components';
import { todaySchedule, getMorningSlots, getAfternoonSlots, type ScheduleSlot } from '../../data/schedule';
import { referrals, type Referral } from '../../data/referrals';

// Dashboard-specific schedule data matching user requirements
const dashboardSchedule = [
    { time: '08:00', patientName: 'Maria Santos', patientId: 'pt-001', visitType: 'New Consult', complaint: 'Lumbar stenosis', urgency: 'surgical' as const },
    { time: '08:30', patientName: 'James Chen', patientId: 'pt-002', visitType: 'Follow-Up', complaint: 'C5-6 HNP, post-injection', urgency: 'moderate' as const },
    { time: '09:00', patientName: '', patientId: '', visitType: 'Open Slot', complaint: '', urgency: 'none' as const },
    { time: '09:30', patientName: 'Robert Johnson', patientId: 'pt-004', visitType: 'New Consult', complaint: 'Deg. scoliosis', urgency: 'complex' as const },
    { time: '10:00', patientName: 'Tom Murphy', patientId: 'pt-006', visitType: 'Post-Op 6wk', complaint: 'L4-5 laminectomy', urgency: 'routine' as const },
    { time: '10:30', patientName: 'Patricia Lee', patientId: 'pt-007', visitType: 'Post-Op 3mo', complaint: 'ACDF C5-6', urgency: 'routine' as const },
    { time: '11:00', patientName: 'Sarah Williams', patientId: 'pt-003', visitType: 'Urgent Add-On', complaint: 'Acute disc herniation', urgency: 'urgent' as const },
    { time: '11:30', patientName: 'Angela Martinez', patientId: 'pt-008', visitType: 'Follow-Up', complaint: 'Chronic LBP', urgency: 'moderate' as const },
];

const afternoonSchedule = [
    { time: '13:00', patientName: 'David Park', patientId: 'pt-009', visitType: 'New Consult', complaint: 'Cervical radiculopathy', urgency: 'moderate' as const },
    { time: '13:30', patientName: 'Barbara White', patientId: 'pt-010', visitType: 'Follow-Up', complaint: 'Lumbar fusion consideration', urgency: 'moderate' as const },
    { time: '14:00', patientName: 'Emily Davis', patientId: 'pt-005', visitType: 'Urgent Consult', complaint: 'Cervical myelopathy', urgency: 'redflag' as const },
    { time: '14:30', patientName: 'Michael Brown', patientId: 'pt-011', visitType: 'Post-Op 1yr', complaint: 'L5-S1 TLIF outcomes', urgency: 'routine' as const },
];

// Dashboard referrals (top 5 new/urgent)
const dashboardReferrals = [
    { id: 'ref-001', patientName: 'David Martinez', age: 48, gender: 'M', referredBy: 'Dr. Lisa Wong', diagnosis: 'Cauda equina syndrome symptoms', urgency: 'urgent' as const, surgicalLikelihood: 95, timeAgo: '2 hours ago' },
    { id: 'ref-002', patientName: 'Catherine Park', age: 61, gender: 'F', referredBy: 'Dr. James Rothman', diagnosis: 'Cervical myelopathy - rapid progression', urgency: 'urgent' as const, surgicalLikelihood: 90, timeAgo: '1 day ago' },
    { id: 'ref-003', patientName: 'Thomas Wright', age: 68, gender: 'M', referredBy: 'Dr. Steven Park', diagnosis: 'Lumbar stenosis, failed conservative tx', urgency: 'soon' as const, surgicalLikelihood: 75, timeAgo: '4 days ago' },
    { id: 'ref-004', patientName: 'Angela Rodriguez', age: 41, gender: 'F', referredBy: 'Dr. Robert Kim', diagnosis: 'L5-S1 disc herniation', urgency: 'soon' as const, surgicalLikelihood: 60, timeAgo: '6 days ago' },
    { id: 'ref-006', patientName: 'Jennifer Lee', age: 36, gender: 'F', referredBy: 'Dr. Amanda Foster', diagnosis: 'Grade 1 spondylolisthesis', urgency: 'routine' as const, surgicalLikelihood: 25, timeAgo: '2 weeks ago' },
];

// Task center items
const tasks = [
    { id: 't1', icon: 'note', text: 'Unsigned note: Tom Murphy post-op', time: '2hr ago', type: 'note' },
    { id: 't2', icon: 'note', text: 'Unsigned note: James Chen follow-up', time: '4hr ago', type: 'note' },
    { id: 't3', icon: 'auth', text: 'Prior auth deadline: Maria Santos', time: 'Due tomorrow', type: 'warning' },
    { id: 't4', icon: 'photo', text: 'Wound photo review: Patricia Lee', time: 'New', type: 'new' },
    { id: 't5', icon: 'prom', text: 'PROM completed: Michael Brown 1yr', time: 'New', type: 'new' },
    { id: 't6', icon: 'message', text: 'Message from Sarah Williams', time: '1hr ago', type: 'message' },
    { id: 't7', icon: 'note', text: 'Unsigned note: Angela Martinez', time: 'Yesterday', type: 'note' },
];

type UrgencyType = 'surgical' | 'moderate' | 'routine' | 'urgent' | 'complex' | 'redflag' | 'none';

function getUrgencyBadge(urgency: UrgencyType) {
    switch (urgency) {
        case 'surgical':
            return <Badge status="urgent" size="sm">🔴 Surgical</Badge>;
        case 'urgent':
            return <Badge status="urgent" size="sm">🔴 Urgent</Badge>;
        case 'redflag':
            return <Badge status="urgent" size="sm">🔴 RED FLAG</Badge>;
        case 'complex':
            return <Badge status="urgent" size="sm">🔴 Complex</Badge>;
        case 'moderate':
            return <Badge status="moderate" size="sm">🟡 Moderate</Badge>;
        case 'routine':
            return <Badge status="routine" size="sm">🟢 Routine</Badge>;
        case 'none':
            return <span className="text-gray-400">—</span>;
        default:
            return null;
    }
}

function getVisitTypeBadge(visitType: string) {
    if (visitType === 'Open Slot') {
        return <span className="text-gray-400">—</span>;
    }

    let status: 'info' | 'neutral' | 'routine' | 'moderate' | 'urgent' = 'neutral';
    if (visitType.includes('New')) status = 'info';
    else if (visitType.includes('Post-Op')) status = 'routine';
    else if (visitType.includes('Urgent')) status = 'urgent';
    else if (visitType.includes('Follow-Up')) status = 'neutral';

    return <Badge status={status} size="sm">{visitType}</Badge>;
}

function getTaskIcon(icon: string) {
    switch (icon) {
        case 'note':
            return <FileEdit size={16} className="text-gray-500" />;
        case 'auth':
            return <ClipboardList size={16} className="text-amber-500" />;
        case 'photo':
            return <Camera size={16} className="text-blue-500" />;
        case 'prom':
            return <BarChart3 size={16} className="text-teal-500" />;
        case 'message':
            return <MessageCircle size={16} className="text-purple-500" />;
        default:
            return <FileText size={16} className="text-gray-500" />;
    }
}

export default function ProviderDashboard() {
    const navigate = useNavigate();
    const currentHour = 11; // 11:00 AM based on user spec

    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(':');
        const h = parseInt(hours);
        const ampm = h >= 12 ? 'PM' : 'AM';
        const displayHour = h > 12 ? h - 12 : h === 0 ? 12 : h;
        return `${displayHour}:${minutes}`;
    };

    const isCurrentSlot = (time: string) => {
        const [hours] = time.split(':');
        return parseInt(hours) === currentHour;
    };

    return (
        <div className="space-y-6">
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    value="12"
                    label="Today's Patients"
                    icon={<Calendar size={20} />}
                />
                <div className="relative">
                    <StatsCard
                        value="5"
                        label="New Referrals"
                        icon={<Inbox size={20} />}
                    />
                    <span className="absolute top-3 right-14 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
                </div>
                <StatsCard
                    value="3"
                    label="Unsigned Notes"
                    icon={<FileText size={20} className="text-amber-500" />}
                    className="border-amber-200"
                />
                <StatsCard
                    value="7"
                    label="Tasks"
                    icon={<CheckCircle size={20} className="text-blue-500" />}
                />
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">
                {/* Left Column - Daily Schedule */}
                <Card padding="none" className="overflow-hidden">
                    {/* Date Header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-slate-50 border-b border-gray-200">
                        <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors">
                            <ChevronLeft size={20} className="text-gray-600" />
                        </button>
                        <div className="flex items-center gap-2">
                            <Calendar size={18} className="text-teal-600" />
                            <span className="font-semibold text-gray-800">Wednesday, February 7, 2026</span>
                        </div>
                        <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors">
                            <ChevronRight size={20} className="text-gray-600" />
                        </button>
                    </div>

                    {/* AM Clinic Section */}
                    <div className="border-b border-gray-100">
                        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50">
                            <Clock size={16} className="text-blue-600" />
                            <span className="text-sm font-semibold text-blue-800">AM Clinic</span>
                            <span className="text-xs text-blue-600">8:00 - 12:00</span>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {dashboardSchedule.map((slot, index) => (
                                <div
                                    key={index}
                                    onClick={() => slot.patientId && navigate(`/provider/patients/${slot.patientId}`)}
                                    className={`relative flex items-center gap-4 px-4 py-3 transition-colors ${slot.patientId ? 'cursor-pointer hover:bg-gray-50' : ''
                                        } ${isCurrentSlot(slot.time) ? 'bg-green-50/50' : ''}`}
                                >
                                    {/* Current time indicator */}
                                    {isCurrentSlot(slot.time) && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>
                                    )}

                                    {/* Time */}
                                    <div className="w-12 text-sm font-medium text-gray-600">
                                        {formatTime(slot.time)}
                                    </div>

                                    {/* Patient */}
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        {slot.patientName ? (
                                            <>
                                                <Avatar name={slot.patientName} size="sm" />
                                                <span className="font-medium text-gray-900 truncate">
                                                    {slot.patientName}
                                                </span>
                                            </>
                                        ) : (
                                            <span className="text-gray-400">—</span>
                                        )}
                                    </div>

                                    {/* Visit Type */}
                                    <div className="hidden sm:block w-28">
                                        {getVisitTypeBadge(slot.visitType)}
                                    </div>

                                    {/* Complaint */}
                                    <div className="hidden md:block flex-1 text-sm text-gray-600 truncate max-w-[180px]">
                                        {slot.complaint || '—'}
                                    </div>

                                    {/* Urgency */}
                                    <div className="w-24 flex justify-end">
                                        {getUrgencyBadge(slot.urgency)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* PM Clinic Section */}
                    <div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-amber-50">
                            <Clock size={16} className="text-amber-600" />
                            <span className="text-sm font-semibold text-amber-800">PM Clinic</span>
                            <span className="text-xs text-amber-600">1:00 - 4:30</span>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {afternoonSchedule.map((slot, index) => (
                                <div
                                    key={index}
                                    onClick={() => slot.patientId && navigate(`/provider/patients/${slot.patientId}`)}
                                    className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
                                >
                                    {/* Time */}
                                    <div className="w-12 text-sm font-medium text-gray-600">
                                        {formatTime(slot.time)}
                                    </div>

                                    {/* Patient */}
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                        <Avatar name={slot.patientName} size="sm" />
                                        <span className="font-medium text-gray-900 truncate">
                                            {slot.patientName}
                                        </span>
                                    </div>

                                    {/* Visit Type */}
                                    <div className="hidden sm:block w-28">
                                        {getVisitTypeBadge(slot.visitType)}
                                    </div>

                                    {/* Complaint */}
                                    <div className="hidden md:block flex-1 text-sm text-gray-600 truncate max-w-[180px]">
                                        {slot.complaint}
                                    </div>

                                    {/* Urgency */}
                                    <div className="w-24 flex justify-end">
                                        {getUrgencyBadge(slot.urgency)}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Referral Queue */}
                    <Card padding="none">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <Inbox size={18} className="text-teal-600" />
                                <span className="font-semibold text-gray-900">New Referrals</span>
                                <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-semibold rounded-full">5</span>
                            </div>
                            <button
                                onClick={() => navigate('/provider/referrals')}
                                className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1"
                            >
                                View All <ArrowRight size={14} />
                            </button>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {dashboardReferrals.map((referral, index) => (
                                <div
                                    key={referral.id}
                                    className={`p-4 hover:bg-gray-50 transition-colors ${referral.urgency === 'urgent' ? 'border-l-4 border-l-red-500' : ''
                                        }`}
                                >
                                    <div className="flex gap-3">
                                        <Avatar name={referral.patientName} size="sm" />

                                        <div className="flex flex-1 min-w-0 gap-4">
                                            {/* Main Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-medium text-gray-900">{referral.patientName}</span>
                                                            <span className="text-xs text-gray-500">{referral.age}{referral.gender}</span>
                                                        </div>
                                                        <p className="text-xs text-gray-500">Referred by {referral.referredBy}</p>
                                                    </div>
                                                    <span className="text-xs text-gray-400 whitespace-nowrap ml-2">{referral.timeAgo}</span>
                                                </div>

                                                <p className="text-sm text-gray-700 mt-1 truncate">{referral.diagnosis}</p>

                                                <div className="flex flex-wrap items-center gap-3 mt-3">
                                                    {referral.urgency === 'urgent' ? (
                                                        <Badge status="urgent" size="sm">Urgent</Badge>
                                                    ) : referral.urgency === 'soon' ? (
                                                        <Badge status="moderate" size="sm">Soon</Badge>
                                                    ) : (
                                                        <Badge status="routine" size="sm">Routine</Badge>
                                                    )}

                                                    <div className="flex gap-2">
                                                        <button className="px-2 py-1 text-xs font-medium bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors">
                                                            Schedule
                                                        </button>
                                                        <button className="px-2 py-1 text-xs font-medium border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors">
                                                            Review
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Gauge Column */}
                                            <div className="flex flex-col items-center justify-center pl-2 border-l border-gray-100 min-w-[80px]">
                                                <div className="scale-75 origin-center">
                                                    <SurgicalLikelihoodGauge
                                                        score={referral.surgicalLikelihood}
                                                        size="sm" // 80px base size, scaled to 60px
                                                        showDisclaimer={false}
                                                        showLabel={true}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Task Center */}
                    <Card padding="none">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                            <div className="flex items-center gap-2">
                                <CheckCircle size={18} className="text-blue-600" />
                                <span className="font-semibold text-gray-900">Tasks & Notifications</span>
                                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">7</span>
                            </div>
                        </div>

                        <div className="divide-y divide-gray-100">
                            {tasks.map((task) => (
                                <div
                                    key={task.id}
                                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                                >
                                    <div className="flex-shrink-0">
                                        {getTaskIcon(task.icon)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm text-gray-800 truncate">{task.text}</p>
                                    </div>
                                    <span className={`text-xs flex-shrink-0 ${task.type === 'warning' ? 'text-amber-600 font-medium' :
                                        task.type === 'new' ? 'text-blue-600 font-medium' :
                                            'text-gray-400'
                                        }`}>
                                        {task.time}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
