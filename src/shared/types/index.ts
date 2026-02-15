export interface User {
    id: string;
    name: string;
    email: string;
    role: 'patient' | 'provider' | 'admin';
}

export interface PatientProfile {
    id: string;
    firstName: string;
    lastName: string;
    dob: string;
    gender: 'M' | 'F' | 'Other';
    mrn: string;
}

export interface ProviderProfile {
    id: string;
    firstName: string;
    lastName: string;
    specialty: string;
    npi: string;
}
