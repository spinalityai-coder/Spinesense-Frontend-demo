import { useState } from 'react';
import { type Provider } from '../../data/providers';
import Modal from '../../shared/components/Modal';
import Checkbox from '../../shared/components/Checkbox';
import TextInput from '../../shared/components/TextInput';
import Button from '../../shared/components/Button';
import { FileText, Send, CheckCircle2 } from 'lucide-react';

interface ReferralModalProps {
    isOpen: boolean;
    onClose: () => void;
    provider: Provider;
}

export default function ReferralModal({ isOpen, onClose, provider }: ReferralModalProps) {
    const [sharingOptions, setSharingOptions] = useState({
        assessment: true,
        records: true,
        journal: false,
        imaging: false,
    });
    const [email, setEmail] = useState('referrals@pacificspine.com'); // Mock pre-filled
    const [isSending, setIsSending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [sendCopy, setSendCopy] = useState(false);

    const handleSend = () => {
        setIsSending(true);
        // Simulate API call
        setTimeout(() => {
            setIsSending(false);
            setIsSuccess(true);
        }, 1500);
    };

    const handleClose = () => {
        setIsSuccess(false);
        setIsSending(false);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={isSuccess ? undefined : `Send Assessment to ${provider.name}`}
            size="md"
        >
            {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
                        <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Referral Sent Successfully!</h3>
                    <p className="text-gray-600 max-w-xs">
                        Your assessment and records have been securely transmitted to {provider.name}.
                    </p>
                    <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 text-sm font-mono text-gray-500 mt-4">
                        Confirmation: #REF-2026-0847
                    </div>
                    <Button onClick={handleClose} className="mt-6">
                        Done
                    </Button>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="bg-blue-50 p-4 rounded-lg flex gap-3 border border-blue-100">
                        <FileText className="text-blue-600 flex-shrink-0" size={20} />
                        <div className="text-sm text-blue-800">
                            <p className="font-medium">sharing Medical Data</p>
                            <p className="mt-1 opacity-90">
                                You are about to share your sensitive health information with this provider.
                                Please review what will be included.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <h4 className="text-sm font-medium text-gray-900">What to include:</h4>
                        <div className="grid grid-cols-1 gap-3">
                            <Checkbox
                                label="Assessment Report"
                                description="Clinical summary, diagnoses, and AI analysis"
                                checked={sharingOptions.assessment}
                                onChange={(e) => setSharingOptions({ ...sharingOptions, assessment: e.target.checked })}
                            />
                            <Checkbox
                                label="Medical Records"
                                description="Uploaded past notes and history"
                                checked={sharingOptions.records}
                                onChange={(e) => setSharingOptions({ ...sharingOptions, records: e.target.checked })}
                            />
                            <Checkbox
                                label="Symptom Journal"
                                description="Recent pain logs and functional trends"
                                checked={sharingOptions.journal}
                                onChange={(e) => setSharingOptions({ ...sharingOptions, journal: e.target.checked })}
                            />
                            <Checkbox
                                label="Imaging Studies"
                                description="Full DICOM files (large attachment)"
                                checked={sharingOptions.imaging}
                                onChange={(e) => setSharingOptions({ ...sharingOptions, imaging: e.target.checked })}
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-sm font-medium text-gray-900">Delivery Details:</h4>
                        <TextInput
                            label="Provider Email / Fax"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Personal Message (Optional)</label>
                            <textarea
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-sm min-h-[80px]"
                                placeholder="Add any specific questions or notes for the doctor..."
                            />
                        </div>

                        <Checkbox
                            label="Send a copy to my email"
                            checked={sendCopy}
                            onChange={(e) => setSendCopy(e.target.checked)}
                        />
                    </div>

                    <div className="flex gap-3 pt-2">
                        <Button variant="outline" className="flex-1" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            className="flex-1"
                            onClick={handleSend}
                            loading={isSending}
                            leftIcon={<Send size={16} />}
                        >
                            Send Referral
                        </Button>
                    </div>
                </div>
            )}
        </Modal>
    );
}
