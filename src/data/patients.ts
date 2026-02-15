// ============================================================================
// PATIENTS DATA - SpineSense Mock Data
// ============================================================================

export interface EmergencyContact {
    name: string;
    relationship: string;
    phone: string;
}

export interface Insurance {
    carrier: string;
    memberId: string;
    groupNumber: string;
    planType: string;
}

export interface PainScore {
    location: string;
    score: number; // 0-10 NRS
    description: string;
}

export interface Symptom {
    name: string;
    severity: 'mild' | 'moderate' | 'severe';
    frequency: string;
    duration: string;
    aggravatingFactors: string[];
    relievingFactors: string[];
}

export interface NeuroFinding {
    type: 'sensory' | 'motor' | 'reflex';
    location: string;
    finding: string;
    severity: 'normal' | 'diminished' | 'absent' | 'hyperactive';
    side: 'left' | 'right' | 'bilateral';
}

export interface Treatment {
    type: 'medication' | 'injection' | 'physical_therapy' | 'chiropractic' | 'surgery' | 'other';
    name: string;
    provider?: string;
    startDate: string;
    endDate?: string;
    frequency?: string;
    response: 'none' | 'minimal' | 'moderate' | 'significant' | 'complete';
    notes?: string;
}

export interface SurgicalHistory {
    procedure: string;
    date: string;
    surgeon: string;
    facility: string;
    outcome: string;
}

export interface ImagingStudy {
    id: string;
    modality: 'MRI' | 'CT' | 'X-ray' | 'Myelogram';
    bodyRegion: string;
    date: string;
    facility: string;
    findingsSummary: string;
    keyFindings: string[];
    fullReport: string;
}

export interface RedFlag {
    flag: string;
    severity: 'warning' | 'critical';
    identified: string;
    notes: string;
}

export interface Patient {
    id: string;
    firstName: string;
    lastName: string;
    dob: string;
    age: number;
    gender: 'M' | 'F' | 'Other';
    phone: string;
    email: string;
    address: {
        street: string;
        city: string;
        state: string;
        zip: string;
    };
    insurance: Insurance;
    emergencyContact: EmergencyContact;
    pcp: {
        name: string;
        phone: string;
        fax: string;
    };
    chiefComplaint: string;
    symptomOnset: string;
    symptoms: Symptom[];
    painScores: PainScore[];
    neuroFindings: NeuroFinding[];
    treatments: Treatment[];
    surgicalHistory: SurgicalHistory[];
    imagingStudies: ImagingStudy[];
    redFlags: RedFlag[];
    assessmentStatus: 'pending' | 'in_progress' | 'completed' | 'reviewed';
    surgicalLikelihood?: number;
    lastVisit?: string;
    nextAppointment?: string;
}

// ============================================================================
// PATIENT DATA
// ============================================================================

export const patients: Patient[] = [
    // ---------------------------------------------------------------------------
    // 1. Maria Santos - Primary Demo Patient (L4-5 Stenosis)
    // ---------------------------------------------------------------------------
    {
        id: 'pt-001',
        firstName: 'Maria',
        lastName: 'Santos',
        dob: '1959-03-15',
        age: 67,
        gender: 'F',
        phone: '(310) 555-1234',
        email: 'maria.santos@email.com',
        address: {
            street: '1247 Palm Avenue',
            city: 'Los Angeles',
            state: 'CA',
            zip: '90024',
        },
        insurance: {
            carrier: 'Blue Shield of California',
            memberId: 'BSC-9847562',
            groupNumber: 'GRP-112847',
            planType: 'PPO',
        },
        emergencyContact: {
            name: 'Carlos Santos',
            relationship: 'Husband',
            phone: '(310) 555-1235',
        },
        pcp: {
            name: 'Dr. Patricia Nguyen',
            phone: '(310) 555-8900',
            fax: '(310) 555-8901',
        },
        chiefComplaint: 'Progressive low back pain and bilateral leg pain with walking, worse over 8 months',
        symptomOnset: '2025-06-01',
        symptoms: [
            {
                name: 'Low back pain',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '8 months',
                aggravatingFactors: ['Standing > 10 minutes', 'Walking > 2 blocks', 'Lumbar extension'],
                relievingFactors: ['Sitting', 'Leaning forward', 'Using shopping cart'],
            },
            {
                name: 'Bilateral leg pain (L > R)',
                severity: 'moderate',
                frequency: 'With activity',
                duration: '8 months',
                aggravatingFactors: ['Walking', 'Standing'],
                relievingFactors: ['Sitting', 'Bending forward', 'Lying with knees bent'],
            },
            {
                name: 'Left lateral foot numbness',
                severity: 'mild',
                frequency: 'Intermittent',
                duration: '6 months',
                aggravatingFactors: ['Prolonged walking'],
                relievingFactors: ['Rest'],
            },
            {
                name: 'Left calf tingling',
                severity: 'mild',
                frequency: 'Intermittent',
                duration: '6 months',
                aggravatingFactors: ['Walking', 'Standing'],
                relievingFactors: ['Sitting'],
            },
            {
                name: 'Neurogenic claudication',
                severity: 'moderate',
                frequency: 'Daily',
                duration: '8 months',
                aggravatingFactors: ['Walking > 2 blocks'],
                relievingFactors: ['Sitting', 'Flexing forward'],
            },
        ],
        painScores: [
            { location: 'Low back', score: 7, description: 'Constant aching, worse with extension' },
            { location: 'Left leg', score: 6, description: 'Burning/aching down posterior thigh and calf' },
            { location: 'Right leg', score: 4, description: 'Mild aching with prolonged walking' },
        ],
        neuroFindings: [
            { type: 'sensory', location: 'Left lateral foot (S1)', finding: 'Decreased light touch', severity: 'diminished', side: 'left' },
            { type: 'sensory', location: 'Left lateral calf (L5)', finding: 'Tingling reported', severity: 'diminished', side: 'left' },
            { type: 'motor', location: 'Left EHL (L5)', finding: 'Mild weakness 4/5', severity: 'diminished', side: 'left' },
            { type: 'reflex', location: 'Achilles bilateral', finding: 'Present and symmetric', severity: 'normal', side: 'bilateral' },
            { type: 'reflex', location: 'Patellar bilateral', finding: 'Present and symmetric', severity: 'normal', side: 'bilateral' },
        ],
        treatments: [
            {
                type: 'physical_therapy',
                name: 'Lumbar stabilization and flexion-based program',
                provider: 'Excel Physical Therapy',
                startDate: '2025-06-15',
                endDate: '2025-09-15',
                frequency: '2x/week for 12 weeks',
                response: 'minimal',
                notes: 'Completed 24 sessions. Modest improvement in core strength, minimal pain relief.',
            },
            {
                type: 'injection',
                name: 'L4-5 Epidural Steroid Injection #1',
                provider: 'Dr. Steven Park, Pain Management',
                startDate: '2025-08-20',
                response: 'moderate',
                notes: '50% pain relief for 3 weeks, then gradual return to baseline.',
            },
            {
                type: 'injection',
                name: 'L4-5 Epidural Steroid Injection #2',
                provider: 'Dr. Steven Park, Pain Management',
                startDate: '2025-10-15',
                response: 'minimal',
                notes: 'Only 25% relief lasting 10 days.',
            },
            {
                type: 'medication',
                name: 'Gabapentin 300mg TID',
                startDate: '2025-07-01',
                frequency: 'Three times daily',
                response: 'minimal',
                notes: 'Mild neuropathic symptom improvement, some drowsiness.',
            },
            {
                type: 'medication',
                name: 'Naproxen 500mg BID',
                startDate: '2025-06-01',
                frequency: 'Twice daily',
                response: 'minimal',
                notes: 'Mild relief, GI upset limits higher doses.',
            },
        ],
        surgicalHistory: [
            {
                procedure: 'Laparoscopic cholecystectomy',
                date: '2018-04-12',
                surgeon: 'Dr. Robert Kim',
                facility: 'Cedars-Sinai Medical Center',
                outcome: 'Uneventful recovery',
            },
        ],
        imagingStudies: [
            {
                id: 'img-001',
                modality: 'MRI',
                bodyRegion: 'Lumbar Spine',
                date: '2025-11-20',
                facility: 'UCLA Radiology',
                findingsSummary: 'Moderate-to-severe central stenosis at L4-5 with ligamentum flavum hypertrophy and bilateral facet arthropathy.',
                keyFindings: [
                    'L4-5: Moderate-to-severe central stenosis (AP canal diameter 7mm)',
                    'Ligamentum flavum hypertrophy bilateral',
                    'Bilateral facet arthropathy with hypertrophy',
                    'Mild disc desiccation L3-4, L4-5, L5-S1',
                    'No disc herniation',
                    'Conus terminates at L1, normal signal',
                ],
                fullReport: `MRI LUMBAR SPINE WITHOUT CONTRAST

CLINICAL HISTORY: 67-year-old female with progressive low back pain and bilateral leg pain with walking, neurogenic claudication symptoms.

TECHNIQUE: Sagittal T1, T2, and STIR sequences. Axial T1 and T2 sequences through L3-S1.

FINDINGS:

ALIGNMENT: Normal lumbar lordosis. No spondylolisthesis.

VERTEBRAL BODIES: Normal height and signal. No compression fractures. No marrow signal abnormality.

INTERVERTEBRAL DISCS:
- L1-2, L2-3: Normal disc height and signal.
- L3-4: Mild disc desiccation. Mild broad-based disc bulge without significant stenosis.
- L4-5: Moderate disc desiccation. Broad-based disc bulge contributing to central stenosis.
- L5-S1: Mild disc desiccation. Small central disc protrusion without significant stenosis.

CENTRAL CANAL:
- L4-5: MODERATE-TO-SEVERE CENTRAL STENOSIS. AP canal diameter measures approximately 7mm (normal >12mm). Caused by combination of disc bulge, ligamentum flavum hypertrophy, and facet hypertrophy.
- Other levels: Patent.

NEURAL FORAMINA:
- L4-5: Mild bilateral foraminal narrowing secondary to facet hypertrophy.
- Other levels: Patent.

FACET JOINTS: Moderate bilateral facet arthropathy at L4-5 with joint hypertrophy and small joint effusions. Mild facet arthropathy L3-4 and L5-S1.

PARASPINAL SOFT TISSUES: Unremarkable.

CONUS MEDULLARIS: Normal position (L1 level) and signal intensity.

IMPRESSION:
1. Moderate-to-severe central stenosis at L4-5 secondary to disc bulge, ligamentum flavum hypertrophy, and bilateral facet arthropathy. AP canal diameter approximately 7mm.
2. Mild bilateral foraminal narrowing at L4-5.
3. Multilevel mild degenerative disc disease.
4. Clinical correlation for neurogenic claudication symptoms recommended.`,
            },
            {
                id: 'img-002',
                modality: 'X-ray',
                bodyRegion: 'Lumbar Spine',
                date: '2025-06-10',
                facility: 'Santa Monica Imaging',
                findingsSummary: 'Degenerative changes L4-5, no instability on flexion-extension views.',
                keyFindings: [
                    'Maintained lumbar lordosis',
                    'Disc space narrowing at L4-5',
                    'Facet arthropathy L4-5',
                    'No spondylolisthesis',
                    'Stable alignment on flexion-extension',
                ],
                fullReport: `LUMBAR SPINE RADIOGRAPHS WITH FLEXION-EXTENSION VIEWS

CLINICAL HISTORY: Low back pain, rule out instability.

FINDINGS:
AP view: Normal alignment. Five lumbar-type vertebrae. Mild degenerative changes.
Lateral view: Normal lumbar lordosis. Disc space narrowing at L4-5. Facet arthropathy at L4-5. No spondylolisthesis.
Flexion view: No abnormal motion. L4-5 disc space stable.
Extension view: No abnormal motion. No instability.

IMPRESSION:
1. Degenerative changes at L4-5 with disc space narrowing and facet arthropathy.
2. No evidence of instability on dynamic views.`,
            },
        ],
        redFlags: [],
        assessmentStatus: 'completed',
        surgicalLikelihood: 72,
        lastVisit: '2026-02-03',
        nextAppointment: '2026-02-14',
    },

    // ---------------------------------------------------------------------------
    // 2. James Chen - Cervical Disc Herniation
    // ---------------------------------------------------------------------------
    {
        id: 'pt-002',
        firstName: 'James',
        lastName: 'Chen',
        dob: '1981-07-22',
        age: 45,
        gender: 'M',
        phone: '(626) 555-7890',
        email: 'james.chen@techcorp.com',
        address: {
            street: '892 Oak Street',
            city: 'Pasadena',
            state: 'CA',
            zip: '91101',
        },
        insurance: {
            carrier: 'Aetna',
            memberId: 'AET-4521789',
            groupNumber: 'TECH-9000',
            planType: 'HMO',
        },
        emergencyContact: {
            name: 'Linda Chen',
            relationship: 'Wife',
            phone: '(626) 555-7891',
        },
        pcp: {
            name: 'Dr. William Hayes',
            phone: '(626) 555-4000',
            fax: '(626) 555-4001',
        },
        chiefComplaint: 'Left arm pain and numbness radiating from neck, 3 months duration',
        symptomOnset: '2025-11-07',
        symptoms: [
            {
                name: 'Left arm radicular pain',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '3 months',
                aggravatingFactors: ['Neck extension', 'Looking up', 'Driving'],
                relievingFactors: ['Placing arm overhead', 'Ice', 'NSAIDs'],
            },
            {
                name: 'Left hand numbness',
                severity: 'mild',
                frequency: 'Intermittent',
                duration: '2 months',
                aggravatingFactors: ['Typing', 'Holding phone'],
                relievingFactors: ['Shaking hand', 'Rest'],
            },
            {
                name: 'Neck stiffness',
                severity: 'mild',
                frequency: 'Daily',
                duration: '3 months',
                aggravatingFactors: ['Computer work', 'Morning'],
                relievingFactors: ['Heat', 'Stretching'],
            },
        ],
        painScores: [
            { location: 'Neck', score: 4, description: 'Stiff, achy' },
            { location: 'Left arm', score: 5, description: 'Sharp, shooting down lateral arm to thumb' },
        ],
        neuroFindings: [
            { type: 'sensory', location: 'Left thumb and index finger (C6)', finding: 'Decreased light touch', severity: 'diminished', side: 'left' },
            { type: 'motor', location: 'Left biceps (C5-6)', finding: 'Full strength 5/5', severity: 'normal', side: 'left' },
            { type: 'motor', location: 'Left wrist extension (C6)', finding: 'Mild weakness 4+/5', severity: 'diminished', side: 'left' },
            { type: 'reflex', location: 'Left biceps (C5-6)', finding: 'Diminished 1+', severity: 'diminished', side: 'left' },
        ],
        treatments: [
            {
                type: 'physical_therapy',
                name: 'Cervical traction and stabilization',
                provider: 'PhysioWorks',
                startDate: '2025-11-20',
                frequency: '2x/week',
                response: 'moderate',
                notes: 'Ongoing, 8 sessions completed. Some improvement in neck mobility.',
            },
            {
                type: 'medication',
                name: 'Methylprednisolone dose pack',
                startDate: '2025-11-10',
                endDate: '2025-11-16',
                response: 'moderate',
                notes: 'Temporary relief during taper.',
            },
            {
                type: 'medication',
                name: 'Meloxicam 15mg daily',
                startDate: '2025-11-10',
                frequency: 'Once daily',
                response: 'minimal',
            },
        ],
        surgicalHistory: [],
        imagingStudies: [
            {
                id: 'img-003',
                modality: 'MRI',
                bodyRegion: 'Cervical Spine',
                date: '2025-12-01',
                facility: 'Huntington Memorial Imaging',
                findingsSummary: 'Left paracentral disc herniation at C5-6 with left foraminal stenosis and C6 nerve root compression.',
                keyFindings: [
                    'C5-6: Left paracentral disc herniation',
                    'Left C6 nerve root compression',
                    'Left foraminal stenosis',
                    'No cord compression',
                    'No myelomalacia',
                ],
                fullReport: `MRI CERVICAL SPINE WITHOUT CONTRAST

CLINICAL HISTORY: 45-year-old male with left arm pain and numbness, 3 months.

TECHNIQUE: Sagittal and axial T1 and T2 sequences.

FINDINGS:
ALIGNMENT: Normal cervical lordosis. No listhesis.

C5-6: LEFT PARACENTRAL DISC HERNIATION measuring approximately 4mm, causing effacement of the left lateral recess and compression of the exiting left C6 nerve root. Left foraminal stenosis. No central cord compression.

Other levels: Mild disc bulging C4-5, C6-7 without significant stenosis.

SPINAL CORD: Normal signal throughout. No myelomalacia.

IMPRESSION:
1. Left paracentral disc herniation at C5-6 with left C6 nerve root compression.
2. Left foraminal stenosis at C5-6.
3. Correlates with reported left C6 radiculopathy symptoms.`,
            },
        ],
        redFlags: [],
        assessmentStatus: 'completed',
        surgicalLikelihood: 45,
        lastVisit: '2026-01-15',
        nextAppointment: '2026-02-12',
    },

    // ---------------------------------------------------------------------------
    // 3. Sarah Williams - Acute L5-S1 Herniation (Urgent)
    // ---------------------------------------------------------------------------
    {
        id: 'pt-003',
        firstName: 'Sarah',
        lastName: 'Williams',
        dob: '1992-01-28',
        age: 34,
        gender: 'F',
        phone: '(213) 555-2345',
        email: 'sarah.williams@gmail.com',
        address: {
            street: '456 Wilshire Blvd, Apt 12B',
            city: 'Los Angeles',
            state: 'CA',
            zip: '90010',
        },
        insurance: {
            carrier: 'United Healthcare',
            memberId: 'UHC-8834521',
            groupNumber: 'MED-5500',
            planType: 'PPO',
        },
        emergencyContact: {
            name: 'Michael Williams',
            relationship: 'Brother',
            phone: '(213) 555-2346',
        },
        pcp: {
            name: 'Dr. Amanda Foster',
            phone: '(213) 555-6000',
            fax: '(213) 555-6001',
        },
        chiefComplaint: 'Severe right leg pain with progressive weakness, acute onset 2 weeks ago',
        symptomOnset: '2026-01-24',
        symptoms: [
            {
                name: 'Right leg radicular pain',
                severity: 'severe',
                frequency: 'Constant',
                duration: '2 weeks',
                aggravatingFactors: ['Any movement', 'Sitting', 'Coughing', 'Bearing down'],
                relievingFactors: ['Nothing helps', 'Lying on side with knees bent slightly'],
            },
            {
                name: 'Right foot drop',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '5 days',
                aggravatingFactors: ['Walking'],
                relievingFactors: ['None'],
            },
            {
                name: 'Right foot numbness',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '1 week',
                aggravatingFactors: [],
                relievingFactors: [],
            },
        ],
        painScores: [
            { location: 'Low back', score: 6, description: 'Aching' },
            { location: 'Right leg', score: 9, description: 'Severe shooting pain down back of leg to foot' },
        ],
        neuroFindings: [
            { type: 'sensory', location: 'Right dorsal foot (L5)', finding: 'Decreased to light touch', severity: 'diminished', side: 'right' },
            { type: 'motor', location: 'Right ankle dorsiflexion (L5)', finding: 'Weakness 3/5', severity: 'diminished', side: 'right' },
            { type: 'motor', location: 'Right EHL (L5)', finding: 'Weakness 2/5', severity: 'diminished', side: 'right' },
            { type: 'motor', location: 'Right toe extension (L5)', finding: 'Weakness 3/5', severity: 'diminished', side: 'right' },
            { type: 'reflex', location: 'Right Achilles (S1)', finding: 'Present', severity: 'normal', side: 'right' },
        ],
        treatments: [
            {
                type: 'medication',
                name: 'Prednisone taper',
                startDate: '2026-01-25',
                endDate: '2026-02-01',
                response: 'minimal',
                notes: 'Minimal relief of radicular symptoms.',
            },
            {
                type: 'medication',
                name: 'Hydrocodone-acetaminophen 5/325 PRN',
                startDate: '2026-01-25',
                frequency: 'Every 6 hours as needed',
                response: 'moderate',
                notes: 'Takes edge off but significant pain remains.',
            },
        ],
        surgicalHistory: [],
        imagingStudies: [
            {
                id: 'img-004',
                modality: 'MRI',
                bodyRegion: 'Lumbar Spine',
                date: '2026-01-28',
                facility: 'LA Urgent Imaging',
                findingsSummary: 'Large right paracentral disc extrusion at L5-S1 with severe right S1 nerve root compression and displacement.',
                keyFindings: [
                    'L5-S1: Large right paracentral disc extrusion (8mm)',
                    'Severe right S1 nerve root compression',
                    'Nerve root displaced and flattened',
                    'No cauda equina compression',
                    'Disc fragment may have migrated inferiorly',
                ],
                fullReport: `MRI LUMBAR SPINE WITHOUT CONTRAST - URGENT

CLINICAL HISTORY: 34-year-old female with acute right leg pain and progressive foot weakness.

FINDINGS:
L5-S1: LARGE RIGHT PARACENTRAL DISC EXTRUSION measuring approximately 8mm in AP dimension, causing severe compression and displacement of the right S1 nerve root. A component appears to have migrated inferiorly behind the S1 body. The right lateral recess is severely narrowed.

Central canal remains patent. No evidence of cauda equina compression. No abnormal cord signal.

IMPRESSION:
1. Large right paracentral disc extrusion at L5-S1 with severe S1 nerve root compression.
2. Given progressive motor weakness, suggest urgent surgical consultation.`,
            },
        ],
        redFlags: [
            {
                flag: 'Progressive motor weakness',
                severity: 'critical',
                identified: '2026-01-30',
                notes: 'Foot dorsiflexion 3/5 and worsening. Urgent surgical evaluation needed.',
            },
        ],
        assessmentStatus: 'completed',
        surgicalLikelihood: 92,
        lastVisit: '2026-02-05',
        nextAppointment: '2026-02-07',
    },

    // ---------------------------------------------------------------------------
    // 4. Robert Johnson - Degenerative Scoliosis (Complex)
    // ---------------------------------------------------------------------------
    {
        id: 'pt-004',
        firstName: 'Robert',
        lastName: 'Johnson',
        dob: '1954-05-10',
        age: 72,
        gender: 'M',
        phone: '(818) 555-4567',
        email: 'rjohnson1954@aol.com',
        address: {
            street: '7890 Valley Vista Blvd',
            city: 'Sherman Oaks',
            state: 'CA',
            zip: '91403',
        },
        insurance: {
            carrier: 'Medicare/AARP Supplement',
            memberId: 'MED-7845123-A',
            groupNumber: 'AARP-2200',
            planType: 'Medicare Advantage',
        },
        emergencyContact: {
            name: 'Susan Johnson',
            relationship: 'Wife',
            phone: '(818) 555-4568',
        },
        pcp: {
            name: 'Dr. Frank Martinez',
            phone: '(818) 555-2200',
            fax: '(818) 555-2201',
        },
        chiefComplaint: 'Progressive spinal deformity with difficulty standing upright, chronic low back pain',
        symptomOnset: '2022-01-01',
        symptoms: [
            {
                name: 'Low back pain',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '4+ years',
                aggravatingFactors: ['Standing', 'Walking > 1 block', 'Fatigue'],
                relievingFactors: ['Sitting', 'Leaning on cart', 'Pain medication'],
            },
            {
                name: 'Postural imbalance / forward lean',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '3 years',
                aggravatingFactors: ['End of day', 'Long walks'],
                relievingFactors: ['Sitting', 'Using cane'],
            },
            {
                name: 'Bilateral leg fatigue',
                severity: 'moderate',
                frequency: 'With activity',
                duration: '2 years',
                aggravatingFactors: ['Walking', 'Standing'],
                relievingFactors: ['Rest'],
            },
        ],
        painScores: [
            { location: 'Low back', score: 6, description: 'Constant aching, worse with activity' },
            { location: 'Bilateral legs', score: 4, description: 'Fatigue and heaviness with walking' },
        ],
        neuroFindings: [
            { type: 'motor', location: 'Bilateral lower extremities', finding: 'Symmetric strength 5/5', severity: 'normal', side: 'bilateral' },
            { type: 'sensory', location: 'Bilateral feet', finding: 'Mild decreased sensation (diabetic component)', severity: 'diminished', side: 'bilateral' },
            { type: 'reflex', location: 'Bilateral Achilles', finding: 'Diminished 1+ (diabetic component)', severity: 'diminished', side: 'bilateral' },
        ],
        treatments: [
            {
                type: 'physical_therapy',
                name: 'Core strengthening and postural training',
                provider: 'Valley PT',
                startDate: '2024-06-01',
                endDate: '2024-12-01',
                frequency: '2x/week',
                response: 'minimal',
                notes: 'Limited improvement due to structural deformity.',
            },
            {
                type: 'injection',
                name: 'SI joint injections bilateral',
                provider: 'Dr. Park, Pain Management',
                startDate: '2025-03-15',
                response: 'minimal',
                notes: 'Minimal relief.',
            },
            {
                type: 'other',
                name: 'Custom thoracolumbosacral orthosis (TLSO)',
                startDate: '2025-06-01',
                response: 'moderate',
                notes: 'Provides support but uncomfortable for extended wear.',
            },
        ],
        surgicalHistory: [
            {
                procedure: 'Total knee arthroplasty, right',
                date: '2019-08-15',
                surgeon: 'Dr. Alan Woods',
                facility: 'Sherman Oaks Hospital',
                outcome: 'Good outcome',
            },
            {
                procedure: 'Coronary artery bypass graft x3',
                date: '2015-03-20',
                surgeon: 'Dr. James Heart',
                facility: 'Cedars-Sinai',
                outcome: 'Uncomplicated recovery',
            },
        ],
        imagingStudies: [
            {
                id: 'img-005',
                modality: 'X-ray',
                bodyRegion: 'Scoliosis series',
                date: '2025-12-10',
                facility: 'Sherman Oaks Imaging',
                findingsSummary: 'Progressive degenerative lumbar scoliosis with Cobb angle 35°, sagittal imbalance.',
                keyFindings: [
                    'Lumbar scoliosis convex left, Cobb angle 35°',
                    'Apex at L3',
                    'Sagittal vertical axis +8cm',
                    'Pelvic incidence-lumbar lordosis mismatch',
                    'Multilevel disc degeneration',
                    'No listhesis',
                ],
                fullReport: `SCOLIOSIS RADIOGRAPH SERIES

CLINICAL HISTORY: 72-year-old male with progressive spinal deformity and back pain.

FINDINGS:
Standing full-spine radiographs demonstrate:
- Degenerative lumbar scoliosis with left convex curve
- Cobb angle measures 35° (L1-L5)
- Apex at L3 with rotatory subluxation
- Sagittal vertical axis (SVA) measures +8cm (positive imbalance)
- Pelvic incidence 55°, lumbar lordosis 25° (mismatch 30°)
- Thoracic kyphosis 45°

IMPRESSION:
1. Progressive degenerative lumbar scoliosis with Cobb angle 35°.
2. Significant sagittal imbalance (SVA +8cm).
3. PI-LL mismatch indicates flat-back deformity.
4. Complex deformity - surgical planning imaging recommended if operative candidate.`,
            },
        ],
        redFlags: [],
        assessmentStatus: 'completed',
        surgicalLikelihood: 55,
        lastVisit: '2026-01-20',
        nextAppointment: '2026-02-20',
    },

    // ---------------------------------------------------------------------------
    // 5. Emily Davis - Cervical Myelopathy (RED FLAG)
    // ---------------------------------------------------------------------------
    {
        id: 'pt-005',
        firstName: 'Emily',
        lastName: 'Davis',
        dob: '1974-09-03',
        age: 52,
        gender: 'F',
        phone: '(424) 555-6789',
        email: 'emily.davis@lawfirm.com',
        address: {
            street: '2100 Century Park East, Suite 1500',
            city: 'Los Angeles',
            state: 'CA',
            zip: '90067',
        },
        insurance: {
            carrier: 'Cigna',
            memberId: 'CIG-9912345',
            groupNumber: 'LAW-7700',
            planType: 'PPO',
        },
        emergencyContact: {
            name: 'Thomas Davis',
            relationship: 'Husband',
            phone: '(424) 555-6790',
        },
        pcp: {
            name: 'Dr. Rebecca Stone',
            phone: '(424) 555-3300',
            fax: '(424) 555-3301',
        },
        chiefComplaint: 'Progressive gait instability, hand clumsiness, and neck pain for 4 months',
        symptomOnset: '2025-10-07',
        symptoms: [
            {
                name: 'Gait instability',
                severity: 'moderate',
                frequency: 'Constant',
                duration: '4 months',
                aggravatingFactors: ['Walking in dark', 'Uneven surfaces', 'Looking down at phone'],
                relievingFactors: ['Using handrail', 'Walking slowly'],
            },
            {
                name: 'Hand clumsiness',
                severity: 'moderate',
                frequency: 'Daily',
                duration: '3 months',
                aggravatingFactors: ['Fine motor tasks', 'Buttoning clothes', 'Writing'],
                relievingFactors: ['None'],
            },
            {
                name: 'Neck pain',
                severity: 'mild',
                frequency: 'Intermittent',
                duration: '4 months',
                aggravatingFactors: ['Looking up', 'Prolonged positioning'],
                relievingFactors: ['Rest', 'Heat'],
            },
            {
                name: 'Bilateral hand numbness',
                severity: 'mild',
                frequency: 'Intermittent',
                duration: '2 months',
                aggravatingFactors: ['Typing'],
                relievingFactors: ['Shaking hands'],
            },
        ],
        painScores: [
            { location: 'Neck', score: 3, description: 'Mild stiffness and aching' },
        ],
        neuroFindings: [
            { type: 'motor', location: 'Bilateral hand intrinsics', finding: 'Mild weakness 4/5', severity: 'diminished', side: 'bilateral' },
            { type: 'motor', location: 'Bilateral grip strength', finding: 'Reduced, difficulty with grasp-release', severity: 'diminished', side: 'bilateral' },
            { type: 'reflex', location: 'Bilateral biceps', finding: 'Hyperreflexic 3+', severity: 'hyperactive', side: 'bilateral' },
            { type: 'reflex', location: 'Bilateral triceps', finding: 'Hyperreflexic 3+', severity: 'hyperactive', side: 'bilateral' },
            { type: 'reflex', location: 'Bilateral patellar', finding: 'Hyperreflexic 3+', severity: 'hyperactive', side: 'bilateral' },
            { type: 'reflex', location: 'Hoffmann sign', finding: 'Positive bilateral', severity: 'hyperactive', side: 'bilateral' },
            { type: 'sensory', location: 'Bilateral hands', finding: 'Diminished light touch', severity: 'diminished', side: 'bilateral' },
        ],
        treatments: [
            {
                type: 'medication',
                name: 'Naproxen 500mg BID',
                startDate: '2025-10-15',
                frequency: 'Twice daily',
                response: 'none',
                notes: 'No relief of symptoms.',
            },
            {
                type: 'physical_therapy',
                name: 'Cervical PT (discontinued)',
                provider: 'ProMotion PT',
                startDate: '2025-11-01',
                endDate: '2025-11-15',
                response: 'none',
                notes: 'Discontinued after 4 sessions due to lack of improvement and concern for myelopathy.',
            },
        ],
        surgicalHistory: [
            {
                procedure: 'Cesarean section x2',
                date: '2005-06-15',
                surgeon: 'Dr. Lisa Wong',
                facility: 'UCLA Medical Center',
                outcome: 'Uncomplicated',
            },
        ],
        imagingStudies: [
            {
                id: 'img-006',
                modality: 'MRI',
                bodyRegion: 'Cervical Spine',
                date: '2025-12-20',
                facility: 'UCLA Radiology',
                findingsSummary: 'Multilevel cervical stenosis C3-6 with cord compression and T2 signal change within the cord at C4-5.',
                keyFindings: [
                    'C3-4: Moderate stenosis, cord abutment',
                    'C4-5: Severe stenosis with CORD COMPRESSION',
                    'C4-5: T2 hyperintense signal in cord (MYELOMALACIA)',
                    'C5-6: Moderate stenosis, cord abutment',
                    'Disc-osteophyte complexes C3-6',
                    'Cord flattened at C4-5',
                ],
                fullReport: `MRI CERVICAL SPINE WITHOUT CONTRAST

CLINICAL HISTORY: 52-year-old female with progressive gait disturbance, hand clumsiness, and hyperreflexia. Rule out myelopathy.

TECHNIQUE: Sagittal and axial T1 and T2 weighted sequences.

FINDINGS:

ALIGNMENT: Straightening of normal cervical lordosis. No listhesis.

C3-4: Disc-osteophyte complex with moderate central stenosis. Cord is abutted but not significantly compressed.

C4-5: Large disc-osteophyte complex causing SEVERE CENTRAL STENOSIS with cord compression. The spinal cord is flattened with AP diameter of approximately 5mm. THERE IS ABNORMAL T2 HYPERINTENSE SIGNAL WITHIN THE CORD AT THIS LEVEL CONSISTENT WITH MYELOMALACIA.

C5-6: Disc-osteophyte complex with moderate central stenosis. Cord abutment present.

C6-7: Mild degenerative changes without significant stenosis.

IMPRESSION:
1. SEVERE CENTRAL STENOSIS AT C4-5 WITH CORD COMPRESSION AND MYELOMALACIA.
2. Multilevel cervical stenosis C3-6.
3. Findings consistent with cervical spondylotic myelopathy.
4. URGENT SURGICAL CONSULTATION RECOMMENDED.`,
            },
        ],
        redFlags: [
            {
                flag: 'Cervical myelopathy with cord compression',
                severity: 'critical',
                identified: '2025-12-20',
                notes: 'MRI shows cord compression at C4-5 with T2 signal change (myelomalacia). Urgent surgical consultation required.',
            },
            {
                flag: 'Progressive gait instability',
                severity: 'critical',
                identified: '2026-01-10',
                notes: 'Gait has worsened over past 4 months. Upper motor neuron signs present.',
            },
            {
                flag: 'Upper motor neuron signs',
                severity: 'critical',
                identified: '2026-01-10',
                notes: 'Positive Hoffmann sign bilateral, hyperreflexia in all four extremities.',
            },
        ],
        assessmentStatus: 'completed',
        surgicalLikelihood: 88,
        lastVisit: '2026-02-01',
        nextAppointment: '2026-02-08',
    },
];

// Utility functions
export const getPatientById = (id: string): Patient | undefined => {
    return patients.find(p => p.id === id);
};

export const getPatientsByStatus = (status: Patient['assessmentStatus']): Patient[] => {
    return patients.filter(p => p.assessmentStatus === status);
};

export const getPatientsWithRedFlags = (): Patient[] => {
    return patients.filter(p => p.redFlags.length > 0);
};

export const getUrgentPatients = (): Patient[] => {
    return patients.filter(p => p.surgicalLikelihood && p.surgicalLikelihood >= 80);
};
