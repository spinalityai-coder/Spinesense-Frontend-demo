// ============================================================================
// CLINICAL NOTES DATA - SpineSense Mock Data
// 3 clinical notes: signed SOAP, in-progress with transcript, signed post-op
// ============================================================================

export interface NoteSection {
    title: string;
    content: string;
}

export interface ClinicalNote {
    id: string;
    patientId: string;
    patientName: string;
    visitDate: string;
    visitTime: string;
    noteType: 'new_consult' | 'follow_up' | 'post_op' | 'procedure' | 'telehealth';
    status: 'draft' | 'pending_review' | 'signed' | 'amended';
    provider: string;

    // Note sections
    chiefComplaint: string;
    hpi: string; // History of Present Illness
    pastMedicalHistory?: string;
    pastSurgicalHistory?: string;
    medications?: string;
    allergies?: string;
    socialHistory?: string;
    familyHistory?: string;
    reviewOfSystems?: string;
    physicalExam: string;
    imaging?: string;
    assessment: string;
    plan: string;

    // AI-related
    isAiGenerated: boolean;
    aiConfidenceScore?: number;
    ambientTranscript?: string;
    manualEdits?: string[];

    // Metadata
    signedAt?: string;
    signedBy?: string;
    createdAt: string;
    updatedAt: string;
    duration?: number; // visit duration in minutes
}

// ============================================================================
// CLINICAL NOTES
// ============================================================================

export const clinicalNotes: ClinicalNote[] = [
    // ---------------------------------------------------------------------------
    // 1. Maria Santos - Complete SOAP Note (Signed)
    // ---------------------------------------------------------------------------
    {
        id: 'note-001',
        patientId: 'pt-001',
        patientName: 'Maria Santos',
        visitDate: '2026-02-03',
        visitTime: '14:30',
        noteType: 'new_consult',
        status: 'signed',
        provider: 'Dr. Michael Torres',

        chiefComplaint: 'Progressive low back pain with bilateral leg pain and difficulty walking for 8 months.',

        hpi: `Maria Santos is a 67-year-old female presenting for evaluation of progressive low back pain and bilateral leg symptoms of 8 months duration.

The patient describes her back pain as constant, dull/aching, located primarily in the lower lumbar region, rated 7/10 on the numeric rating scale. The pain is worsened with standing and walking and improved with sitting and leaning forward.

More significantly, she reports bilateral leg symptoms (left greater than right) characterized by heaviness, aching, and burning that develop with walking. She can currently walk only 2 blocks before her legs "give out" and she must stop and sit. These symptoms are consistent with neurogenic claudication. Sitting provides relief within 2-3 minutes. She reports using a shopping cart in the store to lean forward, which helps.

She also describes numbness on the lateral aspect of her left foot and tingling in her left calf, present for 6 months. No bowel or bladder dysfunction. No saddle anesthesia.

She has failed comprehensive conservative management including:
- 12 weeks of physical therapy (core strengthening, flexion-based program) with minimal lasting relief
- Two L4-5 epidural steroid injections (8/20/25 and 10/15/25) with temporary relief lasting 3 weeks after the first and only 10 days after the second
- Gabapentin 300mg TID with mild improvement in neuropathic symptoms
- Naproxen 500mg BID with mild relief limited by GI upset

The patient reports significant impact on quality of life. She cannot walk without stopping, has difficulty attending church, and has given up her weekly walks with her husband.`,

        pastMedicalHistory: `- Hypertension, controlled
- Type 2 diabetes mellitus, well-controlled, A1c 6.8%
- Hyperlipidemia
- Osteoarthritis, bilateral knees`,

        pastSurgicalHistory: `- Laparoscopic cholecystectomy, 2018, uncomplicated`,

        medications: `1. Gabapentin 300mg PO TID
2. Naproxen 500mg PO BID with food
3. Lisinopril 10mg PO daily
4. Metformin 500mg PO BID
5. Atorvastatin 20mg PO daily`,

        allergies: 'Penicillin (rash)',

        socialHistory: `Retired school teacher. Married, lives with husband. Former smoker (quit 20 years ago, 10 pack-year history). Occasional alcohol. No illicit drugs. Independent in ADLs but limited by pain.`,

        familyHistory: 'Mother: osteoporosis. Father: coronary artery disease, deceased. No family history of spine surgery.',

        reviewOfSystems: `Constitutional: Fatigue with prolonged standing. No fever, chills, unexplained weight loss.
Neurological: Left foot numbness, left calf tingling as detailed in HPI. No bowel/bladder changes.
Musculoskeletal: Back and leg pain as detailed in HPI. Bilateral knee pain from OA.
All other systems reviewed and negative.`,

        physicalExam: `GENERAL: Well-appearing 67-year-old female in no acute distress. Alert and oriented x3.

GAIT: Antalgic gait with slightly widened base. Forward-flexed posture noted.

SPINE:
- Inspection: Normal sagittal and coronal alignment. No obvious deformity.
- Palpation: Tenderness to palpation over L4-5 paraspinal muscles bilaterally. No step-off.
- Range of Motion: Flexion to 70 degrees (limited by leg tightness). Extension limited to 10 degrees and reproduces bilateral leg symptoms. Lateral bending symmetric.
- Special Tests: Seated SLR negative bilaterally. Supine SLR negative bilaterally.

NEUROLOGICAL EXAMINATION:
Motor:
- Hip flexion: 5/5 bilateral
- Knee extension: 5/5 bilateral
- Ankle dorsiflexion: 5/5 right, 5/5 left
- EHL: 5/5 right, 4/5 LEFT (mild weakness)
- Ankle plantarflexion: 5/5 bilateral

Sensory:
- L4 dermatome: Intact bilaterally
- L5 dermatome: Decreased light touch LEFT lateral calf/dorsal foot
- S1 dermatome: Decreased light touch LEFT lateral foot

Reflexes:
- Patellar: 2+ bilateral
- Achilles: 2+ bilateral

Provocative: Extension of lumbar spine reproduces leg symptoms bilaterally (positive extension test, consistent with stenosis).`,

        imaging: `MRI Lumbar Spine without contrast (11/20/2025):
- MODERATE-TO-SEVERE CENTRAL STENOSIS at L4-5 (AP canal diameter approximately 7mm)
- Caused by: broad-based disc bulge, bilateral ligamentum flavum hypertrophy, bilateral facet arthropathy
- Mild bilateral foraminal narrowing at L4-5
- Multilevel mild degenerative disc disease
- No disc herniation

Lumbar X-rays with flexion-extension (6/10/2025):
- Degenerative changes at L4-5 with disc space narrowing
- No spondylolisthesis
- No instability on dynamic views`,

        assessment: `1. Lumbar spinal stenosis, L4-5, moderate-to-severe, with neurogenic claudication
2. Mild left L5 radiculopathy with sensory changes and mild EHL weakness
3. Failed conservative management (PT, injections, medications)

IMPRESSION: 
Mrs. Santos presents with classic neurogenic claudication secondary to confirmed moderate-to-severe lumbar spinal stenosis at L4-5. She has failed comprehensive conservative management over 8 months with only temporary relief from epidural injections. Her symptoms are significantly impacting her quality of life and functional independence. She has mild neurological deficit (left L5 radiculopathy with EHL weakness) that appears stable.

She is a reasonable candidate for surgical decompression (L4-5 laminectomy) if she elects to proceed. Her medical comorbidities are well-controlled. No instability is present on dynamic imaging, so fusion is not indicated at this time.`,

        plan: `1. DISCUSSED surgical and non-surgical options at length:
   - Continued conservative management: reasonable but unlikely to provide lasting relief given trajectory
   - Surgical decompression: L4-5 laminectomy with likely good relief of leg symptoms (80-85% success rate for claudication)
   
2. RISKS of surgery discussed including but not limited to: infection, bleeding, dural tear, nerve injury, failure to improve, adjacent level disease, need for future surgery, medical complications.

3. Patient to discuss with family and will return in 2 weeks for surgical planning if she elects to proceed.

4. Pre-operative clearance: Will need cardiology clearance given age and HTN. Labs ordered.

5. Continue current medications pending decision.

6. Provided SpineSense educational materials on lumbar stenosis and laminectomy.

7. RETURN: 2 weeks for follow-up and surgical planning if patient elects to proceed.

Patient verbalized understanding and agreement with plan.`,

        isAiGenerated: false,
        signedAt: '2026-02-03T16:45:00Z',
        signedBy: 'Dr. Michael Torres',
        createdAt: '2026-02-03T14:30:00Z',
        updatedAt: '2026-02-03T16:45:00Z',
        duration: 45,
    },

    // ---------------------------------------------------------------------------
    // 2. James Chen - In-Progress Note (Ambient Recording, Pending Review)
    // ---------------------------------------------------------------------------
    {
        id: 'note-002',
        patientId: 'pt-002',
        patientName: 'James Chen',
        visitDate: '2026-02-07',
        visitTime: '10:30',
        noteType: 'follow_up',
        status: 'pending_review',
        provider: 'Dr. Michael Torres',

        chiefComplaint: 'Cervical disc herniation C5-6 with left arm radiculopathy - 4-week follow-up after cervical epidural injection.',

        hpi: `James Chen is a 45-year-old male returning for follow-up 4 weeks after receiving a cervical epidural steroid injection for left C6 radiculopathy secondary to C5-6 disc herniation.

Per patient, he experienced approximately 50% improvement in arm pain for 2 weeks following the injection. The shooting pain down his arm was significantly reduced. However, over the past 2 weeks, symptoms have gradually returned to approximately 70% of baseline.

Current symptoms: Left arm pain rated 5/10 (down from 7/10 before injection), still radiating from neck to thumb. Numbness in thumb and index finger persists. No new weakness. Neck stiffness has improved slightly.

He has continued physical therapy and reports some benefit from traction.`,

        physicalExam: `CERVICAL SPINE:
- ROM: Flexion and extension mildly limited. Lateral rotation improved.
- Spurling test: Positive on left, reproduces arm symptoms

NEUROLOGICAL:
- Motor: Wrist extension 4+/5 left (improved from 4/5), all other strength 5/5
- Sensory: Decreased light touch left thumb/index finger (unchanged)
- Reflexes: Left biceps 1+ (diminished), triceps 2+ bilaterally`,

        imaging: 'MRI (12/01/2025) reviewed: Left paracentral disc herniation C5-6 with left C6 nerve root compression. No cord compression or myelomalacia.',

        assessment: `1. Left C6 radiculopathy secondary to C5-6 disc herniation
2. Status post cervical ESI with partial temporary response`,

        plan: `1. Discussed options:
   - Continue conservative care: PT, time, possible repeat injection
   - Surgical option: ACDF C5-6 has good outcomes for persistent radiculopathy
   
2. Given partial response to injection and 4+ months of symptoms, surgery is reasonable but patient prefers to try one more injection.

3. Schedule repeat cervical ESI in 2 weeks.

4. Continue PT.

5. If no sustained improvement after second injection, will proceed with surgical planning.

6. Return 6 weeks for reassessment.`,

        isAiGenerated: true,
        aiConfidenceScore: 87,
        ambientTranscript: `[AMBIENT RECORDING TRANSCRIPT - 10:32 AM]

DR. TORRES: Good morning, James. Come on in, have a seat. How are you feeling since the injection?

JAMES CHEN: Hi, Doctor. Well, it definitely helped at first. For the first two weeks, the shooting pain down my arm was way better. I'd say maybe 50% better?

DR. TORRES: That's good to hear. And how about now?

JAMES CHEN: It's been creeping back. The last couple weeks, it's been getting worse again. Not quite as bad as before, but probably like 70% of what it was.

DR. TORRES: I see. So you're still having some pain radiating down to your hand?

JAMES CHEN: Yeah, same pattern. Neck, then down the outside of my arm, into my thumb. The numbness in my thumb and first finger is still there too.

DR. TORRES: Any new symptoms? Any weakness in your grip? Trouble with buttons?

JAMES CHEN: No, I don't think so. Actually my grip feels a little stronger maybe?

DR. TORRES: Have you been keeping up with physical therapy?

JAMES CHEN: Yes, twice a week. The traction seems to help while I'm there.

DR. TORRES: Good. Let me examine you...

[Physical exam conducted]

DR. TORRES: James, your exam is about the same, maybe slightly improved motor strength. Your MRI shows a clear disc herniation pressing on the nerve, which matches your symptoms perfectly.

Here's where we are: The injection gave you temporary relief, which tells us the diagnosis is right. But temporary isn't enough. We have a few options.

One, we can try another injection and continued PT. Some people get more lasting relief with a second one.

Two, if the symptoms aren't getting better, surgery - called an ACDF - has very good results for cases like yours. We'd remove the disc and fuse C5 and C6. Most patients get excellent relief of arm pain.

JAMES CHEN: I'd rather try another injection first if you think it might help. I'm not ready for surgery yet.

DR. TORRES: That's reasonable. We'll schedule another injection in about two weeks. If that doesn't give you longer relief, we should seriously discuss surgery. Does that work?

JAMES CHEN: Yeah, that sounds good.

[END TRANSCRIPT 10:52 AM]`,

        manualEdits: ['HPI reviewed and minor clarifications added', 'Plan item #3 added regarding injection scheduling'],
        createdAt: '2026-02-07T10:30:00Z',
        updatedAt: '2026-02-07T10:55:00Z',
        duration: 25,
    },

    // ---------------------------------------------------------------------------
    // 3. Karen Mitchell - Post-Op Follow-Up Note (Signed)
    // ---------------------------------------------------------------------------
    {
        id: 'note-003',
        patientId: undefined,
        patientName: 'Karen Mitchell',
        visitDate: '2026-02-03',
        visitTime: '09:15',
        noteType: 'post_op',
        status: 'signed',
        provider: 'Dr. Michael Torres',

        chiefComplaint: '6-week post-operative follow-up after L4-5 laminectomy.',

        hpi: `Karen Mitchell is a 54-year-old female here for 6-week post-operative follow-up after L4-5 laminectomy performed on 01/03/2026 for lumbar spinal stenosis with neurogenic claudication.

Pre-operatively she had bilateral leg pain and heaviness with walking limited to 1 block. Walking tolerance has dramatically improved - she can now walk 6+ blocks without leg symptoms.

Current status:
- Incision healed well, no drainage or redness
- Back pain: 3/10, improved from pre-op 6/10
- Leg pain: 1/10, improved from pre-op 7/10
- No numbness or weakness
- Has been participating in physical therapy 2x/week
- Activity: Walking daily, light housework, no heavy lifting per instructions

She denies any new symptoms, fever, chills, bowel or bladder changes.`,

        physicalExam: `GENERAL: Well-appearing, comfortable, ambulating without difficulty.

SURGICAL SITE:
- Incision well-healed, no erythema, no drainage, no fluctuance
- Sutures removed previously
- Minimal tenderness to palpation

NEUROLOGICAL:
- Motor: 5/5 throughout bilateral lower extremities
- Sensory: Intact bilateral L4, L5, S1 dermatomes
- Reflexes: 2+ bilateral patellar and Achilles
- Gait: Normal, no listing, good heel and toe walk`,

        imaging: `Post-operative X-rays (today):
- AP and lateral lumbar spine
- Adequate decompression at L4-5
- No hardware (no fusion performed)
- Alignment stable
- No concerning findings`,

        assessment: `L4-5 laminectomy, 6 weeks post-operative, excellent recovery.
- Significant improvement in neurogenic claudication - walking now 6+ blocks
- Incision healed
- No neurological deficits
- X-rays stable`,

        plan: `1. PROGRESS: Excellent recovery. Patient very pleased with outcome.

2. ACTIVITY: 
   - May gradually increase activity as tolerated
   - Continue avoiding heavy lifting (>20 lbs) for 2 more weeks
   - May begin gentle core strengthening at PT

3. PHYSICAL THERAPY: Continue 2x/week for 4 more weeks, focus on core stabilization.

4. MEDICATIONS: 
   - Discontinue narcotic pain medication (patient already weaned off)
   - May use acetaminophen or ibuprofen as needed

5. WORK: May return to sedentary desk work. Full duty in 4 weeks if progressing.

6. RETURN: 6 weeks for final post-op check, then as needed.

7. PRECAUTIONS: Return immediately if fever, increasing pain, wound changes, new weakness, or bowel/bladder changes.

Patient verbalized understanding. No questions.`,

        isAiGenerated: false,
        signedAt: '2026-02-03T09:45:00Z',
        signedBy: 'Dr. Michael Torres',
        createdAt: '2026-02-03T09:15:00Z',
        updatedAt: '2026-02-03T09:45:00Z',
        duration: 30,
    },
];

// Utility functions
export const getNoteById = (id: string): ClinicalNote | undefined => {
    return clinicalNotes.find(n => n.id === id);
};

export const getNotesByPatientId = (patientId: string): ClinicalNote[] => {
    return clinicalNotes.filter(n => n.patientId === patientId);
};

export const getNotesByStatus = (status: ClinicalNote['status']): ClinicalNote[] => {
    return clinicalNotes.filter(n => n.status === status);
};

export const getPendingNotes = (): ClinicalNote[] => {
    return clinicalNotes.filter(n => n.status === 'pending_review' || n.status === 'draft');
};

export const getAiGeneratedNotes = (): ClinicalNote[] => {
    return clinicalNotes.filter(n => n.isAiGenerated);
};
