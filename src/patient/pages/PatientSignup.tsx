import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, Calendar, ChevronLeft, ChevronRight, Shield } from 'lucide-react';
import { Button, TextInput, Checkbox } from '../../shared/components';

type Step = 1 | 2 | 3;

interface FormData {
    // Step 1
    email: string;
    password: string;
    confirmPassword: string;
    // Step 2
    firstName: string;
    lastName: string;
    dob: string;
    phone: string;
    gender: string;
    // Step 3
    insuranceCarrier: string;
    memberId: string;
    groupNumber: string;
}

const initialFormData: FormData = {
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    dob: '',
    phone: '',
    gender: '',
    insuranceCarrier: '',
    memberId: '',
    groupNumber: '',
};

export default function PatientSignup() {
    const navigate = useNavigate();
    const [step, setStep] = useState<Step>(1);
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Partial<FormData>>({});
    const [termsAccepted, setTermsAccepted] = useState(false);

    const updateField = (field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Clear error when user types
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    const validateStep1 = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateStep2 = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.firstName) {
            newErrors.firstName = 'First name is required';
        }

        if (!formData.lastName) {
            newErrors.lastName = 'Last name is required';
        }

        if (!formData.dob) {
            newErrors.dob = 'Date of birth is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && validateStep1()) {
            setStep(2);
        } else if (step === 2 && validateStep2()) {
            setStep(3);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep((step - 1) as Step);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!termsAccepted) {
            return;
        }

        setLoading(true);

        // Mock signup - just simulate delay and redirect
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Navigate to consent flow after signup
        navigate('/patient/consent');
    };

    const renderProgressDots = () => (
        <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
                <div
                    key={s}
                    className={`
                        w-3 h-3 rounded-full transition-all duration-300
                        ${s === step
                            ? 'bg-teal-600 scale-110'
                            : s < step
                                ? 'bg-teal-400'
                                : 'bg-gray-200'
                        }
                    `}
                />
            ))}
        </div>
    );

    const renderStep1 = () => (
        <div className="space-y-4">
            <div className="text-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Create Your Account</h2>
                <p className="text-gray-500 text-sm">Step 1 of 3: Account credentials</p>
            </div>

            <TextInput
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => updateField('email', e.target.value)}
                leftIcon={<Mail size={18} />}
                error={errors.email}
                required
            />

            <TextInput
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => updateField('password', e.target.value)}
                leftIcon={<Lock size={18} />}
                rightIcon={
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="hover:text-gray-600 transition-colors"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                }
                error={errors.password}
                hint="At least 8 characters"
                required
            />

            <TextInput
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                leftIcon={<Lock size={18} />}
                rightIcon={
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="hover:text-gray-600 transition-colors"
                    >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                }
                error={errors.confirmPassword}
                required
            />
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-4">
            <div className="text-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
                <p className="text-gray-500 text-sm">Step 2 of 3: Basic details</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <TextInput
                    label="First Name"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    leftIcon={<User size={18} />}
                    error={errors.firstName}
                    required
                />

                <TextInput
                    label="Last Name"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    error={errors.lastName}
                    required
                />
            </div>

            <TextInput
                label="Date of Birth"
                type="date"
                value={formData.dob}
                onChange={(e) => updateField('dob', e.target.value)}
                leftIcon={<Calendar size={18} />}
                error={errors.dob}
                required
            />

            <TextInput
                label="Phone Number"
                type="tel"
                placeholder="(555) 123-4567"
                value={formData.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                leftIcon={<Phone size={18} />}
                hint="Optional, for appointment reminders"
            />

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Gender
                </label>
                <select
                    value={formData.gender}
                    onChange={(e) => updateField('gender', e.target.value)}
                    className="w-full rounded-lg border border-gray-300 py-2 px-3 text-sm focus:border-teal-500 focus:ring-2 focus:ring-teal-500 focus:ring-opacity-20 focus:outline-none"
                >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-4">
            <div className="text-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Insurance Information</h2>
                <p className="text-gray-500 text-sm">Step 3 of 3: Optional details</p>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-start gap-2">
                <Shield size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-800">
                    Insurance information helps us find in-network providers near you. You can skip this step and add it later.
                </p>
            </div>

            <TextInput
                label="Insurance Carrier"
                placeholder="e.g., Blue Cross Blue Shield"
                value={formData.insuranceCarrier}
                onChange={(e) => updateField('insuranceCarrier', e.target.value)}
            />

            <TextInput
                label="Member ID"
                placeholder="e.g., ABC123456789"
                value={formData.memberId}
                onChange={(e) => updateField('memberId', e.target.value)}
            />

            <TextInput
                label="Group Number"
                placeholder="e.g., GRP001"
                value={formData.groupNumber}
                onChange={(e) => updateField('groupNumber', e.target.value)}
            />

            <Checkbox
                label="I agree to the Terms of Service and Privacy Policy"
                description="By creating an account, you agree to our terms and privacy practices."
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
            />
        </div>
    );

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {renderProgressDots()}

            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            {/* Navigation Buttons */}
            <div className="flex gap-3">
                {step > 1 && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handleBack}
                        leftIcon={<ChevronLeft size={18} />}
                        className="flex-1"
                    >
                        Back
                    </Button>
                )}

                {step < 3 ? (
                    <Button
                        type="button"
                        onClick={handleNext}
                        rightIcon={<ChevronRight size={18} />}
                        className="flex-1"
                    >
                        Continue
                    </Button>
                ) : (
                    <Button
                        type="submit"
                        className="flex-1"
                        loading={loading}
                        disabled={!termsAccepted}
                    >
                        Create Account
                    </Button>
                )}
            </div>

            {/* Login Link */}
            <p className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <Link
                    to="/patient/login"
                    className="text-teal-600 hover:text-teal-700 font-medium"
                >
                    Sign In
                </Link>
            </p>
        </form>
    );
}
