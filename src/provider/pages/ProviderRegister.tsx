import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    User,
    Mail,
    Lock,
    Building2,
    Phone,
    MapPin,
    FileText,
    Camera,
    CheckCircle,
    ArrowLeft,
    ArrowRight,
    X
} from 'lucide-react';
import { Button } from '../../shared/components';

type Step = 1 | 2 | 3;

interface FormData {
    // Step 1 - Identity
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    npi: string;
    npiVerified: boolean;
    npiVerifiedName: string;
    npiVerifiedSpecialty: string;

    // Step 2 - Practice
    practiceName: string;
    specialty: string;
    subSpecialty: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    fax: string;

    // Step 3 - Profile
    bio: string;
    conditionsTreated: string[];
    education: string;
    boardCertifications: string;
    photoUrl: string;
}

const SPECIALTIES = [
    'Orthopedic Spine Surgery',
    'Neurosurgery - Spine',
    'Pain Management',
    'Physical Medicine & Rehabilitation',
    'Physical Therapy',
    'Interventional Radiology'
];

const CONDITIONS = [
    'Herniated Disc',
    'Spinal Stenosis',
    'Degenerative Disc Disease',
    'Spondylolisthesis',
    'Sciatica',
    'Cervical Radiculopathy',
    'Lumbar Radiculopathy',
    'Spinal Fractures',
    'Scoliosis',
    'Kyphosis',
    'Facet Joint Syndrome',
    'Sacroiliac Joint Dysfunction',
    'Failed Back Surgery Syndrome'
];

export function ProviderRegister() {
    const navigate = useNavigate();
    const [step, setStep] = useState<Step>(1);
    const [loading, setLoading] = useState(false);
    const [verifyingNpi, setVerifyingNpi] = useState(false);

    const [formData, setFormData] = useState<FormData>({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        npi: '',
        npiVerified: false,
        npiVerifiedName: '',
        npiVerifiedSpecialty: '',
        practiceName: '',
        specialty: '',
        subSpecialty: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        phone: '',
        fax: '',
        bio: 'Fellowship-trained spine specialist with expertise in minimally invasive surgical techniques. Committed to patient-centered care and evidence-based treatment approaches.',
        conditionsTreated: ['Herniated Disc', 'Spinal Stenosis', 'Degenerative Disc Disease'],
        education: '',
        boardCertifications: '',
        photoUrl: ''
    });

    const updateFormData = (updates: Partial<FormData>) => {
        setFormData(prev => ({ ...prev, ...updates }));
    };

    const handleVerifyNpi = async () => {
        if (!formData.npi || formData.npi.length !== 10) return;

        setVerifyingNpi(true);
        // Mock NPI verification
        await new Promise(resolve => setTimeout(resolve, 1500));
        updateFormData({
            npiVerified: true,
            npiVerifiedName: 'Michael Torres, MD',
            npiVerifiedSpecialty: 'Orthopedic Surgery'
        });
        setVerifyingNpi(false);
    };

    const handleNext = () => {
        if (step < 3) setStep((step + 1) as Step);
    };

    const handleBack = () => {
        if (step > 1) setStep((step - 1) as Step);
    };

    const handleComplete = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        navigate('/provider/dashboard');
    };

    const toggleCondition = (condition: string) => {
        const current = formData.conditionsTreated;
        if (current.includes(condition)) {
            updateFormData({ conditionsTreated: current.filter(c => c !== condition) });
        } else {
            updateFormData({ conditionsTreated: [...current, condition] });
        }
    };

    const stepLabels = ['Identity', 'Practice', 'Profile'];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-800 via-slate-700 to-teal-700 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl">
                {/* Logo */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center gap-3 mb-2">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                            <span className="text-2xl font-bold bg-gradient-to-br from-teal-500 to-teal-600 bg-clip-text text-transparent">
                                S
                            </span>
                        </div>
                    </div>
                    <h1 className="text-2xl font-bold text-white">
                        Spine<span className="text-teal-400">Sense</span>
                        <span className="text-teal-400 text-sm ml-2">Pro</span>
                    </h1>
                    <p className="text-slate-300 text-sm mt-1">Provider Registration</p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                    {/* Progress Steps */}
                    <div className="bg-gray-50 px-8 py-5 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            {stepLabels.map((label, idx) => {
                                const stepNum = (idx + 1) as Step;
                                const isActive = step === stepNum;
                                const isComplete = step > stepNum;

                                return (
                                    <div key={label} className="flex items-center">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${isComplete
                                                    ? 'bg-teal-500 text-white'
                                                    : isActive
                                                        ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                                                        : 'bg-gray-200 text-gray-500'
                                                    }`}
                                            >
                                                {isComplete ? (
                                                    <CheckCircle size={20} />
                                                ) : (
                                                    stepNum
                                                )}
                                            </div>
                                            <span
                                                className={`font-medium ${isActive ? 'text-gray-900' : 'text-gray-500'
                                                    }`}
                                            >
                                                {label}
                                            </span>
                                        </div>
                                        {idx < 2 && (
                                            <div
                                                className={`w-16 h-1 mx-4 rounded-full ${isComplete ? 'bg-teal-500' : 'bg-gray-200'
                                                    }`}
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Form Content */}
                    <div className="p-8">
                        {/* Step 1: Identity */}
                        {step === 1 && (
                            <div className="space-y-5">
                                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                                    Verify Your Identity
                                </h2>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Full Name
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="text"
                                                value={formData.fullName}
                                                onChange={(e) => updateFormData({ fullName: e.target.value })}
                                                placeholder="Dr. John Smith"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Email Address
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => updateFormData({ email: e.target.value })}
                                                placeholder="you@practice.com"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Password
                                        </label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="password"
                                                value={formData.password}
                                                onChange={(e) => updateFormData({ password: e.target.value })}
                                                placeholder="••••••••"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Confirm Password
                                        </label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="password"
                                                value={formData.confirmPassword}
                                                onChange={(e) => updateFormData({ confirmPassword: e.target.value })}
                                                placeholder="••••••••"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            NPI Number
                                        </label>
                                        <div className="flex gap-3">
                                            <div className="relative flex-1">
                                                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                                <input
                                                    type="text"
                                                    value={formData.npi}
                                                    onChange={(e) => {
                                                        const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                        updateFormData({ npi: val, npiVerified: false });
                                                    }}
                                                    placeholder="1234567890"
                                                    maxLength={10}
                                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                                />
                                            </div>
                                            <Button
                                                type="button"
                                                variant={formData.npiVerified ? 'outline' : 'primary'}
                                                onClick={handleVerifyNpi}
                                                disabled={formData.npi.length !== 10 || verifyingNpi || formData.npiVerified}
                                                loading={verifyingNpi}
                                            >
                                                {formData.npiVerified ? 'Verified' : 'Verify NPI'}
                                            </Button>
                                        </div>

                                        {/* Verified State */}
                                        {formData.npiVerified && (
                                            <div className="mt-3 flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                                                <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                                                <span className="text-green-800 font-medium">
                                                    Verified: {formData.npiVerifiedName} — {formData.npiVerifiedSpecialty}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 2: Practice */}
                        {step === 2 && (
                            <div className="space-y-5">
                                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                                    Practice Information
                                </h2>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Practice Name
                                        </label>
                                        <div className="relative">
                                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="text"
                                                value={formData.practiceName}
                                                onChange={(e) => updateFormData({ practiceName: e.target.value })}
                                                placeholder="Pacific Spine Institute"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Specialty
                                        </label>
                                        <select
                                            value={formData.specialty}
                                            onChange={(e) => updateFormData({ specialty: e.target.value })}
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        >
                                            <option value="">Select specialty...</option>
                                            {SPECIALTIES.map(s => (
                                                <option key={s} value={s}>{s}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Sub-Specialty
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.subSpecialty}
                                            onChange={(e) => updateFormData({ subSpecialty: e.target.value })}
                                            placeholder="Minimally Invasive Surgery"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Address
                                        </label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="text"
                                                value={formData.address}
                                                onChange={(e) => updateFormData({ address: e.target.value })}
                                                placeholder="2400 Wilshire Boulevard, Suite 500"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            City
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.city}
                                            onChange={(e) => updateFormData({ city: e.target.value })}
                                            placeholder="Los Angeles"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                                State
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.state}
                                                onChange={(e) => updateFormData({ state: e.target.value })}
                                                placeholder="CA"
                                                maxLength={2}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                                ZIP
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.zip}
                                                onChange={(e) => updateFormData({ zip: e.target.value })}
                                                placeholder="90057"
                                                maxLength={5}
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Phone
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => updateFormData({ phone: e.target.value })}
                                                placeholder="(310) 555-7890"
                                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Fax
                                        </label>
                                        <input
                                            type="tel"
                                            value={formData.fax}
                                            onChange={(e) => updateFormData({ fax: e.target.value })}
                                            placeholder="(310) 555-7891"
                                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Profile */}
                        {step === 3 && (
                            <div className="space-y-5">
                                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                                    Complete Your Profile
                                </h2>

                                <div className="space-y-5">
                                    {/* Photo Upload */}
                                    <div className="flex items-center gap-6">
                                        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300 hover:border-teal-400 transition-colors cursor-pointer">
                                            <Camera className="text-gray-400" size={32} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Profile Photo</p>
                                            <p className="text-sm text-gray-500 mt-1">
                                                Upload a professional headshot
                                            </p>
                                            <button className="text-sm text-teal-600 hover:text-teal-700 font-medium mt-2">
                                                Upload Photo
                                            </button>
                                        </div>
                                    </div>

                                    {/* Bio */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                            Professional Bio
                                        </label>
                                        <textarea
                                            value={formData.bio}
                                            onChange={(e) => updateFormData({ bio: e.target.value })}
                                            rows={4}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                                            placeholder="Describe your experience and approach to patient care..."
                                        />
                                    </div>

                                    {/* Conditions Treated */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Conditions Treated
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {CONDITIONS.map(condition => {
                                                const isSelected = formData.conditionsTreated.includes(condition);
                                                return (
                                                    <button
                                                        key={condition}
                                                        type="button"
                                                        onClick={() => toggleCondition(condition)}
                                                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1 ${isSelected
                                                            ? 'bg-teal-100 text-teal-800 border border-teal-300'
                                                            : 'bg-gray-100 text-gray-600 border border-gray-200 hover:bg-gray-200'
                                                            }`}
                                                    >
                                                        {condition}
                                                        {isSelected && <X size={14} className="ml-1" />}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                                Education
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.education}
                                                onChange={(e) => updateFormData({ education: e.target.value })}
                                                placeholder="UCLA School of Medicine"
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                                Board Certifications
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.boardCertifications}
                                                onChange={(e) => updateFormData({ boardCertifications: e.target.value })}
                                                placeholder="ABOS, FAAOS"
                                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Buttons */}
                    <div className="px-8 py-5 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                        <div>
                            {step === 1 ? (
                                <Link
                                    to="/provider/login"
                                    className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                                >
                                    Already have an account? Sign in
                                </Link>
                            ) : (
                                <Button
                                    variant="ghost"
                                    onClick={handleBack}
                                    leftIcon={<ArrowLeft size={16} />}
                                >
                                    Back
                                </Button>
                            )}
                        </div>

                        <div>
                            {step < 3 ? (
                                <Button
                                    onClick={handleNext}
                                    rightIcon={<ArrowRight size={16} />}
                                >
                                    Continue
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleComplete}
                                    loading={loading}
                                    rightIcon={<CheckCircle size={16} />}
                                >
                                    Complete Registration
                                </Button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-slate-400 text-xs mt-6">
                    © 2026 SpineSense. All rights reserved.
                </p>
            </div>
        </div>
    );
}

export default ProviderRegister;
