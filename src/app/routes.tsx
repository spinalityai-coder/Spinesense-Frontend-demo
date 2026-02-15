import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './LandingPage';
import AuthLayout from '../shared/layouts/AuthLayout';
import PatientLayout from '../shared/layouts/PatientLayout';
import ProviderLayout from '../shared/layouts/ProviderLayout';
import PatientDashboard from '../patient/pages/Dashboard';
import DocumentUpload from '../patient/pages/DocumentUpload';
import VoiceNarrative from '../patient/pages/VoiceNarrative';
import PatientLogin from '../patient/pages/PatientLogin';
import PatientSignup from '../patient/pages/PatientSignup';
import ConsentFlow from '../patient/pages/ConsentFlow';
import OnboardingTutorial from '../patient/pages/OnboardingTutorial';
import ProviderDashboard from '../provider/pages/Dashboard';
import ProviderLogin from '../provider/pages/ProviderLogin';
import ProviderRegister from '../provider/pages/ProviderRegister';
import PracticeProfile from '../provider/pages/PracticeProfile';
import StaffManagement from '../provider/pages/StaffManagement';
import SymptomJournal from '../patient/pages/SymptomJournal';
import ReferralQueue from '../provider/pages/ReferralQueue';
import AdaptiveQuestionnaire from '../patient/pages/AdaptiveQuestionnaire';
import VisitRecording from '../provider/pages/VisitRecording';
import NoteEditor from '../provider/pages/NoteEditor';
import ProviderSearch from '../patient/pages/ProviderSearch';
import ShareableReport from '../patient/pages/ShareableReport';
import PatientProfile from '../patient/pages/PatientProfile';
import RedFlagAlert from '../patient/pages/RedFlagAlert';
import AssessmentProcessing from '../patient/pages/AssessmentProcessing';
import PatientChart from '../provider/pages/PatientChart';
import DICOMViewer from '../provider/pages/DICOMViewer';
import PriorAuthGenerator from '../provider/pages/PriorAuthGenerator';
import WorkNote from '../provider/pages/WorkNote';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />

            {/* Patient Auth Routes (uses AuthLayout) */}
            <Route path="/patient/login" element={
                <AuthLayout>
                    <PatientLogin />
                </AuthLayout>
            } />
            <Route path="/patient/signup" element={
                <AuthLayout>
                    <PatientSignup />
                </AuthLayout>
            } />

            {/* Legacy Auth Routes - redirect to patient auth */}
            <Route path="/auth" element={<Navigate to="/patient/login" replace />} />
            <Route path="/auth/login" element={<Navigate to="/patient/login" replace />} />
            <Route path="/auth/signup" element={<Navigate to="/patient/signup" replace />} />

            <Route path="/patient" element={<PatientLayout />}>
                <Route index element={<Navigate to="/patient/dashboard" replace />} />
                <Route path="dashboard" element={<PatientDashboard />} />
                <Route path="consent" element={<ConsentFlow />} />
                <Route path="onboarding" element={<OnboardingTutorial />} />
                <Route path="upload" element={<DocumentUpload />} />
                <Route path="narrative" element={<VoiceNarrative />} />
                <Route path="questionnaire" element={<AdaptiveQuestionnaire />} />
                <Route path="search" element={<ProviderSearch />} />
                <Route path="report" element={<ShareableReport />} />
                <Route path="journal" element={<SymptomJournal />} />
                <Route path="profile" element={<PatientProfile />} />
                <Route path="records" element={<div>My Records Placeholder</div>} />
            </Route>

            {/* Standalone Patient Routes (No Layout) */}
            <Route path="/patient/red-flag" element={<RedFlagAlert />} />
            <Route path="/patient/processing" element={<AssessmentProcessing />} />

            {/* Provider Auth Routes (standalone pages with internal AuthLayout) */}
            <Route path="/provider/login" element={<ProviderLogin />} />
            <Route path="/provider/register" element={<ProviderRegister />} />

            {/* Provider Routes (uses ProviderLayout) */}
            <Route path="/provider" element={<ProviderLayout />}>
                <Route index element={<Navigate to="/provider/dashboard" replace />} />
                <Route path="dashboard" element={<ProviderDashboard />} />
                <Route path="referrals" element={<ReferralQueue />} />
                <Route path="practice" element={<PracticeProfile />} />
                <Route path="staff" element={<StaffManagement />} />
                <Route path="patients" element={<div>Patients List Placeholder</div>} />
                <Route path="patients/:id" element={<PatientChart />} />
                <Route path="schedule" element={<div>Schedule Placeholder</div>} />
                <Route path="visit/:patientId" element={<VisitRecording />} />
                <Route path="notes/:noteId" element={<NoteEditor />} />
                <Route path="imaging/:studyId" element={<DICOMViewer />} />
                <Route path="prior-auth/:patientId" element={<PriorAuthGenerator />} />
                <Route path="work-note/:patientId" element={<WorkNote />} />
            </Route>

            {/* 404 Fallback */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
