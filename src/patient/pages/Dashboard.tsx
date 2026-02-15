import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    CheckCircle,
    Info,
    Search,
    ClipboardList,
    Activity,
    PenLine,
    AlertTriangle,
    FileText,
    Share2,
    BarChart3,
    Download,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';
import {
    DiagnosisCard,
    SurgicalLikelihoodGauge,
    DisclaimerBanner,
    Button,
} from '../../shared/components';
import { getAssessmentByPatientId } from '../../data/assessments';

// Get Maria Santos' assessment data (patientId: 'pt-001')
const assessment = getAssessmentByPatientId('pt-001');

// Educational content for accordion cards
const educationalItems = [
    {
        title: 'Understanding Lumbar Spinal Stenosis',
        content: 'Lumbar spinal stenosis is a narrowing of the spinal canal in the lower back that puts pressure on the nerves traveling to your legs. The most common symptom is leg pain or heaviness when walking that improves when you sit down or lean forward. This happens because bending forward opens up the spinal canal and takes pressure off the nerves. Treatment options range from physical therapy and medications to surgical decompression in appropriate cases.',
    },
    {
        title: 'What to Expect at a Spine Surgery Consultation',
        content: 'During your consultation, the surgeon will review your symptoms, examine you, and look at your imaging studies. They will explain your diagnosis, discuss all treatment options (including non-surgical alternatives), and answer your questions. If surgery is recommended, they will explain the specific procedure, expected outcomes, and potential risks. Bring your imaging CDs, medication list, and a list of questions.',
    },
    {
        title: 'Questions to Ask Your Spine Surgeon',
        content: 'Consider asking: What is my specific diagnosis? What are all my treatment options? What are the success rates for the recommended surgery? What are the risks and potential complications? How long is the recovery? Will I need physical therapy after surgery? Are there activities I should avoid? What happens if I choose not to have surgery?',
    },
    {
        title: 'Non-Surgical Treatment Options',
        content: 'Many spine conditions can be managed without surgery. Options include physical therapy to strengthen core muscles and improve flexibility, medications for pain and inflammation, epidural steroid injections for targeted relief, activity modifications, and lifestyle changes like weight management. These treatments may provide sufficient improvement to avoid or delay surgery. Your healthcare team can help determine the best approach for your situation.',
    },
];

export default function PatientResultsDashboard() {
    const [expandedEducation, setExpandedEducation] = useState<number | null>(null);

    if (!assessment) {
        return (
            <div className="p-6 text-center">
                <p className="text-gray-600">Assessment not found.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* SECTION 1 — Success Banner */}
            <div className="bg-green-50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="text-white" size={24} />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-green-900">Your Assessment is Complete</h2>
                        <p className="text-sm text-green-700 mt-1">Last updated: February 5, 2026</p>
                    </div>
                </div>
            </div>

            <DisclaimerBanner>
                These results are educational and do not replace professional medical advice.
            </DisclaimerBanner>

            {/* SECTION 2 — Potential Diagnoses */}
            <section>
                <div className="flex items-center gap-2 mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Potential Diagnoses</h3>
                    <Info className="text-gray-400" size={18} />
                </div>

                <div className="space-y-3">
                    <DiagnosisCard
                        rank={1}
                        name="Lumbar Spinal Stenosis (L4-5)"
                        likelihood={78}
                        explanation="Narrowing of the spinal canal at L4-5 that may compress nerves going to your legs. Consistent with your walking limitations and leg symptoms."
                        learnMore={assessment.diagnoses[0]?.learnMore}
                    />
                    <DiagnosisCard
                        rank={2}
                        name="Degenerative Disc Disease (L4-5, L5-S1)"
                        likelihood={65}
                        explanation="Age-related wear of the discs between your vertebrae. Your MRI shows disc degeneration at multiple levels, most significantly at L4-5, contributing to stenosis and back pain."
                        learnMore={assessment.diagnoses[1]?.learnMore}
                    />
                    <DiagnosisCard
                        rank={3}
                        name="Left L5 Radiculopathy"
                        likelihood={58}
                        explanation="Irritation of the L5 nerve root, explaining your left leg pain and tingling. Your left foot numbness and mild weakness in lifting your big toe suggest L5 nerve involvement."
                        learnMore={assessment.diagnoses[2]?.learnMore}
                    />
                </div>
            </section>

            {/* SECTION 3 — Surgical Likelihood */}
            <section className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex flex-col items-center">
                    <SurgicalLikelihoodGauge score={72} size="lg" showDisclaimer={false} />
                    <p className="mt-4 text-sm text-gray-600 text-center leading-relaxed">
                        Based on your symptom duration (8 months), failed conservative treatments,
                        functional limitations, and imaging findings, surgical evaluation may be appropriate.
                    </p>
                    <p className="mt-3 text-xs text-gray-400 italic text-center">
                        This is an educational estimate only and does not replace professional medical advice.
                        Many factors beyond what is captured here influence surgical decision-making.
                    </p>
                </div>
            </section>

            {/* SECTION 4 — Recommended Next Steps */}
            <section>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Next Steps</h3>
                <div className="space-y-3">
                    {/* Step 1 */}
                    <div className="bg-white border border-gray-200 rounded-lg p-4 border-l-4 border-l-teal-500">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 font-bold text-sm">
                                1
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <Search size={18} className="text-teal-600" />
                                    <h4 className="font-semibold text-gray-900">Schedule a spine surgeon consultation</h4>
                                </div>
                                <p className="text-sm text-gray-600 mb-3">
                                    Your symptoms suggest you'd benefit from evaluation by a spine specialist.
                                </p>
                                <Link to="/patient/search">
                                    <Button variant="primary" size="sm">
                                        Find a Spine Surgeon
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="bg-white border border-gray-200 rounded-lg p-4 border-l-4 border-l-blue-500">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                                2
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <ClipboardList size={18} className="text-blue-600" />
                                    <h4 className="font-semibold text-gray-900">Bring your SpineSense report</h4>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Your surgeon will have the full picture of your symptoms, history, and imaging findings.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="bg-white border border-gray-200 rounded-lg p-4 border-l-4 border-l-purple-500">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold text-sm">
                                3
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <Activity size={18} className="text-purple-600" />
                                    <h4 className="font-semibold text-gray-900">Continue physical therapy</h4>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Core strength and flexibility exercises are beneficial regardless of whether you proceed with surgery.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Step 4 */}
                    <div className="bg-white border border-gray-200 rounded-lg p-4 border-l-4 border-l-green-500">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-sm">
                                4
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <PenLine size={18} className="text-green-600" />
                                    <h4 className="font-semibold text-gray-900">Keep tracking symptoms</h4>
                                </div>
                                <p className="text-sm text-gray-600">
                                    Longitudinal data about your pain levels and functional status helps your surgeon make better decisions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5 — Safety Checklist */}
            <section className="bg-amber-50 border border-amber-200 rounded-xl p-4 border-l-4 border-l-amber-500">
                <div className="flex items-start gap-3">
                    <AlertTriangle className="text-amber-600 flex-shrink-0 mt-0.5" size={24} />
                    <div>
                        <h3 className="font-bold text-amber-900 text-lg">Seek Medical Attention If You Experience:</h3>
                        <ul className="mt-3 space-y-2 text-sm text-amber-800">
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0" />
                                New or worsening leg weakness
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0" />
                                Bowel or bladder dysfunction
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0" />
                                Saddle area numbness
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0" />
                                Fever with back pain
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full flex-shrink-0" />
                                Significant trauma or fall
                            </li>
                        </ul>
                        <p className="mt-4 text-red-700 font-bold text-sm">
                            If you experience any of these, seek emergency care immediately.
                        </p>
                    </div>
                </div>
            </section>

            {/* SECTION 6 — Quick Actions */}
            <section>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
                    <Link
                        to="/patient/report"
                        className="flex-shrink-0 flex flex-col items-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors min-w-[80px]"
                    >
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                            <FileText className="text-slate-600" size={22} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium text-center">View Report</span>
                    </Link>

                    <Link
                        to="/patient/search"
                        className="flex-shrink-0 flex flex-col items-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors min-w-[80px]"
                    >
                        <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                            <Share2 className="text-teal-600" size={22} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium text-center">Share with Provider</span>
                    </Link>

                    <Link
                        to="/patient/journal"
                        className="flex-shrink-0 flex flex-col items-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors min-w-[80px]"
                    >
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <BarChart3 className="text-purple-600" size={22} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium text-center">Track Symptoms</span>
                    </Link>

                    <button
                        onClick={() => {/* Placeholder for PDF download */ }}
                        className="flex-shrink-0 flex flex-col items-center gap-2 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors min-w-[80px]"
                    >
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Download className="text-blue-600" size={22} />
                        </div>
                        <span className="text-xs text-gray-600 font-medium text-center">Download PDF</span>
                    </button>
                </div>
            </section>

            {/* SECTION 7 — Educational Content */}
            <section>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Learn More</h3>
                <div className="space-y-2">
                    {educationalItems.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-lg overflow-hidden"
                        >
                            <button
                                onClick={() => setExpandedEducation(expandedEducation === index ? null : index)}
                                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-medium text-gray-900">{item.title}</span>
                                {expandedEducation === index ? (
                                    <ChevronUp className="text-gray-400 flex-shrink-0" size={20} />
                                ) : (
                                    <ChevronDown className="text-gray-400 flex-shrink-0" size={20} />
                                )}
                            </button>
                            {expandedEducation === index && (
                                <div className="px-4 pb-4">
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {item.content}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
