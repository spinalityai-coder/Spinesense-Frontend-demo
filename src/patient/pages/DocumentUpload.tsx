import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Upload,
    FileText,
    Image,
    X,
    Eye,
    Check,
    Loader2,
    ClipboardPaste
} from 'lucide-react';
import { Button, Badge, Card } from '../../shared/components';

interface UploadedFile {
    id: string;
    name: string;
    size: string;
    type: 'pdf' | 'image';
    status: 'processed' | 'ocr_complete' | 'processing';
}

const mockUploadedFiles: UploadedFile[] = [
    { id: '1', name: 'Lumbar_MRI_Report_Dec2024.pdf', size: '2.3 MB', type: 'pdf', status: 'processed' },
    { id: '2', name: 'Dr_Smith_Clinic_Notes.pdf', size: '1.1 MB', type: 'pdf', status: 'processed' },
    { id: '3', name: 'Lab_Results_Jan2025.jpg', size: '890 KB', type: 'image', status: 'ocr_complete' },
    { id: '4', name: 'EMG_Report.pdf', size: '1.5 MB', type: 'pdf', status: 'processing' },
];

const sampleClinicNote = `REFERRAL TO SPINE SURGERY

Patient: Maria Santos, 67F
Chief Complaint: Lower back and bilateral leg pain x 8 months

Clinical Summary: Patient presents with progressive symptoms of neurogenic claudication. 
Reports leg heaviness and pain when walking more than 2 blocks, relieved by sitting or 
leaning forward. Has completed 12 weeks of physical therapy and received 2 epidural 
steroid injections with only temporary relief. Currently on gabapentin 300mg TID and 
naproxen 500mg BID.

Requesting evaluation for possible surgical intervention.`;

export function DocumentUpload() {
    const navigate = useNavigate();
    const [files] = useState<UploadedFile[]>(mockUploadedFiles);
    const [myChartText, setMyChartText] = useState(sampleClinicNote);
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        // Mock: files would be added here
    };

    const getFileIcon = (type: 'pdf' | 'image') => {
        return type === 'pdf' ? (
            <FileText className="text-red-500" size={20} />
        ) : (
            <Image className="text-blue-500" size={20} />
        );
    };

    const getStatusBadge = (status: UploadedFile['status']) => {
        switch (status) {
            case 'processed':
                return (
                    <Badge status="routine" size="sm">
                        <Check size={12} className="mr-1" />
                        Processed
                    </Badge>
                );
            case 'ocr_complete':
                return (
                    <Badge status="info" size="sm">
                        <Check size={12} className="mr-1" />
                        OCR Complete
                    </Badge>
                );
            case 'processing':
                return (
                    <Badge status="moderate" size="sm">
                        <Loader2 size={12} className="mr-1 animate-spin" />
                        Processing...
                    </Badge>
                );
        }
    };

    const handleContinue = () => {
        navigate('/patient/narrative');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    Upload Your Medical Records
                </h1>
                <p className="text-gray-600 mt-2">
                    Share your MRI reports, clinic notes, and imaging studies.
                    We accept PDF, JPG, and PNG files.
                </p>
            </div>

            {/* Dropzone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
                    border-2 border-dashed rounded-xl p-8 text-center
                    transition-all duration-200 cursor-pointer
                    ${isDragOver
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-300 hover:border-teal-400 hover:bg-gray-50'
                    }
                `}
            >
                <div className="flex flex-col items-center gap-3">
                    <div className={`
                        w-16 h-16 rounded-full flex items-center justify-center
                        transition-colors duration-200
                        ${isDragOver ? 'bg-teal-100' : 'bg-gray-100'}
                    `}>
                        <Upload
                            size={28}
                            className={isDragOver ? 'text-teal-600' : 'text-gray-500'}
                        />
                    </div>
                    <div>
                        <p className="font-medium text-gray-700">
                            Drag files here or tap to upload
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            PDF, JPG, PNG up to 25MB each
                        </p>
                    </div>
                </div>
            </div>

            {/* Uploaded Files List */}
            {files.length > 0 && (
                <Card padding="none">
                    <div className="divide-y divide-gray-100">
                        {files.map((file) => (
                            <div
                                key={file.id}
                                className="flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
                            >
                                {/* File Icon */}
                                <div className="flex-shrink-0">
                                    {getFileIcon(file.type)}
                                </div>

                                {/* File Info */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">
                                        {file.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        {file.size}
                                    </p>
                                </div>

                                {/* Status Badge */}
                                <div className="flex-shrink-0">
                                    {getStatusBadge(file.status)}
                                </div>

                                {/* Actions */}
                                <div className="flex-shrink-0 flex items-center gap-1">
                                    <button
                                        className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                                        title="Preview"
                                    >
                                        <Eye size={16} />
                                    </button>
                                    <button
                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                        title="Remove"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Separator */}
            <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-sm text-gray-500 font-medium">OR</span>
                <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Paste from MyChart Section */}
            <Card>
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <ClipboardPaste size={20} className="text-teal-600" />
                        <h2 className="font-semibold text-gray-900">
                            Paste Text from MyChart
                        </h2>
                    </div>
                    <p className="text-sm text-gray-600">
                        Copy and paste clinic notes, messages, or summaries from your patient portal.
                    </p>
                    <textarea
                        value={myChartText}
                        onChange={(e) => setMyChartText(e.target.value)}
                        rows={8}
                        className="
                            w-full px-4 py-3 border border-gray-300 rounded-lg
                            text-sm text-gray-700 
                            focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent
                            resize-none
                        "
                        placeholder="Paste your clinic notes here..."
                    />
                </div>
            </Card>

            {/* Continue Button */}
            <div className="pt-2">
                <Button
                    onClick={handleContinue}
                    size="lg"
                    className="w-full"
                >
                    Continue to Assessment
                </Button>
            </div>
        </div>
    );
}

export default DocumentUpload;
