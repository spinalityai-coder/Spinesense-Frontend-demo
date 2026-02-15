// ============================================================================
// PROVIDERS DATA - SpineSense Mock Data
// Provider search results for spine surgeons, pain management, and PT clinics
// ============================================================================

export interface ProviderLocation {
    address: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    fax?: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
}

export interface ProviderInsurance {
    name: string;
    accepted: boolean;
}

export interface ProviderAvailability {
    nextAvailable: string; // ISO date
    waitTimeWeeks: number;
    schedulingNotes?: string;
}

export interface Provider {
    id: string;
    name: string;
    credentials: string;
    specialty: 'orthopedic_spine_surgeon' | 'neurosurgeon' | 'pain_management' | 'physical_therapy' | 'pm_r';
    subspecialty?: string;
    practice: string;
    locations: ProviderLocation[];
    npi?: string;
    boardCertified: boolean;
    yearsExperience: number;
    education?: string[];
    fellowship?: string;
    rating: number; // 1-5
    reviewCount: number;
    acceptingNewPatients: boolean;
    availability: ProviderAvailability;
    insurances: ProviderInsurance[];
    languages: string[];
    profileUrl?: string;
    procedures?: string[];
    bio?: string;
}

// ============================================================================
// PROVIDERS DATA
// ============================================================================

export const providers: Provider[] = [
    // ---------------------------------------------------------------------------
    // SPINE SURGEONS
    // ---------------------------------------------------------------------------
    {
        id: 'prov-001',
        name: 'Dr. Michael Torres',
        credentials: 'MD, FAAOS',
        specialty: 'orthopedic_spine_surgeon',
        subspecialty: 'Minimally Invasive Spine Surgery',
        practice: 'Pacific Spine Institute',
        locations: [
            {
                address: '2400 Wilshire Boulevard, Suite 500',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90057',
                phone: '(310) 555-7890',
                fax: '(310) 555-7891',
                coordinates: { lat: 34.0614, lng: -118.2789 },
            },
        ],
        npi: '1234567890',
        boardCertified: true,
        yearsExperience: 15,
        education: ['UCLA School of Medicine', 'Stanford University Orthopedic Residency'],
        fellowship: 'Spine Surgery Fellowship - Hospital for Special Surgery',
        rating: 4.9,
        reviewCount: 287,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-14',
            waitTimeWeeks: 1,
            schedulingNotes: 'Urgent referrals seen within 48-72 hours',
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Cigna', accepted: true },
            { name: 'Aetna', accepted: true },
            { name: 'United Healthcare', accepted: true },
            { name: 'Medicare', accepted: true },
            { name: 'Kaiser', accepted: false },
        ],
        languages: ['English', 'Spanish'],
        procedures: ['Microdiscectomy', 'Laminectomy', 'ACDF', 'TLIF', 'Disc Replacement', 'Scoliosis Correction'],
        bio: 'Dr. Torres is a fellowship-trained orthopedic spine surgeon specializing in minimally invasive techniques. He has performed over 3,000 spine surgeries and is recognized as a leading expert in degenerative spine conditions.',
    },
    {
        id: 'prov-002',
        name: 'Dr. Jennifer Lee',
        credentials: 'MD, PhD',
        specialty: 'neurosurgeon',
        subspecialty: 'Complex Spine Surgery',
        practice: 'Cedars-Sinai Spine Center',
        locations: [
            {
                address: '8700 Beverly Boulevard, Suite 400',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90048',
                phone: '(310) 423-7900',
                fax: '(310) 423-7901',
                coordinates: { lat: 34.0752, lng: -118.3803 },
            },
        ],
        npi: '2345678901',
        boardCertified: true,
        yearsExperience: 18,
        education: ['Harvard Medical School', 'UCSF Neurosurgery Residency'],
        fellowship: 'Complex Spine Fellowship - Johns Hopkins',
        rating: 4.8,
        reviewCount: 412,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-21',
            waitTimeWeeks: 2,
            schedulingNotes: 'Expedited appointments for myelopathy cases',
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Cigna', accepted: true },
            { name: 'Aetna', accepted: true },
            { name: 'United Healthcare', accepted: true },
            { name: 'Medicare', accepted: true },
        ],
        languages: ['English', 'Mandarin'],
        procedures: ['Complex Deformity Surgery', 'Tumor Resection', 'Revision Spine Surgery', 'Cervical Laminoplasty'],
        bio: 'Dr. Lee is a dual-trained neurosurgeon with a PhD in neuroscience. She specializes in complex spine cases including revision surgery, tumors, and adult deformity correction.',
    },
    {
        id: 'prov-003',
        name: 'Dr. Robert Chang',
        credentials: 'MD',
        specialty: 'orthopedic_spine_surgeon',
        practice: 'Keck Medicine of USC',
        locations: [
            {
                address: '1520 San Pablo Street',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90033',
                phone: '(323) 442-5860',
                coordinates: { lat: 34.0618, lng: -118.2053 },
            },
        ],
        npi: '3456789012',
        boardCertified: true,
        yearsExperience: 12,
        rating: 4.7,
        reviewCount: 198,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-17',
            waitTimeWeeks: 2,
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Medicare', accepted: true },
        ],
        languages: ['English', 'Korean'],
        procedures: ['Lumbar Fusion', 'Cervical Arthroplasty', 'Minimally Invasive Spine Surgery'],
    },

    // ---------------------------------------------------------------------------
    // PAIN MANAGEMENT
    // ---------------------------------------------------------------------------
    {
        id: 'prov-004',
        name: 'Dr. Steven Park',
        credentials: 'MD, FIPP',
        specialty: 'pain_management',
        subspecialty: 'Interventional Spine',
        practice: 'Pacific Pain Management',
        locations: [
            {
                address: '1234 Wilshire Boulevard, Suite 200',
                city: 'Santa Monica',
                state: 'CA',
                zip: '90403',
                phone: '(310) 555-6600',
                fax: '(310) 555-6601',
                coordinates: { lat: 34.0275, lng: -118.4953 },
            },
            {
                address: '5000 Sunset Boulevard, Suite 100',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90027',
                phone: '(323) 555-8800',
                coordinates: { lat: 34.0947, lng: -118.2893 },
            },
        ],
        npi: '4567890123',
        boardCertified: true,
        yearsExperience: 14,
        education: ['USC Keck School of Medicine', 'UCLA Anesthesiology Residency'],
        fellowship: 'Interventional Pain Fellowship - Cleveland Clinic',
        rating: 4.6,
        reviewCount: 523,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-10',
            waitTimeWeeks: 1,
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Cigna', accepted: true },
            { name: 'United Healthcare', accepted: true },
            { name: 'Medicare', accepted: true },
        ],
        languages: ['English', 'Korean'],
        procedures: ['Epidural Steroid Injection', 'Facet Joint Injection', 'Medial Branch Block', 'Radiofrequency Ablation', 'Spinal Cord Stimulator'],
        bio: 'Dr. Park is a fellowship-trained interventional pain specialist focusing on spine-related pain. He has performed over 10,000 spinal injections and is known for his precise, fluoroscopy-guided techniques.',
    },
    {
        id: 'prov-005',
        name: 'Dr. Maria Gonzalez',
        credentials: 'MD',
        specialty: 'pain_management',
        practice: 'LA Pain Solutions',
        locations: [
            {
                address: '3000 S Hoover Street, Suite 300',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90089',
                phone: '(213) 555-4400',
                coordinates: { lat: 34.0256, lng: -118.2847 },
            },
        ],
        npi: '5678901234',
        boardCertified: true,
        yearsExperience: 10,
        rating: 4.5,
        reviewCount: 312,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-12',
            waitTimeWeeks: 1,
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Medicare', accepted: true },
            { name: 'Medi-Cal', accepted: true },
        ],
        languages: ['English', 'Spanish'],
        procedures: ['Epidural Injections', 'Trigger Point Injections', 'SI Joint Injections'],
    },

    // ---------------------------------------------------------------------------
    // PHYSICAL THERAPY CLINICS
    // ---------------------------------------------------------------------------
    {
        id: 'prov-006',
        name: 'Excel Physical Therapy',
        credentials: 'DPT Team',
        specialty: 'physical_therapy',
        subspecialty: 'Spine Rehabilitation',
        practice: 'Excel Physical Therapy',
        locations: [
            {
                address: '11600 Wilshire Boulevard, Suite 220',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90025',
                phone: '(310) 555-2200',
                coordinates: { lat: 34.0451, lng: -118.4497 },
            },
            {
                address: '2001 S Barrington Avenue',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90025',
                phone: '(310) 555-2201',
                coordinates: { lat: 34.0412, lng: -118.4541 },
            },
        ],
        boardCertified: true,
        yearsExperience: 12,
        rating: 4.8,
        reviewCount: 678,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-08',
            waitTimeWeeks: 0,
            schedulingNotes: 'Same-week appointments available',
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Cigna', accepted: true },
            { name: 'Aetna', accepted: true },
            { name: 'United Healthcare', accepted: true },
            { name: 'Medicare', accepted: true },
        ],
        languages: ['English', 'Spanish', 'Tagalog'],
        procedures: ['Spine Rehabilitation', 'McKenzie Method', 'Manual Therapy', 'Dry Needling', 'Aquatic Therapy'],
        bio: 'Excel PT specializes in spine rehabilitation with a team of doctorate-level physical therapists. We develop individualized programs for pre- and post-operative spine patients.',
    },
    {
        id: 'prov-007',
        name: 'SpineCore Physical Therapy',
        credentials: 'DPT, OCS',
        specialty: 'physical_therapy',
        subspecialty: 'Post-Surgical Spine Rehab',
        practice: 'SpineCore Physical Therapy',
        locations: [
            {
                address: '8920 Wilshire Boulevard, Suite 650',
                city: 'Beverly Hills',
                state: 'CA',
                zip: '90211',
                phone: '(310) 555-3300',
                coordinates: { lat: 34.0676, lng: -118.3869 },
            },
        ],
        boardCertified: true,
        yearsExperience: 15,
        rating: 4.9,
        reviewCount: 445,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-09',
            waitTimeWeeks: 0,
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Cigna', accepted: true },
            { name: 'Medicare', accepted: true },
        ],
        languages: ['English', 'Farsi'],
        procedures: ['Post-Fusion Rehabilitation', 'Aquatic Therapy', 'Spinal Stabilization', 'Return to Sport'],
        bio: 'SpineCore PT focuses exclusively on spine conditions. Our therapists work closely with top spine surgeons in Los Angeles to ensure optimal post-surgical recovery.',
    },
    {
        id: 'prov-008',
        name: 'Dr. Amanda Foster',
        credentials: 'MD',
        specialty: 'pm_r',
        subspecialty: 'Spine Physiatry',
        practice: 'LA Spine & Sports Rehab',
        locations: [
            {
                address: '10921 Wilshire Boulevard, Suite 900',
                city: 'Los Angeles',
                state: 'CA',
                zip: '90024',
                phone: '(310) 555-3400',
                fax: '(310) 555-3401',
                coordinates: { lat: 34.0556, lng: -118.4382 },
            },
        ],
        npi: '6789012345',
        boardCertified: true,
        yearsExperience: 11,
        rating: 4.7,
        reviewCount: 289,
        acceptingNewPatients: true,
        availability: {
            nextAvailable: '2026-02-11',
            waitTimeWeeks: 1,
        },
        insurances: [
            { name: 'Anthem Blue Cross', accepted: true },
            { name: 'Blue Shield', accepted: true },
            { name: 'Cigna', accepted: true },
            { name: 'Medicare', accepted: true },
        ],
        languages: ['English'],
        procedures: ['Comprehensive Spine Evaluation', 'Non-Surgical Spine Management', 'EMG/Nerve Studies'],
        bio: 'Dr. Foster is a physiatrist specializing in non-surgical spine care. She provides comprehensive evaluations and coordinates care between surgeons, pain specialists, and physical therapists.',
    },
];

// Utility functions
export const getProviderById = (id: string): Provider | undefined => {
    return providers.find(p => p.id === id);
};

export const getProvidersBySpecialty = (specialty: Provider['specialty']): Provider[] => {
    return providers.filter(p => p.specialty === specialty);
};

export const getSpineSurgeons = (): Provider[] => {
    return providers.filter(p =>
        p.specialty === 'orthopedic_spine_surgeon' || p.specialty === 'neurosurgeon'
    );
};

export const getPainManagement = (): Provider[] => {
    return providers.filter(p => p.specialty === 'pain_management');
};

export const getPhysicalTherapy = (): Provider[] => {
    return providers.filter(p => p.specialty === 'physical_therapy');
};

export const getProvidersAcceptingInsurance = (insuranceName: string): Provider[] => {
    return providers.filter(p =>
        p.insurances.some(ins => ins.name === insuranceName && ins.accepted)
    );
};

export const getProvidersSortedByRating = (): Provider[] => {
    return [...providers].sort((a, b) => b.rating - a.rating);
};

export const getProvidersWithAvailability = (withinWeeks: number): Provider[] => {
    return providers.filter(p => p.availability.waitTimeWeeks <= withinWeeks);
};
