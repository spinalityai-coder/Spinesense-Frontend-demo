import { useState } from 'react';
import { MapPin, Star, Filter, Calendar, Map, Check } from 'lucide-react';
import { providers, type Provider } from '../../data/providers';
import Card from '../../shared/components/Card';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import SearchInput from '../../shared/components/SearchInput';
import Avatar from '../../shared/components/Avatar';
import ReferralModal from '../components/ReferralModal';

export default function ProviderSearch() {
    const [searchQuery, setSearchQuery] = useState('Los Angeles, CA');
    const [selectedSpecialty, setSelectedSpecialty] = useState<string>('orthopedic_spine_surgeon');
    const [showReferralModal, setShowReferralModal] = useState(false);
    const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

    // Mock filtering logic
    const filteredProviders = providers.filter(provider => {
        if (selectedSpecialty && provider.specialty !== selectedSpecialty) return false;
        return true;
    });

    const handleSendReferral = (provider: Provider) => {
        setSelectedProvider(provider);
        setShowReferralModal(true);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Header & Map Placeholder */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Find a Provider</h1>
                        <p className="text-gray-500">Locate spine specialists, therapists, and clinics near you</p>
                    </div>
                    <Button variant="outline" leftIcon={<Map />}>
                        Map View
                    </Button>
                </div>

                {/* Map Placeholder */}
                <div className="w-full h-48 bg-gray-100 rounded-xl border border-gray-200 relative overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 bg-slate-100/50" />
                    <div className="text-center z-10">
                        <MapPin className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                        <span className="text-gray-500 font-medium">Interactive Map View</span>
                    </div>
                    {/* Mock Pins */}
                    <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-8 h-8 rounded-full bg-teal-500 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold text-xs">1</div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-8 h-8 rounded-full bg-teal-500 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold text-xs">2</div>
                    </div>
                    <div className="absolute bottom-1/3 right-1/4 transform -translate-x-1/2 -translate-y-1/2">
                        <div className="w-8 h-8 rounded-full bg-teal-500 border-2 border-white shadow-lg flex items-center justify-center text-white font-bold text-xs">3</div>
                    </div>
                </div>
            </div>

            {/* Search & Filters */}
            <Card padding="md">
                <div className="space-y-4">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <SearchInput
                                value={searchQuery}
                                onChange={setSearchQuery}
                                placeholder="City, Zip, or Address"
                            />
                        </div>
                        <div className="md:w-64">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Specialty</label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                                value={selectedSpecialty}
                                onChange={(e) => setSelectedSpecialty(e.target.value)}
                            >
                                <option value="orthopedic_spine_surgeon">Spine Surgery</option>
                                <option value="pain_management">Pain Management</option>
                                <option value="physical_therapy">Physical Therapy</option>
                                <option value="chiropractic">Chiropractic</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm text-gray-500 mr-2 flex items-center gap-1">
                            <Filter size={14} /> Filters:
                        </span>
                        <Badge status="neutral" className="cursor-pointer hover:bg-gray-200 transition-colors">
                            Accepting New Patients <Check size={12} className="ml-1" />
                        </Badge>
                        <Badge status="neutral" className="cursor-pointer hover:bg-gray-200 transition-colors">
                            &lt; 10 miles
                        </Badge>
                        <Badge status="neutral" className="cursor-pointer hover:bg-gray-200 transition-colors">
                            Insurance: Aetna
                        </Badge>
                    </div>
                </div>
            </Card>

            {/* Results List */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900">
                    {filteredProviders.length} Providers Found
                </h2>

                <div className="grid gap-4">
                    {filteredProviders.map((provider) => (
                        <Card key={provider.id} padding="lg" className="hover:border-teal-200 transition-colors">
                            <div className="flex flex-col md:flex-row gap-6">
                                {/* Provider Info */}
                                <div className="flex items-start gap-4 flex-1">
                                    <Avatar name={provider.name} size="xl" />
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <h3 className="text-lg font-bold text-gray-900">{provider.name}, {provider.credentials}</h3>
                                            {provider.acceptingNewPatients && (
                                                <Badge status="routine" size="sm">New Patients</Badge>
                                            )}
                                        </div>
                                        <p className="text-sm font-medium text-teal-700">
                                            {provider.specialty === 'orthopedic_spine_surgeon' ? 'Orthopedic Spine Surgery' :
                                                provider.specialty === 'neurosurgeon' ? 'Neurosurgery' :
                                                    provider.specialty === 'pain_management' ? 'Pain Management' :
                                                        provider.specialty === 'physical_therapy' ? 'Physical Therapy' : provider.specialty}
                                        </p>
                                        <p className="text-sm text-gray-600">{provider.practice}</p>
                                        <div className="flex items-center gap-1 text-sm text-gray-500">
                                            <MapPin size={14} />
                                            {provider.locations[0].address}, {provider.locations[0].city} (3.2 mi)
                                        </div>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex items-center gap-1 text-amber-500 font-medium text-sm">
                                                <Star size={14} fill="currentColor" />
                                                <span>{provider.rating}</span>
                                                <span className="text-gray-400 font-normal">({provider.reviewCount} reviews)</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {provider.insurances.slice(0, 3).map(ins => (
                                                    <span key={ins.name} className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-xs rounded border border-gray-200">
                                                        {ins.name.length > 10 ? ins.name.substring(0, 8) + '...' : ins.name}
                                                    </span>
                                                ))}
                                                {provider.insurances.length > 3 && (
                                                    <span className="text-xs text-gray-400">+{provider.insurances.length - 3} more</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions & Availability */}
                                <div className="flex flex-col items-end gap-3 min-w-[200px] border-l border-gray-100 pl-6 border-dashed md:border-solid">
                                    <div className="text-right mb-1">
                                        <div className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">Next Available</div>
                                        <div className="flex items-center justify-end gap-1.5 text-sm font-semibold text-teal-700">
                                            <Calendar size={16} />
                                            {new Date(provider.availability.nextAvailable).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </div>
                                    </div>

                                    <div className="w-full space-y-2">
                                        <Button
                                            variant="primary"
                                            className="w-full justify-center"
                                            onClick={() => handleSendReferral(provider)}
                                        >
                                            Send Referral
                                        </Button>
                                        <Button variant="outline" className="w-full justify-center">
                                            View Profile
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Referral Modal */}
            {selectedProvider && (
                <ReferralModal
                    isOpen={showReferralModal}
                    onClose={() => setShowReferralModal(false)}
                    provider={selectedProvider}
                />
            )}
        </div>
    );
}
