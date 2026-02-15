// ============================================================================
// IMAGING DATA - SpineSense Mock Data
// Imaging studies for all 5 patients (3-4 studies each)
// ============================================================================

export interface ImagingStudy {
    id: string;
    patientId: string;
    modality: 'MRI' | 'CT' | 'X-ray' | 'Myelogram';
    bodyRegion: string;
    date: string;
    facility: {
        name: string;
        address: string;
        phone: string;
    };
    orderingPhysician: string;
    readingRadiologist: string;
    findingsSummary: string;
    keyFindings: string[];
    impression: string[];
    fullReport: string;
    studyStatus: 'completed' | 'pending' | 'preliminary';
    criticalFinding: boolean;
    imageCount?: number;
}

// ============================================================================
// IMAGING STUDIES
// ============================================================================

export const imagingStudies: ImagingStudy[] = [
    // ---------------------------------------------------------------------------
    // Maria Santos (pt-001) - 3 studies
    // ---------------------------------------------------------------------------
    {
        id: 'img-001',
        patientId: 'pt-001',
        modality: 'MRI',
        bodyRegion: 'Lumbar Spine',
        date: '2025-11-20',
        facility: {
            name: 'UCLA Radiology',
            address: '757 Westwood Plaza, Los Angeles, CA 90095',
            phone: '(310) 825-9111',
        },
        orderingPhysician: 'Dr. Patricia Nguyen',
        readingRadiologist: 'Dr. Robert Chen, MD',
        findingsSummary: 'Moderate-to-severe central stenosis at L4-5 with ligamentum flavum hypertrophy and bilateral facet arthropathy.',
        keyFindings: [
            'L4-5: Moderate-to-severe central stenosis',
            'AP canal diameter 7mm (normal >12mm)',
            'Ligamentum flavum hypertrophy bilateral',
            'Bilateral facet arthropathy with hypertrophy',
            'Mild disc desiccation L3-4, L4-5, L5-S1',
            'No disc herniation',
            'Conus terminates at L1, normal signal',
        ],
        impression: [
            'Moderate-to-severe central stenosis at L4-5 secondary to disc bulge, ligamentum flavum hypertrophy, and bilateral facet arthropathy',
            'Mild bilateral foraminal narrowing at L4-5',
            'Multilevel mild degenerative disc disease',
        ],
        fullReport: 'See patients.ts for full report text - MRI Lumbar Spine without contrast.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 84,
    },
    {
        id: 'img-002',
        patientId: 'pt-001',
        modality: 'X-ray',
        bodyRegion: 'Lumbar Spine with Flexion-Extension',
        date: '2025-06-10',
        facility: {
            name: 'Santa Monica Imaging',
            address: '1223 Wilshire Blvd, Santa Monica, CA 90403',
            phone: '(310) 458-5600',
        },
        orderingPhysician: 'Dr. Patricia Nguyen',
        readingRadiologist: 'Dr. Sarah Park, MD',
        findingsSummary: 'Degenerative changes L4-5, no instability on flexion-extension views.',
        keyFindings: [
            'Maintained lumbar lordosis',
            'Disc space narrowing at L4-5',
            'Facet arthropathy L4-5',
            'No spondylolisthesis',
            'Stable alignment on flexion-extension',
        ],
        impression: [
            'Degenerative changes at L4-5 with disc space narrowing and facet arthropathy',
            'No evidence of instability on dynamic views',
        ],
        fullReport: 'See patients.ts for full report text.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 4,
    },

    // ---------------------------------------------------------------------------
    // James Chen (pt-002) - 3 studies
    // ---------------------------------------------------------------------------
    {
        id: 'img-003',
        patientId: 'pt-002',
        modality: 'MRI',
        bodyRegion: 'Cervical Spine',
        date: '2025-12-01',
        facility: {
            name: 'Huntington Memorial Imaging',
            address: '100 W California Blvd, Pasadena, CA 91105',
            phone: '(626) 397-5000',
        },
        orderingPhysician: 'Dr. William Hayes',
        readingRadiologist: 'Dr. Michael Wong, MD',
        findingsSummary: 'Left paracentral disc herniation at C5-6 with left foraminal stenosis and C6 nerve root compression.',
        keyFindings: [
            'C5-6: Left paracentral disc herniation (4mm)',
            'Left C6 nerve root compression',
            'Left foraminal stenosis',
            'No central cord compression',
            'No myelomalacia',
            'C3-4, C4-5: Mild disc bulging',
        ],
        impression: [
            'Left paracentral disc herniation at C5-6 with left C6 nerve root compression',
            'Left foraminal stenosis at C5-6',
            'Correlates with reported left C6 radiculopathy symptoms',
        ],
        fullReport: 'See patients.ts for full report text.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 62,
    },
    {
        id: 'img-007',
        patientId: 'pt-002',
        modality: 'X-ray',
        bodyRegion: 'Cervical Spine',
        date: '2025-11-08',
        facility: {
            name: 'Pasadena Imaging Center',
            address: '300 S Fair Oaks Ave, Pasadena, CA 91105',
            phone: '(626) 793-7300',
        },
        orderingPhysician: 'Dr. William Hayes',
        readingRadiologist: 'Dr. Lisa Anderson, MD',
        findingsSummary: 'Mild degenerative changes C5-6, C6-7. No acute abnormality.',
        keyFindings: [
            'Normal cervical alignment',
            'Mild disc space narrowing C5-6',
            'Mild osteophyte formation C5-6, C6-7',
            'No fracture or dislocation',
        ],
        impression: [
            'Mild degenerative cervical spondylosis',
            'Consider MRI for clinical radiculopathy',
        ],
        fullReport: 'Standard cervical spine X-ray report. Normal alignment, mild degenerative changes.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 3,
    },

    // ---------------------------------------------------------------------------
    // Sarah Williams (pt-003) - 2 studies
    // ---------------------------------------------------------------------------
    {
        id: 'img-004',
        patientId: 'pt-003',
        modality: 'MRI',
        bodyRegion: 'Lumbar Spine',
        date: '2026-01-28',
        facility: {
            name: 'LA Urgent Imaging',
            address: '4500 Sunset Blvd, Los Angeles, CA 90027',
            phone: '(323) 913-4000',
        },
        orderingPhysician: 'Dr. Amanda Foster',
        readingRadiologist: 'Dr. James Martinez, MD',
        findingsSummary: 'Large right paracentral disc extrusion at L5-S1 with severe right S1 nerve root compression and displacement.',
        keyFindings: [
            'L5-S1: Large right paracentral disc extrusion (8mm)',
            'Severe right S1 nerve root compression',
            'Nerve root displaced and flattened',
            'Component migrated inferiorly',
            'No cauda equina compression',
            'Right lateral recess severely narrowed',
        ],
        impression: [
            'Large right paracentral disc extrusion at L5-S1 with severe S1 nerve root compression',
            'URGENT: Given progressive motor weakness, suggest urgent surgical consultation',
        ],
        fullReport: 'See patients.ts for full report text.',
        studyStatus: 'completed',
        criticalFinding: true,
        imageCount: 72,
    },
    {
        id: 'img-008',
        patientId: 'pt-003',
        modality: 'X-ray',
        bodyRegion: 'Lumbar Spine',
        date: '2026-01-25',
        facility: {
            name: 'UCLA ER Radiology',
            address: '757 Westwood Plaza, Los Angeles, CA 90095',
            phone: '(310) 825-9111',
        },
        orderingPhysician: 'Dr. ER Physician',
        readingRadiologist: 'Dr. Resident Reading, MD',
        findingsSummary: 'No fracture. Mild disc space narrowing L5-S1.',
        keyFindings: [
            'Normal alignment',
            'No fracture or subluxation',
            'Mild L5-S1 disc space narrowing',
        ],
        impression: [
            'No acute osseous abnormality',
            'Recommend MRI given clinical presentation',
        ],
        fullReport: 'Emergency lumbar X-ray to rule out fracture. Negative for acute findings.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 2,
    },

    // ---------------------------------------------------------------------------
    // Robert Johnson (pt-004) - 3 studies
    // ---------------------------------------------------------------------------
    {
        id: 'img-005',
        patientId: 'pt-004',
        modality: 'X-ray',
        bodyRegion: 'Scoliosis Series (Full Spine)',
        date: '2025-12-10',
        facility: {
            name: 'Sherman Oaks Imaging',
            address: '4955 Van Nuys Blvd, Sherman Oaks, CA 91403',
            phone: '(818) 385-5500',
        },
        orderingPhysician: 'Dr. Frank Martinez',
        readingRadiologist: 'Dr. Robert Spinespecialist, MD',
        findingsSummary: 'Progressive degenerative lumbar scoliosis with Cobb angle 35°, significant sagittal imbalance.',
        keyFindings: [
            'Lumbar scoliosis convex left, Cobb angle 35°',
            'Apex at L3 with rotatory subluxation',
            'Sagittal vertical axis (SVA) +8cm',
            'Pelvic incidence 55°, lumbar lordosis 25°',
            'PI-LL mismatch 30°',
            'Thoracic kyphosis 45°',
            'Multilevel disc degeneration',
        ],
        impression: [
            'Progressive degenerative lumbar scoliosis with Cobb angle 35°',
            'Significant sagittal imbalance (SVA +8cm)',
            'PI-LL mismatch indicates flat-back deformity',
        ],
        fullReport: 'See patients.ts for full report text.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 6,
    },
    {
        id: 'img-009',
        patientId: 'pt-004',
        modality: 'MRI',
        bodyRegion: 'Lumbar Spine',
        date: '2025-10-15',
        facility: {
            name: 'Sherman Oaks Imaging',
            address: '4955 Van Nuys Blvd, Sherman Oaks, CA 91403',
            phone: '(818) 385-5500',
        },
        orderingPhysician: 'Dr. Frank Martinez',
        readingRadiologist: 'Dr. Robert Spinespecialist, MD',
        findingsSummary: 'Multilevel degenerative changes with moderate stenosis at L3-4 and L4-5.',
        keyFindings: [
            'Scoliotic curvature limits evaluation',
            'L3-4: Moderate central stenosis',
            'L4-5: Moderate central stenosis',
            'Multilevel facet arthropathy',
            'No significant disc herniation',
            'Mild enhancement at facet joints (inflammatory)',
        ],
        impression: [
            'Multilevel degenerative stenosis L3-4 and L4-5',
            'Degenerative scoliosis with facet arthropathy',
        ],
        fullReport: 'Standard lumbar MRI with scoliosis protocol. Multilevel changes consistent with degenerative scoliosis.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 96,
    },

    // ---------------------------------------------------------------------------
    // Emily Davis (pt-005) - 3 studies
    // ---------------------------------------------------------------------------
    {
        id: 'img-006',
        patientId: 'pt-005',
        modality: 'MRI',
        bodyRegion: 'Cervical Spine',
        date: '2025-12-20',
        facility: {
            name: 'UCLA Radiology',
            address: '757 Westwood Plaza, Los Angeles, CA 90095',
            phone: '(310) 825-9111',
        },
        orderingPhysician: 'Dr. Rebecca Stone',
        readingRadiologist: 'Dr. Neurosurgical Fellow, MD',
        findingsSummary: 'Multilevel cervical stenosis C3-6 with cord compression and T2 signal change within the cord at C4-5 (MYELOMALACIA).',
        keyFindings: [
            'C3-4: Moderate stenosis, cord abutment',
            'C4-5: SEVERE stenosis with CORD COMPRESSION',
            'C4-5: T2 hyperintense signal in cord (MYELOMALACIA)',
            'C5-6: Moderate stenosis, cord abutment',
            'Cord flattened at C4-5 (AP diameter 5mm)',
            'Disc-osteophyte complexes C3-6',
        ],
        impression: [
            'SEVERE CENTRAL STENOSIS AT C4-5 WITH CORD COMPRESSION AND MYELOMALACIA',
            'Multilevel cervical stenosis C3-6',
            'Findings consistent with cervical spondylotic myelopathy',
            'URGENT SURGICAL CONSULTATION RECOMMENDED',
        ],
        fullReport: 'See patients.ts for full report text.',
        studyStatus: 'completed',
        criticalFinding: true,
        imageCount: 68,
    },
    {
        id: 'img-010',
        patientId: 'pt-005',
        modality: 'X-ray',
        bodyRegion: 'Cervical Spine with Flexion-Extension',
        date: '2025-12-22',
        facility: {
            name: 'UCLA Radiology',
            address: '757 Westwood Plaza, Los Angeles, CA 90095',
            phone: '(310) 825-9111',
        },
        orderingPhysician: 'Dr. Michael Torres',
        readingRadiologist: 'Dr. Staff Radiologist, MD',
        findingsSummary: 'Multilevel spondylosis. No instability.',
        keyFindings: [
            'Straightening of cervical lordosis',
            'Marginal osteophytes C3-6',
            'Disc space narrowing C4-5, C5-6',
            'No instability on flexion-extension',
            'No fracture',
        ],
        impression: [
            'Multilevel cervical spondylosis',
            'No dynamic instability',
            'Lordosis loss may be due to muscle spasm or myelopathy',
        ],
        fullReport: 'Pre-operative cervical X-rays with dynamic views. No instability.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 4,
    },
    {
        id: 'img-011',
        patientId: 'pt-005',
        modality: 'CT',
        bodyRegion: 'Cervical Spine',
        date: '2026-01-15',
        facility: {
            name: 'UCLA Radiology',
            address: '757 Westwood Plaza, Los Angeles, CA 90095',
            phone: '(310) 825-9111',
        },
        orderingPhysician: 'Dr. Michael Torres',
        readingRadiologist: 'Dr. Staff Radiologist, MD',
        findingsSummary: 'Pre-operative CT for surgical planning. Confirms stenosis, shows osteophyte morphology.',
        keyFindings: [
            'Osteophyte complex C4-5 posterior and bilateral',
            'Calcified posterior longitudinal ligament (OPLL) absent',
            'Adequate bone quality for instrumentation',
            'Vertebral artery anatomy normal',
        ],
        impression: [
            'Cervical stenosis confirmed with osteophyte contribution',
            'No OPLL',
            'CT adequate for surgical planning',
        ],
        fullReport: 'Pre-operative CT cervical spine with thin cuts for surgical planning.',
        studyStatus: 'completed',
        criticalFinding: false,
        imageCount: 156,
    },
];

// Utility functions
export const getImagingByPatientId = (patientId: string): ImagingStudy[] => {
    return imagingStudies.filter(s => s.patientId === patientId);
};

export const getImagingById = (id: string): ImagingStudy | undefined => {
    return imagingStudies.find(s => s.id === id);
};

export const getCriticalImaging = (): ImagingStudy[] => {
    return imagingStudies.filter(s => s.criticalFinding);
};

export const getRecentImaging = (days: number = 30): ImagingStudy[] => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    return imagingStudies.filter(s => new Date(s.date) >= cutoff);
};

export const getImagingByModality = (modality: ImagingStudy['modality']): ImagingStudy[] => {
    return imagingStudies.filter(s => s.modality === modality);
};
