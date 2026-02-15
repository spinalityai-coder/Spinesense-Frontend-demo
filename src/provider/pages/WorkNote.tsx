import React, { useState } from 'react';
import {
    Printer,
    Download,
    Send,
    Calendar,
    User,
    FileText,
    CheckSquare,
    PenTool
} from 'lucide-react';
import { useParams } from 'react-router-dom';

const WorkNote = () => {
    const { patientId } = useParams();

    // Form State
    const [noteType, setNoteType] = useState('work-restriction'); // work-restriction, work-excuse, school-excuse
    const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
    const [endDate, setEndDate] = useState(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]); // 1 week default
    const [restrictions, setRestrictions] = useState({
        lifting: true,
        standing: true,
        bending: true,
        modified: true,
        full: false
    });
    const [customRestrictions, setCustomRestrictions] = useState("");

    const toggleRestriction = (key: keyof typeof restrictions) => {
        setRestrictions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] bg-gray-50">
            {/* Left Panel: Form */}
            <div className="w-[450px] flex flex-col border-r border-gray-200 bg-white overflow-y-auto">
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <FileText className="text-blue-600" size={24} />
                        Work/School Note
                    </h1>
                </div>

                <div className="p-6 space-y-8">
                    {/* Patient Info (Read Only) */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Patient</label>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">MS</div>
                            <div>
                                <div className="font-semibold text-gray-900">Maria Santos</div>
                                <div className="text-xs text-gray-500">DOB: 05/12/1979</div>
                            </div>
                        </div>
                    </div>

                    {/* Note Type */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Note Type</label>
                        <div className="grid grid-cols-1 gap-2">
                            <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${noteType === 'work-restriction' ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-200' : 'hover:bg-gray-50 border-gray-200'}`}>
                                <input type="radio" name="noteType" checked={noteType === 'work-restriction'} onChange={() => setNoteType('work-restriction')} className="hidden" />
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${noteType === 'work-restriction' ? 'border-blue-600' : 'border-gray-400'}`}>
                                    {noteType === 'work-restriction' && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                                </div>
                                <span className="font-medium text-gray-900">Work Restrictions</span>
                            </label>
                            <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${noteType === 'work-excuse' ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-200' : 'hover:bg-gray-50 border-gray-200'}`}>
                                <input type="radio" name="noteType" checked={noteType === 'work-excuse'} onChange={() => setNoteType('work-excuse')} className="hidden" />
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${noteType === 'work-excuse' ? 'border-blue-600' : 'border-gray-400'}`}>
                                    {noteType === 'work-excuse' && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                                </div>
                                <span className="font-medium text-gray-900">Work Excuse (Off Work)</span>
                            </label>
                            <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${noteType === 'school-excuse' ? 'bg-blue-50 border-blue-200 ring-1 ring-blue-200' : 'hover:bg-gray-50 border-gray-200'}`}>
                                <input type="radio" name="noteType" checked={noteType === 'school-excuse'} onChange={() => setNoteType('school-excuse')} className="hidden" />
                                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${noteType === 'school-excuse' ? 'border-blue-600' : 'border-gray-400'}`}>
                                    {noteType === 'school-excuse' && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                                </div>
                                <span className="font-medium text-gray-900">School Excuse</span>
                            </label>
                        </div>
                    </div>

                    {/* Date Range */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Valid Dates</label>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs text-gray-500 mb-1 block">Start Date</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                    />
                                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 mb-1 block">End Date (Inclusive)</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        value={endDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                        className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 text-sm"
                                    />
                                    <Calendar className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Restrictions (Conditional) */}
                    {noteType === 'work-restriction' && (
                        <div className="space-y-3">
                            <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Restrictions</label>
                            <div className="space-y-2">
                                <RestrictionCheckbox
                                    label="No lifting > 10 lbs"
                                    checked={restrictions.lifting}
                                    onChange={() => toggleRestriction('lifting')}
                                />
                                <RestrictionCheckbox
                                    label="No prolonged standing > 30 min"
                                    checked={restrictions.standing}
                                    onChange={() => toggleRestriction('standing')}
                                />
                                <RestrictionCheckbox
                                    label="No bending, twisting, or stooping"
                                    checked={restrictions.bending}
                                    onChange={() => toggleRestriction('bending')}
                                />
                                <RestrictionCheckbox
                                    label="Modified duty required"
                                    checked={restrictions.modified}
                                    onChange={() => toggleRestriction('modified')}
                                />
                            </div>
                            <div className="mt-3">
                                <label className="text-xs text-gray-500 mb-1 block">Additional Comments / Custom Restrictions</label>
                                <textarea
                                    className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-blue-500 focus:border-blue-500"
                                    rows={3}
                                    placeholder="e.g. May return to sedentary work only..."
                                    value={customRestrictions}
                                    onChange={(e) => setCustomRestrictions(e.target.value)}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Panel: Live Preview */}
            <div className="flex-1 bg-gray-100 p-8 overflow-y-auto flex justify-center">
                <div className="bg-white shadow-xl w-[210mm] min-h-[297mm] p-[25mm] relative flex flex-col">
                    {/* Letterhead */}
                    <div className="border-b-2 border-gray-900 pb-6 mb-8 flex justify-between items-end">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">SpineSense Medical Group</h1>
                            <div className="text-sm text-gray-600 mt-1">
                                <p>123 Medical Center Dr, Suite 400</p>
                                <p>San Francisco, CA 94110</p>
                                <p>Ph: (415) 555-0123 • Fax: (415) 555-0124</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <h2 className="text-xl font-light text-gray-500 uppercase tracking-wider">
                                {noteType === 'work-restriction' ? 'Work Status Report' : (noteType === 'school-excuse' ? 'School Excuse Note' : 'Work Excuse Note')}
                            </h2>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-8 text-gray-900 leading-relaxed">
                        <div className="flex justify-between">
                            <div>
                                <span className="font-bold">PATIENT:</span> Maria Santos
                            </div>
                            <div>
                                <span className="font-bold">DOB:</span> 05/12/1979
                            </div>
                            <div>
                                <span className="font-bold">DATE:</span> {new Date().toLocaleDateString()}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <p>To Whom It May Concern:</p>

                            <p>
                                The above named patient is currently under my care for a spinal condition.
                            </p>

                            {noteType === 'work-excuse' && (
                                <p className="font-medium">
                                    Please excuse this patient from work from <strong>{new Date(startDate).toLocaleDateString()}</strong> through <strong>{new Date(endDate).toLocaleDateString()}</strong>.
                                    They may return to work with no restrictions on <strong>{new Date(new Date(endDate).getTime() + 86400000).toLocaleDateString()}</strong>.
                                </p>
                            )}

                            {noteType === 'school-excuse' && (
                                <p className="font-medium">
                                    Please excuse this patient from school from <strong>{new Date(startDate).toLocaleDateString()}</strong> through <strong>{new Date(endDate).toLocaleDateString()}</strong>.
                                </p>
                            )}

                            {noteType === 'work-restriction' && (
                                <div>
                                    <p className="mb-4">
                                        The patient may return to work on <strong>{new Date(startDate).toLocaleDateString()}</strong> with the following restrictions, effective through <strong>{new Date(endDate).toLocaleDateString()}</strong>:
                                    </p>
                                    <ul className="list-disc ml-8 space-y-2">
                                        {restrictions.lifting && <li>No lifting greater than 10 lbs</li>}
                                        {restrictions.standing && <li>No prolonged standing greater than 30 minutes</li>}
                                        {restrictions.bending && <li>No repetitive bending, twisting, or stooping</li>}
                                        {restrictions.modified && <li>Modified duty required</li>}
                                        {customRestrictions && <li>{customRestrictions}</li>}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Signature */}
                    <div className="mt-12 pt-8">
                        <div className="w-64 border-b border-gray-900 mb-2">
                            {/* Signature Placeholder */}
                            <div className="font-cursive text-2xl text-blue-900 mb-1">Michael Torres, MD</div>
                        </div>
                        <p className="font-bold text-gray-900">Michael Torres, MD</p>
                        <p className="text-sm text-gray-600">Board Certified Neurosurgeon</p>
                        <p className="text-sm text-gray-600">SpineSense Medical Group</p>
                    </div>

                    {/* Footer Actions (Overlay) */}
                    <div className="absolute bottom-4 right-4 flex gap-2 print:hidden">
                        <button className="bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-colors" title="Print">
                            <Printer size={20} />
                        </button>
                        <button className="bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-500 transition-colors" title="Download PDF">
                            <Download size={20} />
                        </button>
                        <button className="bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-500 transition-colors" title="Fax">
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RestrictionCheckbox = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: () => void }) => (
    <label className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded cursor-pointer">
        <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${checked ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white'}`}>
            {checked && <CheckSquare size={14} className="text-white" />}
        </div>
        <input type="checkbox" checked={checked} onChange={onChange} className="hidden" />
        <span className={`text-sm ${checked ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>{label}</span>
    </label>
);

export default WorkNote;
