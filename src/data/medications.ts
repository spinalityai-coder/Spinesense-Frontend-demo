// ============================================================================
// MEDICATIONS DATA - SpineSense Mock Data
// Active and past medications for all 5 patients
// ============================================================================

export interface Medication {
    id: string;
    patientId: string;
    drugName: string;
    genericName?: string;
    dose: string;
    frequency: string;
    route: 'oral' | 'topical' | 'injection' | 'IV' | 'patch';
    startDate: string;
    stopDate?: string;
    prescriber: string;
    pharmacy?: string;
    indication: string;
    status: 'active' | 'discontinued' | 'on_hold';
    patientEfficacy?: 1 | 2 | 3 | 4 | 5; // 1-5 stars
    reasonStopped?: string;
    sideEffects?: string[];
    notes?: string;
    refillsRemaining?: number;
}

// ============================================================================
// MEDICATIONS DATA
// ============================================================================

export const medications: Medication[] = [
    // ---------------------------------------------------------------------------
    // Maria Santos (pt-001)
    // ---------------------------------------------------------------------------
    {
        id: 'med-001',
        patientId: 'pt-001',
        drugName: 'Gabapentin',
        genericName: 'gabapentin',
        dose: '400mg',
        frequency: 'TID (three times daily)',
        route: 'oral',
        startDate: '2025-07-01',
        prescriber: 'Dr. Patricia Nguyen',
        pharmacy: 'CVS Pharmacy - Westwood',
        indication: 'Neuropathic pain / radiculopathy',
        status: 'active',
        patientEfficacy: 2,
        sideEffects: ['Drowsiness', 'Mild dizziness'],
        notes: 'Recently increased from 300mg TID to 400mg TID on 01/28/26. Mild improvement in leg tingling.',
        refillsRemaining: 3,
    },
    {
        id: 'med-002',
        patientId: 'pt-001',
        drugName: 'Naproxen',
        genericName: 'naproxen sodium',
        dose: '500mg',
        frequency: 'BID (twice daily)',
        route: 'oral',
        startDate: '2025-06-01',
        prescriber: 'Dr. Patricia Nguyen',
        pharmacy: 'CVS Pharmacy - Westwood',
        indication: 'Anti-inflammatory / back pain',
        status: 'active',
        patientEfficacy: 2,
        sideEffects: ['Occasional GI upset'],
        notes: 'Take with food. Mild relief but limited by GI side effects.',
        refillsRemaining: 2,
    },
    {
        id: 'med-003',
        patientId: 'pt-001',
        drugName: 'Lisinopril',
        genericName: 'lisinopril',
        dose: '10mg',
        frequency: 'Daily',
        route: 'oral',
        startDate: '2020-03-15',
        prescriber: 'Dr. Patricia Nguyen',
        indication: 'Hypertension',
        status: 'active',
        patientEfficacy: 5,
        notes: 'Blood pressure well controlled.',
        refillsRemaining: 5,
    },
    {
        id: 'med-004',
        patientId: 'pt-001',
        drugName: 'Metformin',
        genericName: 'metformin HCl',
        dose: '500mg',
        frequency: 'BID',
        route: 'oral',
        startDate: '2019-08-10',
        prescriber: 'Dr. Patricia Nguyen',
        indication: 'Type 2 Diabetes',
        status: 'active',
        patientEfficacy: 4,
        notes: 'A1c well controlled at 6.8%.',
        refillsRemaining: 4,
    },
    {
        id: 'med-005',
        patientId: 'pt-001',
        drugName: 'Hydrocodone-Acetaminophen',
        genericName: 'hydrocodone/APAP',
        dose: '5/325mg',
        frequency: 'PRN every 6 hours',
        route: 'oral',
        startDate: '2025-10-01',
        stopDate: '2025-11-15',
        prescriber: 'Dr. Steven Park',
        indication: 'Breakthrough pain',
        status: 'discontinued',
        patientEfficacy: 3,
        reasonStopped: 'Patient preference - did not like how it made her feel',
        notes: 'Short course for severe flare. Discontinued by patient.',
    },

    // ---------------------------------------------------------------------------
    // James Chen (pt-002)
    // ---------------------------------------------------------------------------
    {
        id: 'med-006',
        patientId: 'pt-002',
        drugName: 'Meloxicam',
        genericName: 'meloxicam',
        dose: '15mg',
        frequency: 'Daily',
        route: 'oral',
        startDate: '2025-11-10',
        prescriber: 'Dr. William Hayes',
        pharmacy: 'Walgreens - Pasadena',
        indication: 'Anti-inflammatory',
        status: 'active',
        patientEfficacy: 2,
        notes: 'Minimal relief of arm pain.',
        refillsRemaining: 2,
    },
    {
        id: 'med-007',
        patientId: 'pt-002',
        drugName: 'Methylprednisolone Dose Pack',
        genericName: 'methylprednisolone',
        dose: '4mg tapered',
        frequency: 'Per pack instructions',
        route: 'oral',
        startDate: '2025-11-10',
        stopDate: '2025-11-16',
        prescriber: 'Dr. William Hayes',
        indication: 'Acute radiculopathy',
        status: 'discontinued',
        patientEfficacy: 3,
        reasonStopped: 'Completed course',
        notes: 'Temporary relief during taper.',
    },
    {
        id: 'med-008',
        patientId: 'pt-002',
        drugName: 'Cyclobenzaprine',
        genericName: 'cyclobenzaprine',
        dose: '10mg',
        frequency: 'TID PRN',
        route: 'oral',
        startDate: '2025-11-10',
        prescriber: 'Dr. William Hayes',
        pharmacy: 'Walgreens - Pasadena',
        indication: 'Muscle spasm',
        status: 'active',
        patientEfficacy: 3,
        sideEffects: ['Drowsiness'],
        notes: 'Uses mainly at bedtime for sleep.',
        refillsRemaining: 1,
    },

    // ---------------------------------------------------------------------------
    // Sarah Williams (pt-003)
    // ---------------------------------------------------------------------------
    {
        id: 'med-009',
        patientId: 'pt-003',
        drugName: 'Prednisone',
        genericName: 'prednisone',
        dose: '60mg tapered',
        frequency: 'Per taper schedule',
        route: 'oral',
        startDate: '2026-01-25',
        stopDate: '2026-02-01',
        prescriber: 'Dr. Amanda Foster',
        indication: 'Acute disc herniation with radiculopathy',
        status: 'discontinued',
        patientEfficacy: 1,
        reasonStopped: 'Completed course',
        notes: 'Minimal relief despite high dose.',
    },
    {
        id: 'med-010',
        patientId: 'pt-003',
        drugName: 'Hydrocodone-Acetaminophen',
        genericName: 'hydrocodone/APAP',
        dose: '5/325mg',
        frequency: 'Every 6 hours PRN',
        route: 'oral',
        startDate: '2026-01-25',
        prescriber: 'Dr. Amanda Foster',
        pharmacy: 'Rite Aid - Los Angeles',
        indication: 'Severe radicular pain',
        status: 'active',
        patientEfficacy: 2,
        notes: 'Takes edge off but significant pain remains. Awaiting surgery.',
        refillsRemaining: 0,
    },
    {
        id: 'med-011',
        patientId: 'pt-003',
        drugName: 'Gabapentin',
        genericName: 'gabapentin',
        dose: '300mg',
        frequency: 'TID',
        route: 'oral',
        startDate: '2026-01-26',
        prescriber: 'Dr. Amanda Foster',
        pharmacy: 'Rite Aid - Los Angeles',
        indication: 'Neuropathic pain',
        status: 'active',
        patientEfficacy: 2,
        sideEffects: ['Mild drowsiness'],
        refillsRemaining: 2,
    },

    // ---------------------------------------------------------------------------
    // Robert Johnson (pt-004)
    // ---------------------------------------------------------------------------
    {
        id: 'med-012',
        patientId: 'pt-004',
        drugName: 'Acetaminophen Extended Release',
        genericName: 'acetaminophen ER',
        dose: '650mg',
        frequency: 'TID',
        route: 'oral',
        startDate: '2024-06-01',
        prescriber: 'Dr. Frank Martinez',
        pharmacy: 'CVS Pharmacy - Sherman Oaks',
        indication: 'Chronic back pain',
        status: 'active',
        patientEfficacy: 2,
        notes: 'Safe option given cardiac history. Mild relief.',
        refillsRemaining: 5,
    },
    {
        id: 'med-013',
        patientId: 'pt-004',
        drugName: 'Aspirin',
        genericName: 'aspirin',
        dose: '81mg',
        frequency: 'Daily',
        route: 'oral',
        startDate: '2015-04-01',
        prescriber: 'Dr. Heart (Cardiologist)',
        indication: 'Cardiac protection post-CABG',
        status: 'active',
        patientEfficacy: 5,
        notes: 'Cardiac indication. Continue perioperatively.',
        refillsRemaining: 6,
    },
    {
        id: 'med-014',
        patientId: 'pt-004',
        drugName: 'Atorvastatin',
        genericName: 'atorvastatin',
        dose: '40mg',
        frequency: 'Daily',
        route: 'oral',
        startDate: '2015-04-01',
        prescriber: 'Dr. Heart (Cardiologist)',
        indication: 'Hyperlipidemia / cardiac protection',
        status: 'active',
        patientEfficacy: 5,
        refillsRemaining: 4,
    },
    {
        id: 'med-015',
        patientId: 'pt-004',
        drugName: 'Metoprolol Succinate',
        genericName: 'metoprolol succinate ER',
        dose: '50mg',
        frequency: 'Daily',
        route: 'oral',
        startDate: '2015-04-01',
        prescriber: 'Dr. Heart (Cardiologist)',
        indication: 'Post-CABG / rate control',
        status: 'active',
        patientEfficacy: 5,
        refillsRemaining: 4,
    },

    // ---------------------------------------------------------------------------
    // Emily Davis (pt-005)
    // ---------------------------------------------------------------------------
    {
        id: 'med-016',
        patientId: 'pt-005',
        drugName: 'Naproxen',
        genericName: 'naproxen sodium',
        dose: '500mg',
        frequency: 'BID',
        route: 'oral',
        startDate: '2025-10-15',
        prescriber: 'Dr. Rebecca Stone',
        pharmacy: 'CVS Pharmacy - Century City',
        indication: 'Neck pain',
        status: 'active',
        patientEfficacy: 1,
        notes: 'No relief of symptoms - likely not helpful for myelopathy.',
        refillsRemaining: 1,
    },
    {
        id: 'med-017',
        patientId: 'pt-005',
        drugName: 'Vitamin D3',
        genericName: 'cholecalciferol',
        dose: '2000 IU',
        frequency: 'Daily',
        route: 'oral',
        startDate: '2024-01-01',
        prescriber: 'Dr. Rebecca Stone',
        indication: 'Vitamin D deficiency',
        status: 'active',
        patientEfficacy: 4,
        notes: 'Levels now normal.',
        refillsRemaining: 6,
    },
    {
        id: 'med-018',
        patientId: 'pt-005',
        drugName: 'Calcium Carbonate',
        genericName: 'calcium carbonate',
        dose: '600mg',
        frequency: 'BID',
        route: 'oral',
        startDate: '2024-01-01',
        prescriber: 'Dr. Rebecca Stone',
        indication: 'Bone health',
        status: 'active',
        patientEfficacy: 4,
        refillsRemaining: 6,
    },
];

// Utility functions
export const getMedicationsByPatientId = (patientId: string): Medication[] => {
    return medications.filter(m => m.patientId === patientId);
};

export const getActiveMedications = (patientId: string): Medication[] => {
    return medications.filter(m => m.patientId === patientId && m.status === 'active');
};

export const getDiscontinuedMedications = (patientId: string): Medication[] => {
    return medications.filter(m => m.patientId === patientId && m.status === 'discontinued');
};

export const getPainMedications = (patientId: string): Medication[] => {
    const painIndications = ['pain', 'radiculopathy', 'inflammatory'];
    return medications.filter(m =>
        m.patientId === patientId &&
        painIndications.some(ind => m.indication.toLowerCase().includes(ind))
    );
};

export const getMedicationById = (id: string): Medication | undefined => {
    return medications.find(m => m.id === id);
};
