import { useRef } from 'react';
import { getAssessmentByPatientId } from '../../data/assessments';
import { Printer, Download, Share2, AlertTriangle, FileText, User } from 'lucide-react';
import Button from '../../shared/components/Button';
import Badge from '../../shared/components/Badge';

// Get Maria Santos' assessment data
const assessment = getAssessmentByPatientId('pt-001');

const patientData = {
    name: 'Maria Santos',
    dob: '1958-04-12',
    mrn: 'MRN-89201',
    age: 67,
    sex: 'Female',
};

export default function ShareableReport() {
    const reportRef = useRef<HTMLDivElement>(null);
    const currentDate = new Date().toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    if (!assessment) return <div>Assessment not found</div>;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 print:p-0 print:bg-white">
            {/* Action Bar (Hidden in Print) */}
            <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between print:hidden">
                <h1 className="text-2xl font-bold text-gray-900">Assessment Report</h1>
                <div className="flex gap-3">
                    <Button variant="outline" leftIcon={<Share2 size={16} />}>
                        Share
                    </Button>
                    <Button variant="outline" leftIcon={<Download size={16} />}>
                        Download PDF
                    </Button>
                    <Button variant="primary" leftIcon={<Printer size={16} />} onClick={handlePrint}>
                        Print
                    </Button>
                </div>
            </div>

            {/* Report Content */}
            <div
                ref={reportRef}
                className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden print:shadow-none print:rounded-none"
            >
                {/* Report Header */}
                <div className="bg-slate-900 text-white p-8 print:p-6 print:text-black print:bg-white print:border-b-2 print:border-black">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 bg-teal-500 rounded flex items-center justify-center print:hidden">
                                    <span className="font-bold text-lg">S</span>
                                </div>
                                <span className="text-2xl font-bold tracking-tight">
                                    Spine<span className="text-teal-400 print:text-black">Sense</span>
                                </span>
                            </div>
                            <h2 className="text-xl font-light opacity-90">Comprehensive Spine Assessment</h2>
                        </div>
                        <div className="text-right">
                            <p className="text-sm opacity-70 mb-1">Generated on</p>
                            <p className="font-medium">{currentDate}</p>
                            <p className="text-xs opacity-50 mt-2">ID: {assessment.id}</p>
                        </div>
                    </div>
                </div>

                {/* Patient Info Bar */}
                <div className="bg-slate-50 border-b border-gray-200 p-6 flex flex-wrap gap-8 print:bg-white print:border-b">
                    <div className="flex items-center gap-3">
                        <User className="text-gray-400 print:hidden" size={20} />
                        <div>
                            <p className="text-xs text-gray-500 uppercase font-semibold">Patient</p>
                            <p className="font-medium text-gray-900">{patientData.name}</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">DOB / Age</p>
                        <p className="font-medium text-gray-900">{patientData.dob} ({patientData.age})</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">MRN</p>
                        <p className="font-medium text-gray-900">{patientData.mrn}</p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Sex</p>
                        <p className="font-medium text-gray-900">{patientData.sex}</p>
                    </div>
                </div>

                <div className="p-8 space-y-8 print:p-6 print:space-y-6">
                    {/* 1. Clinical Summary */}
                    <section>
                        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2 flex items-center gap-2">
                            <FileText size={20} className="text-teal-600 print:hidden" />
                            Clinical Summary
                        </h3>
                        <p className="text-gray-700 leading-relaxed text-justify">
                            {assessment.clinicalSummary}
                        </p>
                    </section>

                    {/* 2. Assessment Results (Diagnoses) */}
                    <section>
                        <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                            Assessment Results
                        </h3>
                        <div className="space-y-4">
                            {assessment.diagnoses.map((diagnosis, index) => (
                                <div key={index} className="bg-gray-50 rounded-lg p-5 border border-gray-200 print:bg-white print:border-gray-300">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-gray-900 text-lg">
                                            {index + 1}. {diagnosis.name}
                                        </h4>
                                        <Badge status={index === 0 ? 'urgent' : 'routine'}>
                                            {diagnosis.likelihood}% Match
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-3 font-mono">ICD-10: {diagnosis.icdCode}</p>
                                    <p className="text-gray-700">{diagnosis.explanation}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 3. Surgical Likelihood */}
                    <section className="break-inside-avoid">
                        <h3 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-2">
                            Surgical Candidacy Analysis
                        </h3>
                        <div className="flex items-start gap-6 p-5 bg-slate-50 rounded-xl border border-slate-200 print:bg-white print:border-gray-300">
                            <div className="w-24 text-center print:hidden">
                                <div className="text-3xl font-bold text-teal-700">{assessment.surgicalLikelihood.score}%</div>
                                <div className="text-xs text-gray-500 font-medium uppercase mt-1">Likelihood</div>
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold text-gray-900 mb-2">
                                    {assessment.surgicalLikelihood.score > 70 ? 'High Likelihood of Surgical Benefit' :
                                        assessment.surgicalLikelihood.score > 40 ? 'Moderate Surgical Consideration' : 'Low Surgical Priority'}
                                </p>
                                <p className="text-gray-700 mb-3">{assessment.surgicalLikelihood.explanation}</p>
                                <p className="text-xs text-gray-500 italic">
                                    {assessment.surgicalLikelihood.disclaimer}
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* 4. Recommended Next Steps */}
                    <section className="break-inside-avoid">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                            Recommended Next Steps
                        </h3>
                        <ul className="space-y-3">
                            {assessment.recommendedNextSteps.map((step, index) => (
                                <li key={index} className="flex gap-4">
                                    <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex-shrink-0 flex items-center justify-center font-bold text-xs mt-0.5 print:border print:border-black print:text-black print:bg-white">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-gray-900">{step.recommendation}</p>
                                        <p className="text-gray-600 text-sm">{step.rationale}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* 5. Alerts / Red Flags */}
                    {assessment.whatWouldChangeThePlan.some(item => !item.checked) && (
                        <section className="break-inside-avoid mt-6">
                            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 print:bg-white print:border-amber-500">
                                <div className="flex items-center gap-2 mb-2">
                                    <AlertTriangle className="text-amber-600 print:text-black" size={20} />
                                    <h4 className="font-bold text-amber-900 print:text-black">Warning Signs to Watch</h4>
                                </div>
                                <ul className="list-disc pl-5 space-y-1 text-sm text-amber-900 print:text-black">
                                    {assessment.whatWouldChangeThePlan
                                        .filter(item => !item.checked)
                                        .map((item, idx) => (
                                            <li key={idx}>
                                                <span className="font-medium">{item.condition}:</span> {item.impact}
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                        </section>
                    )}
                </div>

                {/* Footer Disclaimer */}
                <div className="bg-gray-50 p-6 border-t border-gray-200 text-center print:bg-white print:border-t">
                    <p className="text-xs text-gray-500 max-w-2xl mx-auto">
                        This report is generated by SpineSense AI based on patient-reported data and available records.
                        It is intended for educational and informational purposes only and does not constitute a medical diagnosis or treatment plan.
                        Always consult with a qualified healthcare provider for professional medical advice.
                    </p>
                </div>
            </div>
        </div>
    );
}
