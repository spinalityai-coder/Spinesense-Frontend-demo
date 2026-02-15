import { useState } from 'react';
import {
    Building2,
    MapPin,
    Phone,
    Clock,
    Shield,
    CheckCircle,
    Circle,
    Mail,
    Printer,
    Zap,
    Star,
    Edit2
} from 'lucide-react';
import { Card, Button, Badge } from '../../shared/components';

interface OfficeHours {
    day: string;
    open: string;
    close: string;
    closed: boolean;
}

const INSURANCE_CARRIERS = [
    { name: 'Blue Cross Blue Shield', abbreviation: 'BCBS', accepted: true },
    { name: 'Aetna', abbreviation: 'Aetna', accepted: true },
    { name: 'Medicare', abbreviation: 'Medicare', accepted: true },
    { name: 'United Healthcare', abbreviation: 'UHC', accepted: true },
    { name: 'Cigna', abbreviation: 'Cigna', accepted: true },
    { name: 'Blue Shield of California', abbreviation: 'Blue Shield', accepted: true },
    { name: 'Anthem', abbreviation: 'Anthem', accepted: true },
    { name: 'Humana', abbreviation: 'Humana', accepted: true },
    { name: 'Kaiser Permanente', abbreviation: 'Kaiser', accepted: false },
    { name: 'Medicaid', abbreviation: 'Medicaid', accepted: true },
    { name: 'Tricare', abbreviation: 'Tricare', accepted: true },
    { name: 'Health Net', abbreviation: 'Health Net', accepted: false },
    { name: 'Molina Healthcare', abbreviation: 'Molina', accepted: false },
    { name: 'Workers Compensation', abbreviation: 'Workers Comp', accepted: true },
    { name: 'Personal Injury', abbreviation: 'PI/Lien', accepted: true },
];

export function PracticeProfile() {
    const [officeHours] = useState<OfficeHours[]>([
        { day: 'Monday', open: '8:00 AM', close: '5:00 PM', closed: false },
        { day: 'Tuesday', open: '8:00 AM', close: '5:00 PM', closed: false },
        { day: 'Wednesday', open: '8:00 AM', close: '5:00 PM', closed: false },
        { day: 'Thursday', open: '8:00 AM', close: '5:00 PM', closed: false },
        { day: 'Friday', open: '8:00 AM', close: '3:00 PM', closed: false },
        { day: 'Saturday', open: '', close: '', closed: true },
        { day: 'Sunday', open: '', close: '', closed: true },
    ]);

    const [referralPreferences, setReferralPreferences] = useState({
        fax: true,
        email: true,
        spineSenseDirect: true,
    });

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Practice Header */}
            <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-6">
                    {/* Logo Placeholder */}
                    <div className="w-24 h-24 bg-white/10 rounded-xl flex items-center justify-center border-2 border-dashed border-white/30">
                        <Building2 className="text-white/50" size={40} />
                    </div>
                    <div className="flex-1">
                        <h1 className="text-2xl font-bold">Pacific Spine Institute</h1>
                        <p className="text-slate-300 mt-1">Orthopedic Spine Surgery • Los Angeles, CA</p>
                        <div className="flex items-center gap-4 mt-3">
                            <Badge status="routine">
                                <span className="flex items-center gap-1">
                                    <Star size={12} className="fill-current" />
                                    4.9 Rating
                                </span>
                            </Badge>
                            <Badge status="info">287 Reviews</Badge>
                            <Badge status="routine">Accepting New Patients</Badge>
                        </div>
                    </div>
                    <Button variant="outline" leftIcon={<Edit2 size={16} />} className="!border-white/30 !text-white hover:!bg-white/10">
                        Edit Practice
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Office Information */}
                <Card title="Office Information" headerActions={
                    <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">Edit</button>
                }>
                    <div className="space-y-4 pt-4">
                        <div className="flex items-start gap-3">
                            <MapPin className="text-gray-400 mt-0.5 flex-shrink-0" size={18} />
                            <div>
                                <p className="font-medium text-gray-900">2400 Wilshire Boulevard, Suite 500</p>
                                <p className="text-gray-600">Los Angeles, CA 90057</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Phone className="text-gray-400 flex-shrink-0" size={18} />
                            <div>
                                <span className="text-gray-900">(310) 555-7890</span>
                                <span className="text-gray-400 mx-2">|</span>
                                <span className="text-gray-600">Fax: (310) 555-7891</span>
                            </div>
                        </div>

                        {/* Office Hours Grid */}
                        <div className="pt-2">
                            <div className="flex items-center gap-2 mb-3">
                                <Clock className="text-gray-400" size={18} />
                                <span className="font-medium text-gray-900">Office Hours</span>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="grid grid-cols-3 gap-2">
                                    {officeHours.map(({ day, open, close, closed }) => (
                                        <div key={day} className="flex items-center justify-between py-1.5 px-3 bg-white rounded border border-gray-100">
                                            <span className="text-sm font-medium text-gray-700">{day.slice(0, 3)}</span>
                                            <span className={`text-xs ${closed ? 'text-gray-400' : 'text-gray-600'}`}>
                                                {closed ? 'Closed' : `${open.replace(' AM', 'a').replace(' PM', 'p')}-${close.replace(' AM', 'a').replace(' PM', 'p')}`}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Insurance Panels */}
                <Card title="Insurance Panels" subtitle={`${INSURANCE_CARRIERS.filter(c => c.accepted).length} carriers accepted`} headerActions={
                    <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">Edit</button>
                }>
                    <div className="pt-4">
                        <div className="flex items-center gap-2 mb-3">
                            <Shield className="text-gray-400" size={18} />
                            <span className="text-sm text-gray-600">Accepted insurance carriers</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {INSURANCE_CARRIERS.map(carrier => (
                                <div
                                    key={carrier.abbreviation}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium ${carrier.accepted
                                        ? 'bg-green-50 text-green-800 border border-green-200'
                                        : 'bg-gray-100 text-gray-500 border border-gray-200'
                                        }`}
                                >
                                    {carrier.accepted ? (
                                        <CheckCircle size={14} className="text-green-600" />
                                    ) : (
                                        <Circle size={14} className="text-gray-400" />
                                    )}
                                    {carrier.abbreviation}
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Referral Preferences */}
                <Card title="Referral Preferences" headerActions={
                    <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">Edit</button>
                }>
                    <div className="pt-4 space-y-3">
                        <p className="text-sm text-gray-600 mb-4">
                            Choose how you want to receive referrals from other providers.
                        </p>

                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                            <input
                                type="checkbox"
                                checked={referralPreferences.fax}
                                onChange={(e) => setReferralPreferences(p => ({ ...p, fax: e.target.checked }))}
                                className="w-5 h-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                            />
                            <Printer className="text-gray-400" size={20} />
                            <div>
                                <span className="font-medium text-gray-900">Fax</span>
                                <p className="text-sm text-gray-500">(310) 555-7891</p>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                            <input
                                type="checkbox"
                                checked={referralPreferences.email}
                                onChange={(e) => setReferralPreferences(p => ({ ...p, email: e.target.checked }))}
                                className="w-5 h-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                            />
                            <Mail className="text-gray-400" size={20} />
                            <div>
                                <span className="font-medium text-gray-900">Email</span>
                                <p className="text-sm text-gray-500">referrals@pacificspine.com</p>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 p-3 bg-teal-50 rounded-lg cursor-pointer hover:bg-teal-100 transition-colors border border-teal-200">
                            <input
                                type="checkbox"
                                checked={referralPreferences.spineSenseDirect}
                                onChange={(e) => setReferralPreferences(p => ({ ...p, spineSenseDirect: e.target.checked }))}
                                className="w-5 h-5 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                            />
                            <Zap className="text-teal-600" size={20} />
                            <div>
                                <span className="font-medium text-teal-900">SpineSense Direct</span>
                                <p className="text-sm text-teal-700">Instant referrals with patient records</p>
                            </div>
                            <Badge status="info" size="sm" className="ml-auto">Recommended</Badge>
                        </label>
                    </div>
                </Card>

                {/* Patient-Facing Bio Preview */}
                <Card title="Patient-Facing Profile Preview" subtitle="How patients see your profile in search">
                    <div className="pt-4">
                        <div className="border border-gray-200 rounded-xl p-5 bg-gradient-to-br from-gray-50 to-white">
                            <div className="flex items-start gap-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                    MT
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-gray-900">Dr. Michael Torres</h3>
                                        <span className="text-gray-500">MD, FAAOS</span>
                                    </div>
                                    <p className="text-sm text-gray-600 mt-0.5">
                                        Orthopedic Spine Surgeon • Pacific Spine Institute
                                    </p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="flex items-center gap-1 text-amber-500">
                                            <Star size={14} className="fill-current" />
                                            <span className="text-sm font-medium text-gray-900">4.9</span>
                                        </div>
                                        <span className="text-gray-400">•</span>
                                        <span className="text-sm text-gray-500">287 reviews</span>
                                        <span className="text-gray-400">•</span>
                                        <span className="text-sm text-teal-600 font-medium">Next available: 1 week</span>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-4 text-sm text-gray-600 line-clamp-3">
                                Dr. Torres is a fellowship-trained orthopedic spine surgeon specializing in minimally invasive techniques. He has performed over 3,000 spine surgeries and is recognized as a leading expert in degenerative spine conditions.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-3">
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">Microdiscectomy</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">Laminectomy</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">ACDF</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">TLIF</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">+2 more</span>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}

export default PracticeProfile;
