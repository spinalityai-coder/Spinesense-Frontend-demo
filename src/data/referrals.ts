// ============================================================================
// REFERRALS DATA - SpineSense Mock Data
// Provider queue with 8 incoming referrals
// ============================================================================

export interface ReferralPatientInfo {
    name: string;
    dob: string;
    age: number;
    gender: 'M' | 'F';
    phone: string;
    insurance: string;
}

export interface Referral {
    id: string;
    patient: ReferralPatientInfo;
    referredBy: {
        name: string;
        specialty: string;
        practice: string;
        phone: string;
        fax: string;
    };
    receivedDate: string;
    chiefComplaint: string;
    clinicalSummary: string;
    keyFindings: string[];
    redFlags: string[];
    surgicalLikelihood: number;
    status: 'new' | 'in_review' | 'scheduled' | 'completed' | 'declined';
    urgency: 'routine' | 'soon' | 'urgent';
    scheduledDate?: string;
    assignedProvider?: string;
    notes?: string;
    documents: {
        name: string;
        type: 'imaging' | 'clinical_notes' | 'labs' | 'other';
        received: boolean;
    }[];
}

// ============================================================================
// REFERRAL DATA
// ============================================================================

export const referrals: Referral[] = [
    // ---------------------------------------------------------------------------
    // URGENT/RED FLAG CASES (2)
    // ---------------------------------------------------------------------------
    {
        id: 'ref-001',
        patient: {
            name: 'David Martinez',
            dob: '1978-11-15',
            age: 48,
            gender: 'M',
            phone: '(323) 555-9012',
            insurance: 'Kaiser Permanente',
        },
        referredBy: {
            name: 'Dr. Lisa Wong',
            specialty: 'Emergency Medicine',
            practice: 'LA County General Hospital',
            phone: '(323) 555-1000',
            fax: '(323) 555-1001',
        },
        receivedDate: '2026-02-06',
        chiefComplaint: 'Acute cauda equina syndrome symptoms - urinary retention, saddle anesthesia',
        clinicalSummary: 'Patient presented to ED with 24-hour history of severe low back pain, new bilateral leg weakness, urinary retention requiring catheterization, and saddle numbness. CT shows large central disc herniation L4-5. URGENT TRANSFER FOR SURGICAL EVALUATION.',
        keyFindings: [
            'Urinary retention requiring Foley catheter',
            'Saddle anesthesia',
            'Bilateral lower extremity weakness 3/5',
            'Large central disc herniation L4-5 on CT',
        ],
        redFlags: [
            'Cauda equina syndrome - SURGICAL EMERGENCY',
            'Urinary retention',
            'Saddle anesthesia',
            'Progressive bilateral weakness',
        ],
        surgicalLikelihood: 95,
        status: 'new',
        urgency: 'urgent',
        assignedProvider: 'Dr. Michael Torres',
        notes: 'PRIORITY: Emergent surgical consultation. Patient being transferred from LA County General. OR on standby.',
        documents: [
            { name: 'CT Lumbar Spine', type: 'imaging', received: true },
            { name: 'ED Notes', type: 'clinical_notes', received: true },
            { name: 'Labs (CBC, BMP, PT/INR)', type: 'labs', received: true },
        ],
    },
    {
        id: 'ref-002',
        patient: {
            name: 'Catherine Park',
            dob: '1965-03-22',
            age: 61,
            gender: 'F',
            phone: '(818) 555-3456',
            insurance: 'Anthem Blue Cross',
        },
        referredBy: {
            name: 'Dr. James Rothman',
            specialty: 'Neurology',
            practice: 'Valley Neurology Associates',
            phone: '(818) 555-7700',
            fax: '(818) 555-7701',
        },
        receivedDate: '2026-02-05',
        chiefComplaint: 'Rapidly progressive cervical myelopathy with gait deterioration',
        clinicalSummary: 'Patient referred for rapidly progressive myelopathy. Gait has deteriorated significantly over 6 weeks - now using walker. Hyperreflexia, bilateral Hoffmann positive, clonus. MRI shows severe stenosis C4-6 with cord compression and myelomalacia.',
        keyFindings: [
            'Rapid progression over 6 weeks',
            'Now requires walker for ambulation',
            'Hyperreflexia with clonus',
            'Positive Hoffmann bilateral',
            'MRI: Severe stenosis C4-6 with myelomalacia',
        ],
        redFlags: [
            'Rapid neurological deterioration',
            'Myelopathy with cord signal change',
            'Upper motor neuron signs',
        ],
        surgicalLikelihood: 90,
        status: 'scheduled',
        urgency: 'urgent',
        scheduledDate: '2026-02-07',
        assignedProvider: 'Dr. Michael Torres',
        notes: 'Expedited appointment. Surgical planning MRI with thin cuts ordered.',
        documents: [
            { name: 'MRI Cervical Spine', type: 'imaging', received: true },
            { name: 'Neurology Consultation', type: 'clinical_notes', received: true },
            { name: 'EMG/NCS Report', type: 'other', received: true },
        ],
    },

    // ---------------------------------------------------------------------------
    // MODERATE CASES (3)
    // ---------------------------------------------------------------------------
    {
        id: 'ref-003',
        patient: {
            name: 'Thomas Wright',
            dob: '1958-07-08',
            age: 68,
            gender: 'M',
            phone: '(562) 555-4567',
            insurance: 'Medicare/Medigap',
        },
        referredBy: {
            name: 'Dr. Steven Park',
            specialty: 'Pain Management',
            practice: 'Pacific Pain Management',
            phone: '(310) 555-6600',
            fax: '(310) 555-6601',
        },
        receivedDate: '2026-02-03',
        chiefComplaint: 'Lumbar stenosis with failed conservative management',
        clinicalSummary: 'Patient with classic neurogenic claudication x 14 months. Has failed PT, NSAIDs, gabapentin, and 3 epidural steroid injections with diminishing returns. MRI shows moderate-severe stenosis L3-4 and L4-5. No motor deficit. Quality of life significantly impacted.',
        keyFindings: [
            'Neurogenic claudication limiting walking to 1 block',
            'Failed 3 ESIs with temporary relief only',
            'Failed 16 weeks PT',
            'MRI: Moderate-severe stenosis L3-4, L4-5',
            'No motor deficit',
        ],
        redFlags: [],
        surgicalLikelihood: 75,
        status: 'in_review',
        urgency: 'soon',
        assignedProvider: 'Dr. Michael Torres',
        documents: [
            { name: 'MRI Lumbar Spine', type: 'imaging', received: true },
            { name: 'Pain Management Notes', type: 'clinical_notes', received: true },
            { name: 'PT Discharge Summary', type: 'clinical_notes', received: true },
        ],
    },
    {
        id: 'ref-004',
        patient: {
            name: 'Angela Rodriguez',
            dob: '1985-12-03',
            age: 41,
            gender: 'F',
            phone: '(424) 555-5678',
            insurance: 'Cigna PPO',
        },
        referredBy: {
            name: 'Dr. Robert Kim',
            specialty: 'Internal Medicine',
            practice: 'South Bay Medical Group',
            phone: '(424) 555-2200',
            fax: '(424) 555-2201',
        },
        receivedDate: '2026-02-01',
        chiefComplaint: 'L5-S1 disc herniation with persistent right leg radiculopathy despite 10 weeks conservative care',
        clinicalSummary: 'Young woman with right-sided sciatica x 10 weeks. MRI shows right paracentral disc herniation L5-S1 compressing S1 root. Has completed 8 weeks PT, tried oral steroids, on gabapentin. Pain remains 7/10. No weakness. Wants to discuss surgical options.',
        keyFindings: [
            'Right S1 radiculopathy',
            'Failed 10 weeks conservative care',
            'MRI: Right paracentral disc herniation L5-S1',
            'No motor deficit',
            'Pain 7/10 despite medications',
        ],
        redFlags: [],
        surgicalLikelihood: 60,
        status: 'scheduled',
        urgency: 'soon',
        scheduledDate: '2026-02-10',
        assignedProvider: 'Dr. Michael Torres',
        documents: [
            { name: 'MRI Lumbar Spine', type: 'imaging', received: true },
            { name: 'PCP Referral Notes', type: 'clinical_notes', received: true },
        ],
    },
    {
        id: 'ref-005',
        patient: {
            name: 'Richard Thompson',
            dob: '1956-09-18',
            age: 70,
            gender: 'M',
            phone: '(310) 555-6789',
            insurance: 'United Healthcare Medicare',
        },
        referredBy: {
            name: 'Dr. Patricia Nguyen',
            specialty: 'Family Medicine',
            practice: 'UCLA Primary Care',
            phone: '(310) 555-8900',
            fax: '(310) 555-8901',
        },
        receivedDate: '2026-01-28',
        chiefComplaint: 'Recurrent leg pain after prior L4-5 laminectomy 5 years ago',
        clinicalSummary: 'Patient had successful laminectomy 5 years ago but symptoms have returned over past 8 months. New MRI shows recurrent stenosis at L4-5 and adjacent level disease at L3-4. Pain similar to before first surgery.',
        keyFindings: [
            'Prior L4-5 laminectomy 2021',
            '5 years symptom-free, now recurrent',
            'MRI: Recurrent stenosis L4-5, new stenosis L3-4',
            'Neurogenic claudication pattern',
        ],
        redFlags: [],
        surgicalLikelihood: 65,
        status: 'in_review',
        urgency: 'soon',
        documents: [
            { name: 'MRI Lumbar Spine (current)', type: 'imaging', received: true },
            { name: 'Old Operative Report', type: 'clinical_notes', received: true },
            { name: 'PCP Notes', type: 'clinical_notes', received: true },
        ],
    },

    // ---------------------------------------------------------------------------
    // ROUTINE CASES (3)
    // ---------------------------------------------------------------------------
    {
        id: 'ref-006',
        patient: {
            name: 'Jennifer Lee',
            dob: '1990-04-25',
            age: 36,
            gender: 'F',
            phone: '(213) 555-7890',
            insurance: 'Blue Shield PPO',
        },
        referredBy: {
            name: 'Dr. Amanda Foster',
            specialty: 'Physical Medicine & Rehabilitation',
            practice: 'LA Spine & Sports Rehab',
            phone: '(213) 555-3400',
            fax: '(213) 555-3401',
        },
        receivedDate: '2026-01-25',
        chiefComplaint: 'Chronic low back pain with mild spondylolisthesis - second opinion request',
        clinicalSummary: 'Patient with 3-year history of mechanical low back pain. X-rays show grade 1 spondylolisthesis L5-S1 (stable on flexion-extension). Managing with PT and activity modification. Referred for surgical opinion but no urgent indications.',
        keyFindings: [
            'Grade 1 spondylolisthesis L5-S1',
            'Stable on dynamic imaging',
            'No radicular symptoms',
            'Mechanical back pain pattern',
        ],
        redFlags: [],
        surgicalLikelihood: 25,
        status: 'new',
        urgency: 'routine',
        documents: [
            { name: 'X-rays with flexion-extension', type: 'imaging', received: true },
            { name: 'PM&R Notes', type: 'clinical_notes', received: true },
        ],
    },
    {
        id: 'ref-007',
        patient: {
            name: 'William Jackson',
            dob: '1962-01-14',
            age: 64,
            gender: 'M',
            phone: '(626) 555-8901',
            insurance: 'Aetna',
        },
        referredBy: {
            name: 'Self-Referral',
            specialty: 'N/A',
            practice: 'N/A',
            phone: '',
            fax: '',
        },
        receivedDate: '2026-01-20',
        chiefComplaint: 'Neck pain with occasional arm tingling - seeking evaluation',
        clinicalSummary: 'Self-referred patient with 6-month history of neck pain and occasional left arm tingling. No weakness. No recent imaging. Tried chiropractic care with temporary relief. Interested in evaluation and treatment options.',
        keyFindings: [
            'Neck pain x 6 months',
            'Occasional arm tingling (non-dermatomal)',
            'No weakness reported',
            'No imaging available',
        ],
        redFlags: [],
        surgicalLikelihood: 20,
        status: 'new',
        urgency: 'routine',
        notes: 'Need to obtain MRI cervical spine prior to consultation.',
        documents: [
            { name: 'Patient questionnaire', type: 'other', received: true },
        ],
    },
    {
        id: 'ref-008',
        patient: {
            name: 'Karen Mitchell',
            dob: '1972-08-30',
            age: 54,
            gender: 'F',
            phone: '(714) 555-0123',
            insurance: 'Cigna',
        },
        referredBy: {
            name: 'Dr. Susan White',
            specialty: 'Physical Therapy',
            practice: 'OC Sport & Spine PT',
            phone: '(714) 555-4500',
            fax: '(714) 555-4501',
        },
        receivedDate: '2026-01-15',
        chiefComplaint: 'Post-laminectomy follow-up - 6 weeks post-op',
        clinicalSummary: 'Routine 6-week post-operative follow-up after L4-5 laminectomy performed by Dr. Torres on 01/03/2026. PT reports good progress with core strengthening. Patient reports significant improvement in leg symptoms.',
        keyFindings: [
            '6 weeks post L4-5 laminectomy',
            'Improving leg symptoms',
            'Participating in PT',
            'No complications reported',
        ],
        redFlags: [],
        surgicalLikelihood: 0,
        status: 'completed',
        urgency: 'routine',
        scheduledDate: '2026-02-03',
        assignedProvider: 'Dr. Michael Torres',
        notes: 'Completed 6-week post-op visit. Healing well. Continue PT. Return in 6 weeks.',
        documents: [
            { name: 'PT Progress Notes', type: 'clinical_notes', received: true },
            { name: 'Post-op X-rays', type: 'imaging', received: true },
        ],
    },
];

// Utility functions
export const getReferralById = (id: string): Referral | undefined => {
    return referrals.find(r => r.id === id);
};

export const getReferralsByStatus = (status: Referral['status']): Referral[] => {
    return referrals.filter(r => r.status === status);
};

export const getUrgentReferrals = (): Referral[] => {
    return referrals.filter(r => r.urgency === 'urgent');
};

export const getNewReferrals = (): Referral[] => {
    return referrals.filter(r => r.status === 'new');
};

export const getReferralsByUrgency = (): { urgent: Referral[]; soon: Referral[]; routine: Referral[] } => {
    return {
        urgent: referrals.filter(r => r.urgency === 'urgent'),
        soon: referrals.filter(r => r.urgency === 'soon'),
        routine: referrals.filter(r => r.urgency === 'routine'),
    };
};
