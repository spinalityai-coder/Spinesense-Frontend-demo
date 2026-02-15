import React, { useState } from 'react';
import {
    CheckCircle,
    Circle,
    AlertTriangle,
    XCircle,
    FileText,
    Printer,
    Download,
    Send,
    ChevronDown,
    ChevronRight,
    AlertCircle
} from 'lucide-react';
import { useParams } from 'react-router-dom';

const PriorAuthGenerator = () => {
    const { patientId } = useParams();
    const [cptCode, setCptCode] = useState('63047');

    return (
        <div className="flex h-[calc(100vh-4rem)]">
            {/* Left Panel: Checklist */}
            <div className="w-1/2 flex flex-col border-r border-gray-200 bg-white overflow-y-auto">
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-2xl font-bold text-gray-900">Prior Authorization Packet</h1>
                    <p className="text-gray-500 mt-1">SANTOS, Maria (DOB: 05/12/1979)</p>
                </div>

                <div className="p-6 space-y-6">
                    {/* Status Alert */}
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
                        <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={20} />
                        <div>
                            <h3 className="font-semibold text-amber-900">Missing Requirement</h3>
                            <p className="text-sm text-amber-800 mt-1">
                                Insurance requires a recent PCP referral letter specifically mentioning "neurosurgery consult".
                            </p>
                            <button className="mt-2 text-sm font-medium text-amber-700 hover:text-amber-900 underline">
                                Request from Dr. Palmer
                            </button>
                        </div>
                    </div>

                    {/* Checklist Items */}
                    <div className="space-y-4">
                        <ChecklistItem
                            status="complete"
                            title="Patient Demographics"
                            detail="Complete"
                        />
                        <ChecklistItem
                            status="complete"
                            title="Insurance Information"
                            detail="BCBS PPO • Member ID: BCBS-8847291"
                        />
                        <ChecklistItem
                            status="complete"
                            title="Clinical History"
                            detail="8-month history of lumbar stenosis symptoms. Progressive neurogenic claudication."
                        />

                        {/* Conservative Care - Expanded */}
                        <div className="border border-gray-200 rounded-lg overflow-hidden">
                            <div className="bg-green-50 px-4 py-3 flex items-start gap-3 border-b border-green-100">
                                <CheckCircle className="text-green-600 mt-0.5" size={20} />
                                <div>
                                    <h3 className="font-medium text-gray-900">Conservative Care</h3>
                                    <p className="text-sm text-gray-500">Requirements met</p>
                                </div>
                            </div>
                            <div className="p-4 bg-gray-50 space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 font-medium">• Physical Therapy</span>
                                    <span className="text-gray-900">12 weeks (Pacific PT)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 font-medium">• ESI #1</span>
                                    <div className="text-right">
                                        <div className="text-gray-900">10/15/2024</div>
                                        <div className="text-xs text-gray-500">Partial relief</div>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 font-medium">• ESI #2</span>
                                    <div className="text-right">
                                        <div className="text-gray-900">12/10/2024</div>
                                        <div className="text-xs text-gray-500">Partial relief</div>
                                    </div>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 font-medium">• Medications</span>
                                    <span className="text-gray-900">Gabapentin, Naproxen</span>
                                </div>
                            </div>
                        </div>

                        <ChecklistItem
                            status="complete"
                            title="Imaging Evidence"
                            detail="MRI showing moderate-severe stenosis L4-5"
                        />

                        {/* Letter of Medical Necessity */}
                        <div className="border border-amber-200 rounded-lg bg-white p-4 flex gap-3 shadow-sm">
                            <AlertCircle className="text-amber-500 mt-0.5" size={20} />
                            <div className="flex-1">
                                <h3 className="font-medium text-gray-900">Letter of Medical Necessity</h3>
                                <p className="text-sm text-gray-500 mb-3">Draft needs review</p>
                                <button className="px-3 py-1.5 bg-amber-100 text-amber-700 text-sm font-medium rounded hover:bg-amber-200 transition-colors">
                                    Generate Draft
                                </button>
                            </div>
                        </div>

                        {/* CPT Codes */}
                        <div className="border border-red-200 rounded-lg bg-white p-4 flex gap-3 shadow-sm ring-1 ring-red-100">
                            <XCircle className="text-red-500 mt-0.5" size={20} />
                            <div className="flex-1">
                                <h3 className="font-medium text-gray-900">CPT Codes</h3>
                                <div className="mt-2">
                                    <select
                                        value={cptCode}
                                        onChange={(e) => setCptCode(e.target.value)}
                                        className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm"
                                    >
                                        <option value="63047">63047 — Lumbar laminectomy, 1 segment</option>
                                        <option value="63030">63030 — Lumbar laminotomy/discectomy</option>
                                        <option value="22612">22612 — Lumbar arthrodesis, posterior</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 border-t border-gray-200 mt-auto bg-gray-50">
                    <div className="flex gap-3">
                        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors">
                            <Send size={18} />
                            Submit Authorization
                        </button>
                        <button className="px-4 py-2.5 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 rounded-lg flex items-center gap-2 font-medium transition-colors">
                            <Download size={18} />
                            PDF
                        </button>
                        <button className="px-4 py-2.5 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 rounded-lg flex items-center gap-2 font-medium transition-colors">
                            <Printer size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Document Preview */}
            <div className="w-1/2 bg-gray-100 p-8 overflow-y-auto">
                <div className="bg-white shadow-lg rounded-sm min-h-[800px] w-full max-w-[210mm] mx-auto p-[25mm] relative">
                    {/* Simplified Document Preview */}
                    <div className="space-y-6 opacity-75 grayscale pointer-events-none select-none">
                        <div className="flex justify-between items-start border-b-2 border-gray-900 pb-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">SpineSense Medical Group</h1>
                                <p className="text-sm text-gray-600">123 Medical Center Dr, Suite 400</p>
                                <p className="text-sm text-gray-600">San Francisco, CA 94110</p>
                            </div>
                            <div className="text-right">
                                <h2 className="text-xl font-light text-gray-500">PRIOR AUTHORIZATION REQUEST</h2>
                                <p className="font-mono mt-2">DATE: {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-bold text-sm uppercase border-b border-gray-300 mb-2 pb-1">Patient</h3>
                                <p>SANTOS, Maria</p>
                                <p>DOB: 05/12/1979</p>
                                <p>ID: 8847291</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm uppercase border-b border-gray-300 mb-2 pb-1">Insurance</h3>
                                <p>Blue Cross Blue Shield PPO</p>
                                <p>Member ID: BCBS-8847291</p>
                                <p>Group: 77399-001</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-sm uppercase border-b border-gray-300 mb-2 pb-1">Requested Procedure</h3>
                            <div className="bg-gray-100 p-3 rounded">
                                <p className="font-mono font-bold">{cptCode}</p>
                                <p>Laminectomy, facetectomy and foraminotomy (unilateral or bilateral with decompression of spinal cord, cauda equina and/or nerve root[s]), (eg, spinal or lateral recess stenosis)), single vertebral segment; lumbar</p>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-bold text-sm uppercase border-b border-gray-300 mb-2 pb-1">Diagnosis</h3>
                            <ul className="list-disc ml-5 space-y-1">
                                <li>M48.061 - Spinal stenosis, lumbar region</li>
                                <li>M54.16 - Radiculopathy, lumbar region</li>
                            </ul>
                        </div>

                        <div className="pt-8">
                            <p className="font-bold">Medical Necessity Statement:</p>
                            <div className="h-32 bg-gray-50 rounded mt-2 border border-gray-100" />
                        </div>
                    </div>

                    {/* Overlay for Draft State */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="text-6xl font-black text-gray-200 -rotate-45 border-4 border-gray-200 p-4 rounded-xl uppercase">
                            DRAFT
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

interface ChecklistItemProps {
    status: 'complete' | 'warning' | 'error';
    title: string;
    detail?: string;
}

const ChecklistItem = ({ status, title, detail }: ChecklistItemProps) => {
    return (
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
            {status === 'complete' && <CheckCircle className="text-green-500 mt-0.5" size={20} />}
            {status === 'warning' && <AlertCircle className="text-amber-500 mt-0.5" size={20} />}
            {status === 'error' && <XCircle className="text-red-500 mt-0.5" size={20} />}

            <div>
                <h3 className="font-medium text-gray-900">{title}</h3>
                {detail && <p className="text-sm text-gray-500">{detail}</p>}
            </div>
        </div>
    );
};

export default PriorAuthGenerator;
