// ============================================================================
// JOURNAL DATA - SpineSense Mock Data
// 60 days of daily tracking for Maria Santos
// ============================================================================

export interface DailyEntry {
    date: string; // ISO date string
    backPain: number; // NRS 0-10
    legPain: number; // NRS 0-10
    functionalScore: number; // 0-10 (higher = better function)
    symptoms: string[];
    mood: 1 | 2 | 3 | 4 | 5; // 1=very low, 5=great
    journalEntry?: string;
    walkingDistance?: string;
    sleepQuality?: number; // 1-5
}

export interface TreatmentEvent {
    id: string;
    date: string;
    type: 'injection' | 'physical_therapy' | 'medication_change' | 'flare' | 'appointment' | 'imaging';
    title: string;
    provider?: string;
    facility?: string;
    notes: string;
    beforePain?: number;
    afterPain?: number;
    outcome?: string;
}

export interface JournalData {
    patientId: string;
    startDate: string;
    endDate: string;
    entries: DailyEntry[];
    treatmentEvents: TreatmentEvent[];
}

// ============================================================================
// Generate 60 days of journal data for Maria Santos
// Pattern: baseline 5-6, drop to 3-4 after ESIs, gradual return to 6-7
// ============================================================================

function generateJournalEntries(): DailyEntry[] {
    const entries: DailyEntry[] = [];
    const startDate = new Date('2025-12-09');

    // Pattern phases:
    // Days 1-7: Baseline (back 6-7, leg 5-6)
    // Day 8: First ESI
    // Days 9-21: Post-ESI improvement (back 4-5, leg 3-4)
    // Days 22-35: Gradual return (back 5-6, leg 4-5)
    // Day 36: Second ESI
    // Days 37-45: Modest improvement (back 4-5, leg 4)
    // Days 46-60: Return to near-baseline with slight worsening (back 6-7, leg 6)

    const symptomPool = [
        'Low back stiffness',
        'Left leg heaviness',
        'Difficulty walking',
        'Left foot numbness',
        'Left calf tingling',
        'Morning stiffness',
        'Pain with standing',
        'Neurogenic claudication',
        'Fatigue',
        'Difficulty sleeping',
    ];

    for (let i = 0; i < 60; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        const dateStr = date.toISOString().split('T')[0];

        let backPain: number;
        let legPain: number;
        let functionalScore: number;
        let mood: 1 | 2 | 3 | 4 | 5;

        // Calculate pain based on phase
        if (i < 7) {
            // Baseline
            backPain = 6 + Math.floor(Math.random() * 2); // 6-7
            legPain = 5 + Math.floor(Math.random() * 2); // 5-6
            functionalScore = 4 + Math.floor(Math.random() * 2); // 4-5
            mood = (3 + Math.floor(Math.random() * 1)) as 1 | 2 | 3 | 4 | 5; // 3
        } else if (i >= 8 && i < 21) {
            // Post first ESI - improvement
            const daysPost = i - 8;
            const decay = Math.min(daysPost * 0.15, 2);
            backPain = Math.round(3 + decay + (Math.random() * 1));
            legPain = Math.round(3 + decay + (Math.random() * 0.5));
            functionalScore = Math.round(7 - decay * 0.5);
            mood = (4 - Math.floor(decay / 2)) as 1 | 2 | 3 | 4 | 5;
        } else if (i >= 21 && i < 35) {
            // Gradual return
            const daysPost = i - 21;
            const increase = daysPost * 0.1;
            backPain = Math.round(5 + increase + (Math.random() * 1));
            legPain = Math.round(4 + increase + (Math.random() * 1));
            functionalScore = Math.round(5 - increase * 0.3);
            mood = (3 + Math.floor(Math.random() * 1)) as 1 | 2 | 3 | 4 | 5;
        } else if (i >= 36 && i < 45) {
            // Post second ESI - modest improvement
            const daysPost = i - 36;
            const decay = Math.min(daysPost * 0.2, 2);
            backPain = Math.round(4 + decay + (Math.random() * 0.5));
            legPain = Math.round(4 + decay * 0.5);
            functionalScore = Math.round(6 - decay * 0.5);
            mood = (3 + Math.floor(Math.random() * 1)) as 1 | 2 | 3 | 4 | 5;
        } else {
            // Return to near-baseline with slight worsening
            backPain = 6 + Math.floor(Math.random() * 2); // 6-7
            legPain = 5 + Math.floor(Math.random() * 2); // 5-6
            functionalScore = 3 + Math.floor(Math.random() * 2); // 3-4
            mood = (2 + Math.floor(Math.random() * 2)) as 1 | 2 | 3 | 4 | 5; // 2-3
        }

        // Clamp values
        backPain = Math.min(10, Math.max(0, backPain));
        legPain = Math.min(10, Math.max(0, legPain));
        functionalScore = Math.min(10, Math.max(0, functionalScore));
        mood = Math.min(5, Math.max(1, mood)) as 1 | 2 | 3 | 4 | 5;

        // Select symptoms based on pain level
        const numSymptoms = Math.floor(backPain / 2);
        const symptoms = symptomPool
            .sort(() => Math.random() - 0.5)
            .slice(0, numSymptoms);

        // Walking distance based on function
        const walkingDistances = ['Less than 1 block', '1-2 blocks', '2-3 blocks', '3-5 blocks', 'More than 5 blocks'];
        const walkingDistance = walkingDistances[Math.min(functionalScore / 2, 4) | 0];

        entries.push({
            date: dateStr,
            backPain,
            legPain,
            functionalScore,
            symptoms,
            mood,
            walkingDistance,
            sleepQuality: Math.max(1, Math.min(5, 6 - Math.floor(backPain / 2))) as 1 | 2 | 3 | 4 | 5,
        });
    }

    return entries;
}

// Add journal entries (about 10 entries spread across 60 days)
function addJournalTexts(entries: DailyEntry[]): DailyEntry[] {
    const journalTexts: { dayIndex: number; text: string }[] = [
        {
            dayIndex: 0,
            text: "Starting to track my symptoms more carefully. The walking has gotten harder - I used to be able to walk around the block, now I can barely make it two blocks before my legs feel like lead. Carlos has to stop with me every few minutes.",
        },
        {
            dayIndex: 5,
            text: "Rough day. Couldn't finish grocery shopping - my legs gave out in the produce section. Had to sit on one of those motorized carts. So embarrassing. Dr. Park wants me to try another injection.",
        },
        {
            dayIndex: 8,
            text: "Had the epidural steroid injection today at Dr. Park's office. The procedure wasn't too bad - just some pressure. They had me rest for 30 minutes after. Feeling hopeful this will help.",
        },
        {
            dayIndex: 12,
            text: "Four days after the injection and I'm feeling better! Walked to the corner cafe with Carlos for the first time in months. My leg didn't give out. Maybe this is working!",
        },
        {
            dayIndex: 18,
            text: "The improvement from the injection is starting to fade. My walking distance is getting shorter again. Still better than before the shot, but I can feel it wearing off. Frustrating.",
        },
        {
            dayIndex: 28,
            text: "Back to feeling almost as bad as before the first injection. Dr. Nguyen says I should consider seeing a spine surgeon. I'm scared about surgery but this is no way to live.",
        },
        {
            dayIndex: 36,
            text: "Had my second injection today. Dr. Park said this is the last one we should try - if it doesn't give longer relief, he thinks surgery consultation is the next step.",
        },
        {
            dayIndex: 41,
            text: "Second injection helped but not as much as the first one. I can walk maybe half a block more than before. Carlos is researching spine surgeons online. I never thought I'd be considering this.",
        },
        {
            dayIndex: 52,
            text: "Barely any relief left from the second injection. Making an appointment with Dr. Torres - the spine surgeon Dr. Park recommended. I need to get my life back. I can't even walk to church anymore.",
        },
        {
            dayIndex: 58,
            text: "Saw Dr. Torres today. He was very thorough and explained everything clearly. My MRI shows significant narrowing at L4-5. He says I'm a good candidate for surgery but wants me to think about it. Surgery feels scary, but so does living like this.",
        },
    ];

    journalTexts.forEach(({ dayIndex, text }) => {
        if (entries[dayIndex]) {
            entries[dayIndex].journalEntry = text;
        }
    });

    return entries;
}

// Treatment events
export const treatmentEvents: TreatmentEvent[] = [
    {
        id: 'event-001',
        date: '2025-12-09',
        type: 'appointment',
        title: 'PCP Follow-up',
        provider: 'Dr. Patricia Nguyen',
        facility: 'UCLA Primary Care',
        notes: 'Reviewed ongoing symptoms. PCP recommended continuing current medications and trying second round of injections.',
        outcome: 'Referral to Dr. Park for ESI',
    },
    {
        id: 'event-002',
        date: '2025-12-12',
        type: 'physical_therapy',
        title: 'PT Session #21',
        provider: 'Excel Physical Therapy',
        notes: 'Core strengthening exercises. Patient reports limited tolerance due to claudication symptoms.',
        beforePain: 6,
        afterPain: 5,
    },
    {
        id: 'event-003',
        date: '2025-12-16',
        type: 'injection',
        title: 'L4-5 Epidural Steroid Injection #1',
        provider: 'Dr. Steven Park',
        facility: 'Pacific Pain Management',
        notes: 'Interlaminar approach under fluoroscopy. 80mg methylprednisolone + 2cc 0.25% bupivacaine at L4-5. Tolerated well.',
        beforePain: 7,
        afterPain: 4,
        outcome: 'Good initial relief',
    },
    {
        id: 'event-004',
        date: '2025-12-19',
        type: 'physical_therapy',
        title: 'PT Session #22',
        provider: 'Excel Physical Therapy',
        notes: 'Patient reports significant improvement post-injection. Able to complete full session including 15-minute treadmill walk.',
        beforePain: 4,
        afterPain: 3,
    },
    {
        id: 'event-005',
        date: '2025-12-23',
        type: 'physical_therapy',
        title: 'PT Session #23',
        provider: 'Excel Physical Therapy',
        notes: 'Continued progress. Aquatic therapy introduced.',
        beforePain: 4,
        afterPain: 4,
    },
    {
        id: 'event-006',
        date: '2026-01-02',
        type: 'flare',
        title: 'Symptom Flare',
        notes: 'Patient reports worsening symptoms approaching baseline. Injection effect wearing off. Increased reliance on naproxen.',
        beforePain: 5,
        afterPain: 6,
    },
    {
        id: 'event-007',
        date: '2026-01-09',
        type: 'physical_therapy',
        title: 'PT Session #24 (Final)',
        provider: 'Excel Physical Therapy',
        notes: 'Final PT session. Completed 24-session program. Home exercise program provided. Limited sustained improvement in symptoms.',
        beforePain: 6,
        afterPain: 6,
    },
    {
        id: 'event-008',
        date: '2026-01-14',
        type: 'injection',
        title: 'L4-5 Epidural Steroid Injection #2',
        provider: 'Dr. Steven Park',
        facility: 'Pacific Pain Management',
        notes: 'Second injection in series. Same technique. Patient tolerated well but expressed frustration with limited duration of first injection.',
        beforePain: 7,
        afterPain: 5,
        outcome: 'Modest relief, less than first injection',
    },
    {
        id: 'event-009',
        date: '2026-01-28',
        type: 'medication_change',
        title: 'Gabapentin Dose Increase',
        provider: 'Dr. Patricia Nguyen',
        notes: 'Increased gabapentin from 300mg TID to 400mg TID for better neuropathic symptom control.',
        outcome: 'Mild improvement in leg tingling',
    },
    {
        id: 'event-010',
        date: '2026-02-03',
        type: 'appointment',
        title: 'Spine Surgery Consultation',
        provider: 'Dr. Michael Torres',
        facility: 'Pacific Spine Institute',
        notes: 'New patient consultation. Discussed surgical and non-surgical options. Patient is considering L4-5 laminectomy vs continued conservative management.',
        outcome: 'Follow-up scheduled to discuss decision',
    },
];

// Generate entries
const rawEntries = generateJournalEntries();
const entriesWithJournals = addJournalTexts(rawEntries);

export const journalData: JournalData = {
    patientId: 'pt-001',
    startDate: '2025-12-09',
    endDate: '2026-02-06',
    entries: entriesWithJournals,
    treatmentEvents,
};

// Utility functions
export const getEntriesInRange = (startDate: string, endDate: string): DailyEntry[] => {
    return journalData.entries.filter(e => e.date >= startDate && e.date <= endDate);
};

export const getRecentEntries = (days: number = 7): DailyEntry[] => {
    return journalData.entries.slice(-days);
};

export const getAveragePainScores = (days: number = 7): { backPain: number; legPain: number } => {
    const recent = getRecentEntries(days);
    const backAvg = recent.reduce((sum, e) => sum + e.backPain, 0) / recent.length;
    const legAvg = recent.reduce((sum, e) => sum + e.legPain, 0) / recent.length;
    return { backPain: Math.round(backAvg * 10) / 10, legPain: Math.round(legAvg * 10) / 10 };
};

export const getEntriesWithJournals = (): DailyEntry[] => {
    return journalData.entries.filter(e => e.journalEntry);
};
