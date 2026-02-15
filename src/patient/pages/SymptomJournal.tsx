import { useState, useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    ReferenceLine,
} from 'recharts';
import {
    Mic,
    ChevronDown,
    ChevronUp,
    Syringe,
    Dumbbell,
    Pill,
    Flame,
    Stethoscope,
    TrendingUp,
    TrendingDown,
    Minus,
    Calendar,
} from 'lucide-react';
import { Tabs } from '../../shared/components/Tabs';
import { Card } from '../../shared/components/Card';
import { PainScaleSlider } from '../../shared/components/PainScaleSlider';
import { TimelineEvent } from '../../shared/components/TimelineEvent';
import { Button } from '../../shared/components/Button';
import { journalData, treatmentEvents } from '../../data/journal';

// ============================================================================
// TODAY TAB
// ============================================================================

function TodayTab() {
    const [backPain, setBackPain] = useState(6);
    const [legPain, setLegPain] = useState(5);
    const [functionalLimit, setFunctionalLimit] = useState(4);
    const [symptoms, setSymptoms] = useState({
        stiffness: true,
        numbness: false,
        difficultyWalking: true,
        sleepDisruption: false,
        tingling: false,
        weakness: false,
    });
    const [mood, setMood] = useState<1 | 2 | 3 | 4 | 5>(3);
    const [journalText, setJournalText] = useState(
        "Had a tough morning getting out of bed. The stiffness seems worse in cold weather. Walked 2 blocks to the pharmacy and had to stop twice because of the leg cramping..."
    );
    const [eventExpanded, setEventExpanded] = useState(false);
    const [eventType, setEventType] = useState('');
    const [eventDate, setEventDate] = useState(format(new Date(), 'yyyy-MM-dd'));
    const [eventProvider, setEventProvider] = useState('');
    const [eventNotes, setEventNotes] = useState('');
    const [beforePain, setBeforePain] = useState(5);
    const [afterPain, setAfterPain] = useState(3);

    const moods = [
        { value: 1, emoji: '😫', label: 'Terrible' },
        { value: 2, emoji: '😟', label: 'Bad' },
        { value: 3, emoji: '😐', label: 'Okay' },
        { value: 4, emoji: '🙂', label: 'Good' },
        { value: 5, emoji: '😊', label: 'Great' },
    ];

    const symptomOptions = [
        { key: 'stiffness', label: 'Stiffness' },
        { key: 'numbness', label: 'Numbness' },
        { key: 'difficultyWalking', label: 'Difficulty Walking' },
        { key: 'sleepDisruption', label: 'Sleep Disruption' },
        { key: 'tingling', label: 'Tingling' },
        { key: 'weakness', label: 'Weakness' },
    ];

    const toggleSymptom = (key: string) => {
        setSymptoms((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
    };

    return (
        <div className="space-y-4">
            {/* Date Header */}
            <div className="flex items-center gap-2 text-gray-600">
                <Calendar size={18} />
                <span className="font-medium">{format(new Date(), 'EEEE, MMMM d, yyyy')}</span>
            </div>

            {/* Daily Check-In Card */}
            <Card title="Daily Check-In" subtitle="How are you feeling today?">
                <div className="space-y-6 pt-2">
                    {/* Back Pain */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Back Pain
                        </label>
                        <PainScaleSlider value={backPain} onChange={setBackPain} />
                    </div>

                    {/* Leg Pain */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Leg Pain
                        </label>
                        <PainScaleSlider value={legPain} onChange={setLegPain} />
                    </div>

                    {/* Functional Limitation */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Functional Limitation
                        </label>
                        <div className="space-y-2">
                            <div className="flex items-center justify-center gap-3">
                                <span className="text-2xl">💪</span>
                                <span className="text-5xl font-bold text-blue-600">{functionalLimit}</span>
                                <span className="text-2xl">🚶</span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={10}
                                value={functionalLimit}
                                onChange={(e) => setFunctionalLimit(parseInt(e.target.value))}
                                className="w-full h-3 rounded-full appearance-none cursor-pointer"
                                style={{
                                    background: `linear-gradient(to right, #22c55e 0%, #3b82f6 50%, #dc2626 100%)`,
                                }}
                            />
                            <div className="flex justify-between text-sm">
                                <span className="text-green-600 font-medium">No Limitation</span>
                                <span className="text-red-600 font-medium">Severe Limitation</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Symptom Checkboxes */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Symptoms Present Today
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {symptomOptions.map((opt) => (
                                <label
                                    key={opt.key}
                                    className={`flex items-center gap-2 p-3 border rounded-lg cursor-pointer transition-colors ${symptoms[opt.key as keyof typeof symptoms]
                                        ? 'bg-teal-50 border-teal-300'
                                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={symptoms[opt.key as keyof typeof symptoms]}
                                        onChange={() => toggleSymptom(opt.key)}
                                        className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                    />
                                    <span className="text-sm font-medium text-gray-700">{opt.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Overall Feeling - Mood Emoji Buttons */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                            Overall Feeling
                        </label>
                        <div className="flex justify-center gap-2">
                            {moods.map((m) => (
                                <button
                                    key={m.value}
                                    onClick={() => setMood(m.value as 1 | 2 | 3 | 4 | 5)}
                                    className={`flex flex-col items-center p-3 rounded-xl transition-all ${mood === m.value
                                        ? 'bg-teal-100 ring-2 ring-teal-500 scale-110'
                                        : 'bg-gray-100 hover:bg-gray-200'
                                        }`}
                                >
                                    <span className="text-3xl">{m.emoji}</span>
                                    <span className="text-xs mt-1 text-gray-600">{m.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Save Button */}
                    <Button variant="primary" className="w-full">
                        Save Check-In
                    </Button>
                </div>
            </Card>

            {/* Journal Entry Card */}
            <Card title="Journal Entry" subtitle="Write about your day">
                <div className="space-y-3 pt-2">
                    <div className="relative">
                        <textarea
                            value={journalText}
                            onChange={(e) => setJournalText(e.target.value)}
                            rows={5}
                            className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder="How are you feeling today? What activities have you been able to do?"
                        />
                        <button
                            className="absolute bottom-3 right-3 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                            title="Voice input (coming soon)"
                        >
                            <Mic size={18} className="text-gray-600" />
                        </button>
                    </div>
                </div>
            </Card>

            {/* Log Treatment Event - Collapsible */}
            <Card>
                <button
                    onClick={() => setEventExpanded(!eventExpanded)}
                    className="w-full flex items-center justify-between py-2"
                >
                    <span className="font-semibold text-gray-900">Log Treatment Event</span>
                    {eventExpanded ? (
                        <ChevronUp size={20} className="text-gray-500" />
                    ) : (
                        <ChevronDown size={20} className="text-gray-500" />
                    )}
                </button>

                {eventExpanded && (
                    <div className="space-y-4 pt-4 border-t mt-2">
                        {/* Event Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Event Type
                            </label>
                            <select
                                value={eventType}
                                onChange={(e) => setEventType(e.target.value)}
                                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500"
                            >
                                <option value="">Select event type...</option>
                                <option value="injection">Injection</option>
                                <option value="pt_session">PT Session</option>
                                <option value="med_change">Med Change</option>
                                <option value="flare">Flare</option>
                                <option value="doctor_visit">Doctor Visit</option>
                            </select>
                        </div>

                        {/* Date */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Date
                            </label>
                            <input
                                type="date"
                                value={eventDate}
                                onChange={(e) => setEventDate(e.target.value)}
                                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        {/* Provider Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Provider Name
                            </label>
                            <input
                                type="text"
                                value={eventProvider}
                                onChange={(e) => setEventProvider(e.target.value)}
                                placeholder="Dr. Smith"
                                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Notes
                            </label>
                            <textarea
                                value={eventNotes}
                                onChange={(e) => setEventNotes(e.target.value)}
                                rows={3}
                                placeholder="Describe what happened..."
                                className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-teal-500"
                            />
                        </div>

                        {/* Before/After Pain */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Pain Before
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    max={10}
                                    value={beforePain}
                                    onChange={(e) => setBeforePain(parseInt(e.target.value) || 0)}
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Pain After
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    max={10}
                                    value={afterPain}
                                    onChange={(e) => setAfterPain(parseInt(e.target.value) || 0)}
                                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500"
                                />
                            </div>
                        </div>

                        <Button variant="secondary" className="w-full">
                            Save Event
                        </Button>
                    </div>
                )}
            </Card>
        </div>
    );
}

// ============================================================================
// HISTORY TAB
// ============================================================================

function HistoryTab() {
    const [expandedDate, setExpandedDate] = useState<string | null>(null);

    // Get last 30 days of entries
    const recentEntries = journalData.entries.slice(-30).reverse();

    const getPainColor = (pain: number) => {
        if (pain <= 2) return 'bg-green-500';
        if (pain <= 4) return 'bg-lime-500';
        if (pain <= 6) return 'bg-yellow-500';
        if (pain <= 8) return 'bg-orange-500';
        return 'bg-red-500';
    };

    const getEventsForDate = (date: string) => {
        return treatmentEvents.filter((e) => e.date === date);
    };

    const getEventTypeBadge = (type: string) => {
        const badges: Record<string, { bg: string; text: string; label: string }> = {
            injection: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'ESI' },
            physical_therapy: { bg: 'bg-green-100', text: 'text-green-700', label: 'PT' },
            medication_change: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'Med' },
            flare: { bg: 'bg-red-100', text: 'text-red-700', label: 'Flare' },
            appointment: { bg: 'bg-teal-100', text: 'text-teal-700', label: 'Appt' },
            imaging: { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Imaging' },
        };
        return badges[type] || { bg: 'bg-gray-100', text: 'text-gray-700', label: type };
    };

    return (
        <div className="space-y-3">
            <p className="text-sm text-gray-500">Last 30 days of tracking</p>

            {recentEntries.map((entry) => {
                const events = getEventsForDate(entry.date);
                const isExpanded = expandedDate === entry.date;

                return (
                    <div
                        key={entry.date}
                        className={`border rounded-lg transition-all ${isExpanded ? 'border-teal-300 bg-teal-50/30' : 'border-gray-200 bg-white'
                            }`}
                    >
                        <button
                            onClick={() => setExpandedDate(isExpanded ? null : entry.date)}
                            className="w-full p-3 text-left"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="font-medium text-gray-900">
                                        {format(parseISO(entry.date), 'MMM d')}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-gray-500">Back</span>
                                        <span
                                            className={`w-3 h-3 rounded-full ${getPainColor(entry.backPain)}`}
                                            title={`Back pain: ${entry.backPain}`}
                                        />
                                        <span className="text-xs text-gray-500">Leg</span>
                                        <span
                                            className={`w-3 h-3 rounded-full ${getPainColor(entry.legPain)}`}
                                            title={`Leg pain: ${entry.legPain}`}
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {events.map((evt) => {
                                        const badge = getEventTypeBadge(evt.type);
                                        return (
                                            <span
                                                key={evt.id}
                                                className={`px-2 py-0.5 text-xs font-medium rounded ${badge.bg} ${badge.text}`}
                                            >
                                                {badge.label}
                                            </span>
                                        );
                                    })}
                                    {isExpanded ? (
                                        <ChevronUp size={16} className="text-gray-400" />
                                    ) : (
                                        <ChevronDown size={16} className="text-gray-400" />
                                    )}
                                </div>
                            </div>

                            {entry.journalEntry && !isExpanded && (
                                <p className="mt-2 text-sm text-gray-500 truncate">
                                    {entry.journalEntry}
                                </p>
                            )}
                        </button>

                        {isExpanded && (
                            <div className="px-3 pb-3 space-y-3 border-t border-gray-200 mt-1 pt-3">
                                <div className="grid grid-cols-3 gap-4 text-center">
                                    <div>
                                        <p className="text-xs text-gray-500">Back Pain</p>
                                        <p className="text-2xl font-bold text-blue-600">{entry.backPain}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Leg Pain</p>
                                        <p className="text-2xl font-bold text-red-500">{entry.legPain}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Function</p>
                                        <p className="text-2xl font-bold text-green-600">
                                            {entry.functionalScore}
                                        </p>
                                    </div>
                                </div>

                                {entry.symptoms.length > 0 && (
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Symptoms</p>
                                        <div className="flex flex-wrap gap-1">
                                            {entry.symptoms.map((symptom, i) => (
                                                <span
                                                    key={i}
                                                    className="px-2 py-0.5 text-xs bg-gray-100 text-gray-700 rounded"
                                                >
                                                    {symptom}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {entry.journalEntry && (
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Journal</p>
                                        <p className="text-sm text-gray-700">{entry.journalEntry}</p>
                                    </div>
                                )}

                                {events.length > 0 && (
                                    <div>
                                        <p className="text-xs text-gray-500 mb-1">Events</p>
                                        {events.map((evt) => (
                                            <div
                                                key={evt.id}
                                                className="p-2 bg-white border border-gray-200 rounded text-sm"
                                            >
                                                <p className="font-medium">{evt.title}</p>
                                                {evt.provider && (
                                                    <p className="text-gray-500 text-xs">{evt.provider}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

// ============================================================================
// TRENDS TAB
// ============================================================================

function TrendsTab() {
    // Prepare chart data from journal entries
    const chartData = useMemo(() => {
        return journalData.entries.map((entry) => ({
            date: entry.date,
            dateLabel: format(parseISO(entry.date), 'MMM d'),
            backPain: entry.backPain,
            legPain: entry.legPain,
            functional: entry.functionalScore,
        }));
    }, []);

    // Calculate 7-day rolling average for functional score
    const chartDataWithAverage = useMemo(() => {
        return chartData.map((item, index) => {
            if (index < 6) return { ...item, functionalAvg: null };
            const last7 = chartData.slice(index - 6, index + 1);
            const avg = last7.reduce((sum, d) => sum + d.functional, 0) / 7;
            return { ...item, functionalAvg: Math.round(avg * 10) / 10 };
        });
    }, [chartData]);

    // Treatment event reference lines
    const eventMarkers = treatmentEvents
        .filter((e) => e.type === 'injection' || e.type === 'physical_therapy' || e.type === 'medication_change')
        .slice(0, 4)
        .map((e) => ({
            date: e.date,
            label:
                e.type === 'injection'
                    ? e.title.includes('#1')
                        ? 'ESI #1'
                        : 'ESI #2'
                    : e.type === 'medication_change'
                        ? 'Started Gabapentin'
                        : e.title.includes('Final')
                            ? 'PT Completed'
                            : '',
        }))
        .filter((m) => m.label);

    // Calculate week-over-week trends
    const thisWeek = journalData.entries.slice(-7);
    const lastWeek = journalData.entries.slice(-14, -7);

    const thisWeekAvg = {
        back: thisWeek.reduce((s, e) => s + e.backPain, 0) / 7,
        leg: thisWeek.reduce((s, e) => s + e.legPain, 0) / 7,
        func: thisWeek.reduce((s, e) => s + e.functionalScore, 0) / 7,
    };

    const lastWeekAvg = {
        back: lastWeek.reduce((s, e) => s + e.backPain, 0) / 7,
        leg: lastWeek.reduce((s, e) => s + e.legPain, 0) / 7,
        func: lastWeek.reduce((s, e) => s + e.functionalScore, 0) / 7,
    };

    const getTrend = (current: number, previous: number, inverse = false) => {
        const diff = current - previous;
        const threshold = 0.5;
        if (Math.abs(diff) < threshold) return { icon: Minus, color: 'text-gray-500', label: 'Same' };
        if (inverse) {
            // For pain: lower is better
            return diff > 0
                ? { icon: TrendingUp, color: 'text-red-500', label: 'Worse' }
                : { icon: TrendingDown, color: 'text-green-500', label: 'Better' };
        }
        // For function: higher is better
        return diff > 0
            ? { icon: TrendingUp, color: 'text-green-500', label: 'Better' }
            : { icon: TrendingDown, color: 'text-red-500', label: 'Worse' };
    };

    const backTrend = getTrend(thisWeekAvg.back, lastWeekAvg.back, true);
    const legTrend = getTrend(thisWeekAvg.leg, lastWeekAvg.leg, true);
    const funcTrend = getTrend(thisWeekAvg.func, lastWeekAvg.func, false);

    return (
        <div className="space-y-6">
            {/* Pain Scores Over Time Chart */}
            <Card title="Pain Scores Over Time" subtitle="60-day trend">
                <div className="h-64 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis
                                dataKey="dateLabel"
                                tick={{ fontSize: 10 }}
                                interval="preserveStartEnd"
                                tickLine={false}
                            />
                            <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '12px',
                                }}
                            />
                            {eventMarkers.map((marker) => (
                                <ReferenceLine
                                    key={marker.date}
                                    x={format(parseISO(marker.date), 'MMM d')}
                                    stroke="#9ca3af"
                                    strokeDasharray="4 4"
                                    label={{
                                        value: marker.label,
                                        position: 'top',
                                        fontSize: 9,
                                        fill: '#6b7280',
                                    }}
                                />
                            ))}
                            <Line
                                type="monotone"
                                dataKey="backPain"
                                stroke="#2563eb"
                                strokeWidth={2}
                                dot={false}
                                name="Back Pain"
                            />
                            <Line
                                type="monotone"
                                dataKey="legPain"
                                stroke="#ef4444"
                                strokeWidth={2}
                                dot={false}
                                name="Leg Pain"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-2">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-0.5 bg-blue-600" />
                        <span className="text-xs text-gray-600">Back Pain</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-0.5 bg-red-500" />
                        <span className="text-xs text-gray-600">Leg Pain</span>
                    </div>
                </div>
            </Card>

            {/* Functional Score Over Time */}
            <Card title="Functional Score Over Time" subtitle="With 7-day rolling average">
                <div className="h-48 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                            data={chartDataWithAverage}
                            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis
                                dataKey="dateLabel"
                                tick={{ fontSize: 10 }}
                                interval="preserveStartEnd"
                                tickLine={false}
                            />
                            <YAxis domain={[0, 10]} tick={{ fontSize: 10 }} tickLine={false} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#fff',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '8px',
                                    fontSize: '12px',
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="functional"
                                stroke="#22c55e"
                                strokeWidth={2}
                                dot={false}
                                name="Functional Score"
                            />
                            <Line
                                type="monotone"
                                dataKey="functionalAvg"
                                stroke="#15803d"
                                strokeWidth={2}
                                strokeDasharray="5 5"
                                dot={false}
                                name="7-Day Average"
                                connectNulls
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-2">
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-0.5 bg-green-500" />
                        <span className="text-xs text-gray-600">Daily Score</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-3 h-0.5 bg-green-800 border-dashed" />
                        <span className="text-xs text-gray-600">7-Day Avg</span>
                    </div>
                </div>
            </Card>

            {/* Week-over-Week Summary */}
            <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">This Week vs Last Week</h3>
                <div className="grid grid-cols-3 gap-3">
                    <div className="bg-white border border-gray-200 rounded-lg p-3 text-center">
                        <p className="text-xs text-gray-500 mb-1">Back Pain</p>
                        <div className="flex items-center justify-center gap-1">
                            <backTrend.icon size={18} className={backTrend.color} />
                            <span className={`text-sm font-medium ${backTrend.color}`}>
                                {backTrend.label}
                            </span>
                        </div>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                            {thisWeekAvg.back.toFixed(1)}
                        </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3 text-center">
                        <p className="text-xs text-gray-500 mb-1">Leg Pain</p>
                        <div className="flex items-center justify-center gap-1">
                            <legTrend.icon size={18} className={legTrend.color} />
                            <span className={`text-sm font-medium ${legTrend.color}`}>
                                {legTrend.label}
                            </span>
                        </div>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                            {thisWeekAvg.leg.toFixed(1)}
                        </p>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg p-3 text-center">
                        <p className="text-xs text-gray-500 mb-1">Function</p>
                        <div className="flex items-center justify-center gap-1">
                            <funcTrend.icon size={18} className={funcTrend.color} />
                            <span className={`text-sm font-medium ${funcTrend.color}`}>
                                {funcTrend.label}
                            </span>
                        </div>
                        <p className="text-lg font-bold text-gray-900 mt-1">
                            {thisWeekAvg.func.toFixed(1)}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ============================================================================
// EVENTS TAB
// ============================================================================

function EventsTab() {
    const [activeFilter, setActiveFilter] = useState<string | null>(null);

    const eventTypeFilters = [
        { type: 'injection', label: 'Injections', icon: Syringe },
        { type: 'physical_therapy', label: 'PT', icon: Dumbbell },
        { type: 'medication_change', label: 'Medications', icon: Pill },
        { type: 'flare', label: 'Flares', icon: Flame },
        { type: 'appointment', label: 'Appointments', icon: Stethoscope },
    ];

    const filteredEvents = activeFilter
        ? treatmentEvents.filter((e) => e.type === activeFilter)
        : treatmentEvents;

    const getEventIcon = (type: string) => {
        const icons: Record<string, any> = {
            injection: <Syringe size={16} className="text-blue-600" />,
            physical_therapy: <Dumbbell size={16} className="text-green-600" />,
            medication_change: <Pill size={16} className="text-purple-600" />,
            flare: <Flame size={16} className="text-red-600" />,
            appointment: <Stethoscope size={16} className="text-teal-600" />,
            imaging: <Calendar size={16} className="text-amber-600" />,
        };
        return icons[type] || null;
    };

    const getEventType = (type: string): 'injection' | 'therapy' | 'medication' | 'flare' | 'appointment' | 'imaging' | 'default' => {
        const typeMap: Record<string, 'injection' | 'therapy' | 'medication' | 'flare' | 'appointment' | 'imaging'> = {
            injection: 'injection',
            physical_therapy: 'therapy',
            medication_change: 'medication',
            flare: 'flare',
            appointment: 'appointment',
            imaging: 'imaging',
        };
        return typeMap[type] || 'default';
    };

    return (
        <div className="space-y-4">
            {/* Filter Chips */}
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => setActiveFilter(null)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${activeFilter === null
                        ? 'bg-teal-100 text-teal-700'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    All
                </button>
                {eventTypeFilters.map((filter) => {
                    const Icon = filter.icon;
                    return (
                        <button
                            key={filter.type}
                            onClick={() =>
                                setActiveFilter(activeFilter === filter.type ? null : filter.type)
                            }
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${activeFilter === filter.type
                                ? 'bg-teal-100 text-teal-700'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            <Icon size={14} />
                            {filter.label}
                        </button>
                    );
                })}
            </div>

            {/* Timeline */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
                {filteredEvents.map((event, index) => (
                    <div key={event.id}>
                        <TimelineEvent
                            icon={getEventIcon(event.type)}
                            type={getEventType(event.type)}
                            title={event.title}
                            description={
                                <div className="space-y-1">
                                    {event.provider && (
                                        <p className="text-gray-600">{event.provider}</p>
                                    )}
                                    <p className="text-gray-500">{event.notes}</p>
                                    {(event.beforePain !== undefined || event.afterPain !== undefined) && (
                                        <div className="flex items-center gap-4 mt-2">
                                            {event.beforePain !== undefined && (
                                                <span className="text-xs bg-red-50 text-red-700 px-2 py-1 rounded">
                                                    Before: {event.beforePain}/10
                                                </span>
                                            )}
                                            {event.afterPain !== undefined && (
                                                <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                                                    After: {event.afterPain}/10
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    {event.outcome && (
                                        <p className="text-sm text-teal-700 font-medium mt-1">
                                            Outcome: {event.outcome}
                                        </p>
                                    )}
                                </div>
                            }
                            timestamp={format(parseISO(event.date), 'MMM d, yyyy')}
                            isLast={index === filteredEvents.length - 1}
                        />
                    </div>
                ))}

                {filteredEvents.length === 0 && (
                    <p className="text-center text-gray-500 py-8">
                        No events found for this filter.
                    </p>
                )}
            </div>
        </div>
    );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

const tabs = [
    { id: 'today', label: 'Today' },
    { id: 'history', label: 'History' },
    { id: 'trends', label: 'Trends' },
    { id: 'events', label: 'Events' },
];

export default function SymptomJournal() {
    const [activeTab, setActiveTab] = useState('today');

    return (
        <div className="space-y-4">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Symptom Journal</h1>
                <p className="text-gray-500">Track your daily symptoms and progress</p>
            </div>

            {/* Tabs */}
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

            {/* Tab Content */}
            <div className="mt-4">
                {activeTab === 'today' && <TodayTab />}
                {activeTab === 'history' && <HistoryTab />}
                {activeTab === 'trends' && <TrendsTab />}
                {activeTab === 'events' && <EventsTab />}
            </div>
        </div>
    );
}
