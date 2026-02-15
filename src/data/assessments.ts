// ============================================================================
// ASSESSMENTS DATA - SpineSense Mock Data
// ============================================================================

export interface Diagnosis {
    name: string;
    icdCode: string;
    likelihood: number; // 0-100
    explanation: string;
    learnMore: string;
    provenanceTags: ('patient_reported' | 'imaging_showed' | 'exam_finding' | 'inferred')[];
}

export interface NextStep {
    type: 'consultation' | 'imaging' | 'injection' | 'therapy' | 'surgery' | 'watchful_waiting' | 'medication';
    recommendation: string;
    urgency: 'routine' | 'soon' | 'urgent';
    rationale: string;
}

export interface WhatWouldChange {
    condition: string;
    impact: string;
    checked: boolean;
}

export interface EducationalContent {
    title: string;
    type: 'article' | 'video' | 'infographic';
    url: string;
    duration?: string;
}

export interface Assessment {
    id: string;
    patientId: string;
    createdAt: string;
    updatedAt: string;
    status: 'pending' | 'in_progress' | 'completed' | 'reviewed_by_provider';

    // AI Analysis Results
    clinicalSummary: string;
    diagnoses: Diagnosis[];
    surgicalLikelihood: {
        score: number; // 0-100
        explanation: string;
        confidence: 'low' | 'moderate' | 'high';
        disclaimer: string;
    };
    recommendedNextSteps: NextStep[];
    whatWouldChangeThePlan: WhatWouldChange[];
    educationalContent: EducationalContent[];

    // Metadata
    aiModelVersion: string;
    processingTimeMs: number;
}

// ============================================================================
// ASSESSMENT DATA
// ============================================================================

export const assessments: Assessment[] = [
    // ---------------------------------------------------------------------------
    // Maria Santos Assessment
    // ---------------------------------------------------------------------------
    {
        id: 'assess-001',
        patientId: 'pt-001',
        createdAt: '2026-02-03T14:30:00Z',
        updatedAt: '2026-02-03T14:32:15Z',
        status: 'reviewed_by_provider',

        clinicalSummary: `Maria is a 67-year-old woman with an 8-month history of progressive low back and bilateral leg pain consistent with neurogenic claudication. Her symptoms are classic for lumbar spinal stenosis: leg pain and heaviness with walking that improves with sitting or leaning forward. She has failed comprehensive conservative management including 12 weeks of physical therapy and two epidural steroid injections with only temporary relief. MRI confirms moderate-to-severe central stenosis at L4-5. Her neurological exam shows mild L5 radiculopathy on the left with EHL weakness. She has no red flag symptoms and is a reasonable surgical candidate if she elects to proceed.`,

        diagnoses: [
            {
                name: 'Lumbar Spinal Stenosis',
                icdCode: 'M48.06',
                likelihood: 78,
                explanation: 'The combination of your walking-related leg symptoms that improve with sitting (neurogenic claudication), along with MRI findings showing narrowing of the spinal canal at L4-5, strongly suggests lumbar spinal stenosis as your primary condition.',
                learnMore: `Lumbar spinal stenosis is a narrowing of the spinal canal in your lower back. This narrowing puts pressure on the nerves that travel through the canal to your legs. The most common symptom is leg pain or heaviness when walking or standing that gets better when you sit down or lean forward (like on a shopping cart). This happens because bending forward opens up the spinal canal slightly and takes pressure off the nerves.\n\nStenosis is usually caused by age-related changes including thickening of ligaments, bone spurs, and bulging discs. While it cannot be reversed, symptoms can often be managed with physical therapy, injections, or in some cases, surgery to create more space for the nerves.`,
                provenanceTags: ['patient_reported', 'imaging_showed', 'exam_finding'],
            },
            {
                name: 'Degenerative Disc Disease (L4-5)',
                icdCode: 'M51.36',
                likelihood: 65,
                explanation: 'Your MRI shows disc degeneration at multiple levels, most significantly at L4-5. This contributes to your stenosis and back pain, though the leg symptoms are more related to the nerve compression.',
                learnMore: `Degenerative disc disease refers to changes in your spinal discs over time. The discs are cushions between your vertebrae that act as shock absorbers. With age and use, these discs can lose water content, become thinner, and develop small tears. This is a normal part of aging—most people over 60 have some degree of disc degeneration.\n\nBy itself, degenerative disc disease may not cause symptoms. However, as the disc loses height, it can contribute to narrowing of the spinal canal (stenosis) and put more stress on the facet joints in the back of the spine.`,
                provenanceTags: ['imaging_showed'],
            },
            {
                name: 'L5 Radiculopathy, Left',
                icdCode: 'M54.16',
                likelihood: 58,
                explanation: 'Your left foot numbness, calf tingling, and mild weakness in lifting your big toe suggest irritation of the L5 nerve root on the left side, which exits at approximately the L4-5 level where your stenosis is located.',
                learnMore: `Radiculopathy (often called a "pinched nerve") occurs when a nerve root in your spine is compressed or irritated. The L5 nerve root controls some muscles in your leg and provides sensation to the outer part of your lower leg and top of your foot.\n\nWhen this nerve is compressed, you may experience numbness, tingling, or weakness in these areas. In your case, the L5 nerve is being compressed by the stenosis at L4-5. Treatment of the underlying stenosis often improves radiculopathy symptoms.`,
                provenanceTags: ['patient_reported', 'exam_finding', 'inferred'],
            },
        ],

        surgicalLikelihood: {
            score: 72,
            explanation: `Based on your symptom severity, duration (8 months), failed conservative treatment (physical therapy and injections), imaging findings showing significant stenosis, and impact on your quality of life, surgery may be a reasonable option to consider. Many patients with your presentation see significant improvement in leg symptoms with decompressive surgery. However, the final decision should be made in consultation with a spine surgeon who can evaluate your overall health and discuss the specific risks and benefits for your situation.`,
            confidence: 'moderate',
            disclaimer: 'This is an educational estimate only and does not replace professional medical advice. Many factors beyond what is captured here influence surgical decision-making.',
        },

        recommendedNextSteps: [
            {
                type: 'consultation',
                recommendation: 'Schedule consultation with a spine surgeon',
                urgency: 'soon',
                rationale: 'Given failed conservative care and moderate-to-severe stenosis with neurological findings, surgical evaluation is appropriate.',
            },
            {
                type: 'watchful_waiting',
                recommendation: 'Continue current medications for symptom management',
                urgency: 'routine',
                rationale: 'Gabapentin and naproxen can continue to provide some relief while awaiting surgical consultation.',
            },
            {
                type: 'therapy',
                recommendation: 'Consider aquatic therapy',
                urgency: 'routine',
                rationale: 'Water-based exercise may allow more activity with less pain while awaiting definitive treatment.',
            },
        ],

        whatWouldChangeThePlan: [
            {
                condition: 'Sudden onset of bowel or bladder dysfunction',
                impact: 'Would require EMERGENCY evaluation as this could indicate cauda equina syndrome.',
                checked: false,
            },
            {
                condition: 'Rapid worsening of leg weakness',
                impact: 'Would increase surgical urgency from elective to more urgent.',
                checked: false,
            },
            {
                condition: 'Development of foot drop',
                impact: 'Would significantly increase surgical urgency.',
                checked: false,
            },
            {
                condition: 'Improvement with continued conservative care',
                impact: 'Could delay or avoid need for surgery.',
                checked: false,
            },
        ],

        educationalContent: [
            {
                title: 'Understanding Lumbar Spinal Stenosis',
                type: 'article',
                url: '/education/lumbar-stenosis',
            },
            {
                title: 'What to Expect: Lumbar Decompression Surgery',
                type: 'video',
                url: '/education/lumbar-decompression-video',
                duration: '8 min',
            },
            {
                title: 'Conservative vs. Surgical Treatment for Stenosis',
                type: 'infographic',
                url: '/education/stenosis-treatment-options',
            },
        ],

        aiModelVersion: 'SpineSense-v2.1.0',
        processingTimeMs: 2150,
    },

    // ---------------------------------------------------------------------------
    // James Chen Assessment
    // ---------------------------------------------------------------------------
    {
        id: 'assess-002',
        patientId: 'pt-002',
        createdAt: '2026-01-15T10:15:00Z',
        updatedAt: '2026-01-15T10:17:30Z',
        status: 'completed',

        clinicalSummary: `James is a 45-year-old man with a 3-month history of left arm pain radiating from his neck to his thumb, consistent with C6 radiculopathy. His symptoms began insidiously without trauma. He has numbness in the C6 distribution (thumb and index finger) and mild weakness of wrist extension. MRI confirms a left paracentral disc herniation at C5-6 compressing the left C6 nerve root. He has been undergoing physical therapy with moderate improvement but persistent symptoms. No myelopathic signs are present, which is reassuring.`,

        diagnoses: [
            {
                name: 'Cervical Disc Herniation C5-6',
                icdCode: 'M50.22',
                likelihood: 85,
                explanation: 'Your MRI clearly shows a disc herniation at C5-6 on the left side, which explains your arm pain, numbness, and slight weakness. The herniated disc is pressing on the C6 nerve root.',
                learnMore: `A cervical disc herniation occurs when the soft inner core of a disc in your neck pushes through the outer layer and presses on a nearby nerve root. This can cause pain, numbness, and weakness that radiates from your neck down your arm in a specific pattern depending on which nerve is affected.\n\nThe C6 nerve root typically causes symptoms in the thumb side of your arm and hand. Many cervical disc herniations improve on their own over 6-12 weeks as the body absorbs some of the herniated material and inflammation decreases.`,
                provenanceTags: ['imaging_showed', 'exam_finding'],
            },
            {
                name: 'C6 Radiculopathy, Left',
                icdCode: 'M54.12',
                likelihood: 82,
                explanation: 'Your symptoms of left arm pain radiating to your thumb, numbness in your thumb and index finger, and diminished biceps reflex all point to irritation of your left C6 nerve root.',
                learnMore: `Radiculopathy means a nerve root is being compressed or irritated. The C6 nerve root exits between the C5 and C6 vertebrae and provides sensation to your thumb and index finger while also helping control your biceps muscle and wrist extension.\n\nSymptoms typically include pain radiating from the neck to the thumb side of the arm, numbness in the thumb and index finger, and sometimes weakness with wrist extension or biceps.`,
                provenanceTags: ['patient_reported', 'exam_finding', 'inferred'],
            },
        ],

        surgicalLikelihood: {
            score: 45,
            explanation: `At 3 months, many cervical disc herniations are still improving with conservative care. While you have a confirmed disc herniation with radiculopathy, your symptoms are moderate and you are seeing some improvement with physical therapy. Surgery (ACDF) is typically reserved for patients who fail 6-12 weeks of conservative care, have progressive weakness, or have intolerable pain. Continued conservative management is reasonable at this time.`,
            confidence: 'moderate',
            disclaimer: 'This is an educational estimate only and does not replace professional medical advice. Many factors beyond what is captured here influence surgical decision-making.',
        },

        recommendedNextSteps: [
            {
                type: 'therapy',
                recommendation: 'Continue cervical physical therapy for 4-6 more weeks',
                urgency: 'routine',
                rationale: 'Many disc herniations improve with time. Continued therapy may provide further relief.',
            },
            {
                type: 'injection',
                recommendation: 'Consider cervical epidural steroid injection if no improvement in 4 weeks',
                urgency: 'routine',
                rationale: 'A targeted injection may help reduce inflammation around the nerve root and provide pain relief.',
            },
            {
                type: 'consultation',
                recommendation: 'If symptoms persist beyond 3 more months or worsen, consider surgical consultation',
                urgency: 'routine',
                rationale: 'ACDF surgery has good outcomes for patients who fail conservative care.',
            },
        ],

        whatWouldChangeThePlan: [
            {
                condition: 'Development of gait instability or hand clumsiness',
                impact: 'Could indicate myelopathy - would require urgent surgical evaluation.',
                checked: false,
            },
            {
                condition: 'Progressive arm weakness',
                impact: 'Would increase recommendation for surgical consultation.',
                checked: false,
            },
            {
                condition: 'Complete resolution of symptoms',
                impact: 'Would support continued conservative management without surgery.',
                checked: true,
            },
        ],

        educationalContent: [
            {
                title: 'Cervical Disc Herniation: What You Need to Know',
                type: 'article',
                url: '/education/cervical-disc-herniation',
            },
            {
                title: 'ACDF Surgery Explained',
                type: 'video',
                url: '/education/acdf-explained',
                duration: '6 min',
            },
        ],

        aiModelVersion: 'SpineSense-v2.1.0',
        processingTimeMs: 1890,
    },

    // ---------------------------------------------------------------------------
    // Sarah Williams Assessment (Urgent)
    // ---------------------------------------------------------------------------
    {
        id: 'assess-003',
        patientId: 'pt-003',
        createdAt: '2026-02-05T16:45:00Z',
        updatedAt: '2026-02-05T16:47:20Z',
        status: 'reviewed_by_provider',

        clinicalSummary: `Sarah is a 34-year-old woman presenting with acute, severe right leg pain and PROGRESSIVE MOTOR WEAKNESS of 2 weeks duration. She has developed a partial foot drop with right ankle dorsiflexion weakness of 3/5 and EHL weakness of 2/5, which has worsened over the past 5 days. MRI shows a large right paracentral disc extrusion at L5-S1 with severe S1 nerve root compression. The combination of severe pain, progressive neurological deficit, and large disc extrusion makes this case URGENT. She requires expedited surgical evaluation.`,

        diagnoses: [
            {
                name: 'Lumbar Disc Extrusion L5-S1',
                icdCode: 'M51.16',
                likelihood: 95,
                explanation: 'Your MRI shows a large disc extrusion (a piece of disc that has pushed out significantly) at the L5-S1 level that is severely compressing the nerve to your right leg. This explains your severe leg pain and developing weakness.',
                learnMore: `A disc extrusion is a more severe form of disc herniation where a larger portion of the disc\'s inner material has pushed through the outer layer. In your case, this extruded material is putting significant pressure on the S1 nerve root, which controls some muscles in your leg and foot.\n\nUnlike smaller herniations that often improve on their own, large extrusions with progressive neurological symptoms often require surgical intervention to prevent permanent nerve damage.`,
                provenanceTags: ['imaging_showed'],
            },
            {
                name: 'L5 Radiculopathy with Motor Deficit',
                icdCode: 'M54.17',
                likelihood: 92,
                explanation: 'The weakness in your ability to lift your foot and toes indicates that the L5 nerve is being significantly compressed. This is causing a motor deficit that needs urgent attention.',
                learnMore: `Motor deficit means that nerve compression has progressed beyond just causing pain and numbness—it is now affecting your muscle function. The L5 nerve controls your ability to dorsiflex your ankle (lift your foot toward your shin) and extend your toes.\n\nProgressive motor weakness over days is a concerning sign that suggests the nerve is under significant ongoing pressure. Early surgical decompression may help prevent permanent weakness.`,
                provenanceTags: ['exam_finding', 'patient_reported'],
            },
        ],

        surgicalLikelihood: {
            score: 92,
            explanation: `Your case has several features that typically lead to surgical intervention: a large disc extrusion, severe nerve compression on MRI, and most importantly, PROGRESSIVE motor weakness. When weakness is worsening over days rather than stable, it suggests ongoing nerve damage that may become permanent if not addressed. While the final decision rests with a surgeon after full evaluation, cases like yours often proceed to surgery relatively quickly to preserve nerve function.`,
            confidence: 'high',
            disclaimer: 'This is an educational estimate only and does not replace professional medical advice. Many factors beyond what is captured here influence surgical decision-making.',
        },

        recommendedNextSteps: [
            {
                type: 'consultation',
                recommendation: 'URGENT spine surgery consultation within 24-48 hours',
                urgency: 'urgent',
                rationale: 'Progressive motor weakness requires urgent evaluation to prevent permanent nerve damage.',
            },
            {
                type: 'surgery',
                recommendation: 'Likely candidate for microdiscectomy',
                urgency: 'urgent',
                rationale: 'Large disc extrusion with progressive weakness often requires surgical decompression.',
            },
        ],

        whatWouldChangeThePlan: [
            {
                condition: 'Bowel or bladder dysfunction (difficulty urinating, incontinence)',
                impact: 'Would indicate cauda equina syndrome - EMERGENCY surgery required.',
                checked: false,
            },
            {
                condition: 'Saddle area numbness',
                impact: 'Would indicate cauda equina syndrome - EMERGENCY surgery required.',
                checked: false,
            },
            {
                condition: 'Stabilization or improvement of weakness',
                impact: 'May allow for less urgent timeline, though surgery still likely recommended.',
                checked: false,
            },
        ],

        educationalContent: [
            {
                title: 'Emergency Signs: When to Go to the ER',
                type: 'article',
                url: '/education/spine-emergencies',
            },
            {
                title: 'Microdiscectomy Surgery: What to Expect',
                type: 'video',
                url: '/education/microdiscectomy',
                duration: '5 min',
            },
        ],

        aiModelVersion: 'SpineSense-v2.1.0',
        processingTimeMs: 1650,
    },

    // ---------------------------------------------------------------------------
    // Robert Johnson Assessment
    // ---------------------------------------------------------------------------
    {
        id: 'assess-004',
        patientId: 'pt-004',
        createdAt: '2026-01-20T11:00:00Z',
        updatedAt: '2026-01-20T11:03:45Z',
        status: 'completed',

        clinicalSummary: `Robert is a 72-year-old man with progressive adult degenerative scoliosis causing chronic back pain and difficulty maintaining upright posture. His curve measures 35° (Cobb angle) with significant sagittal imbalance (SVA +8cm), meaning he leans forward and has difficulty standing upright. He has tried bracing and physical therapy with limited success. His medical history includes CABG and total knee replacement, which adds complexity to any surgical consideration. This is a complex deformity case that would require extensive surgery if operative management is pursued.`,

        diagnoses: [
            {
                name: 'Adult Degenerative Scoliosis',
                icdCode: 'M41.25',
                likelihood: 90,
                explanation: 'Your spine has developed an abnormal curvature over time due to degenerative changes. This is different from adolescent scoliosis—it develops in adulthood as discs and joints wear unevenly.',
                learnMore: `Adult degenerative scoliosis is a curvature of the spine that develops later in life, usually due to asymmetric disc degeneration, arthritis, and ligament laxity. Unlike adolescent scoliosis, it often causes more pain and functional limitation.\n\nThe curvature can progress over time, and many patients notice increasing difficulty standing upright, leaning forward, or walking long distances. Treatment ranges from physical therapy and bracing to complex surgical reconstruction in selected cases.`,
                provenanceTags: ['imaging_showed', 'exam_finding'],
            },
            {
                name: 'Sagittal Imbalance',
                icdCode: 'M43.19',
                likelihood: 88,
                explanation: 'Your spine has lost its normal front-to-back curvature, causing you to lean forward. Your body compensates by flexing at the hips and knees, which leads to fatigue and difficulty standing upright.',
                learnMore: `Sagittal imbalance occurs when the normal curves of your spine are disrupted, causing your head and trunk to fall forward of your pelvis. Your body tries to compensate by bending your hips and knees, but this requires constant muscular effort and leads to fatigue.\n\nThe degree of imbalance is measured as the Sagittal Vertical Axis (SVA)—the distance your head falls in front of your pelvis. Your SVA of +8cm indicates moderate-to-severe imbalance.`,
                provenanceTags: ['imaging_showed'],
            },
        ],

        surgicalLikelihood: {
            score: 55,
            explanation: `While your deformity is significant and affecting your quality of life, the decision for surgery is complex. Adult deformity surgery is extensive, involving fusion across many levels with potential for significant complications, especially in patients with your cardiac history. Non-operative management can provide reasonable quality of life for many patients. Surgery is generally reserved for patients with severe, progressive symptoms who are willing to accept the risks of a major procedure. A thorough discussion with a deformity spine surgeon is recommended.`,
            confidence: 'moderate',
            disclaimer: 'This is an educational estimate only and does not replace professional medical advice. Many factors beyond what is captured here influence surgical decision-making.',
        },

        recommendedNextSteps: [
            {
                type: 'consultation',
                recommendation: 'Consultation with adult deformity spine surgeon',
                urgency: 'routine',
                rationale: 'Complex case requiring specialized evaluation to discuss all options.',
            },
            {
                type: 'consultation',
                recommendation: 'Cardiology clearance if surgery considered',
                urgency: 'routine',
                rationale: 'History of CABG requires cardiac evaluation before any major surgery.',
            },
            {
                type: 'therapy',
                recommendation: 'Continue core strengthening and postural exercises',
                urgency: 'routine',
                rationale: 'May help maintain function regardless of surgical decision.',
            },
        ],

        whatWouldChangeThePlan: [
            {
                condition: 'Development of neurological symptoms (leg weakness, numbness)',
                impact: 'Would increase consideration for surgical intervention.',
                checked: false,
            },
            {
                condition: 'Progressive curve or imbalance on follow-up imaging',
                impact: 'May shift balance toward surgical consideration.',
                checked: false,
            },
            {
                condition: 'New cardiac issues',
                impact: 'May preclude surgical option.',
                checked: false,
            },
        ],

        educationalContent: [
            {
                title: 'Understanding Adult Scoliosis',
                type: 'article',
                url: '/education/adult-scoliosis',
            },
            {
                title: 'Living with Spinal Deformity',
                type: 'video',
                url: '/education/living-with-scoliosis',
                duration: '10 min',
            },
        ],

        aiModelVersion: 'SpineSense-v2.1.0',
        processingTimeMs: 2340,
    },

    // ---------------------------------------------------------------------------
    // Emily Davis Assessment (Cervical Myelopathy - RED FLAG)
    // ---------------------------------------------------------------------------
    {
        id: 'assess-005',
        patientId: 'pt-005',
        createdAt: '2026-02-01T09:30:00Z',
        updatedAt: '2026-02-01T09:33:00Z',
        status: 'reviewed_by_provider',

        clinicalSummary: `Emily is a 52-year-old woman presenting with a 4-month history of PROGRESSIVE GAIT INSTABILITY and hand clumsiness, which are hallmark symptoms of cervical myelopathy. Her examination reveals multiple upper motor neuron signs including hyperreflexia in all four extremities and positive Hoffmann signs bilaterally. MRI confirms severe cord compression at C4-5 with T2 signal change in the spinal cord (myelomalacia), indicating actual cord injury. THIS IS A RED FLAG CASE. Cervical myelopathy with cord changes is a surgical condition, as it typically does not improve without decompression and may progress to permanent disability.`,

        diagnoses: [
            {
                name: 'Cervical Spondylotic Myelopathy',
                icdCode: 'M47.12',
                likelihood: 94,
                explanation: 'Your gait instability, hand clumsiness, hyperreflexia, and MRI showing cord compression with signal changes all confirm cervical myelopathy—compression of your spinal cord in your neck.',
                learnMore: `Cervical myelopathy occurs when the spinal cord in your neck becomes compressed. Unlike radiculopathy (pinched nerve), myelopathy affects the spinal cord itself, which carries signals to your entire body below that level.\n\nSymptoms often include difficulty walking (feeling unsteady, "walking on cotton"), hand clumsiness (difficulty with buttons, dropping things), and stiffness in the legs. These symptoms typically progress over time without treatment. Because the spinal cord cannot regenerate like peripheral nerves, early intervention is important to prevent permanent damage.\n\n**This is considered a surgical condition.** While mild cases may be monitored closely, progressive symptoms like yours typically require surgical decompression.`,
                provenanceTags: ['imaging_showed', 'exam_finding', 'patient_reported'],
            },
            {
                name: 'Myelomalacia (Cord Signal Change)',
                icdCode: 'G95.89',
                likelihood: 88,
                explanation: 'Your MRI shows abnormal signal within the spinal cord itself at C4-5, indicating that the cord is not just compressed but actually showing signs of injury.',
                learnMore: `Myelomalacia refers to softening or damage to the spinal cord tissue, visible on MRI as a bright signal on T2 images within the cord. This indicates that the compression has progressed beyond simple pressure to actual cord injury.\n\nWhile myelomalacia can be reversible in some cases if addressed promptly, it is a concerning finding that increases the urgency for surgical decompression. Delayed treatment increases the risk of permanent neurological impairment.`,
                provenanceTags: ['imaging_showed'],
            },
        ],

        surgicalLikelihood: {
            score: 88,
            explanation: `Cervical myelopathy with cord compression and myelomalacia is generally considered a surgical condition. Your symptoms are progressive, you have objective neurological findings, and your MRI shows not just compression but actual cord signal change. Without surgical decompression, myelopathy typically progresses to further disability. While every case is individual, the medical literature strongly supports intervention for progressive myelopathy with cord changes. You should be evaluated by a spine surgeon as soon as possible.`,
            confidence: 'high',
            disclaimer: 'This is an educational estimate only and does not replace professional medical advice. Many factors beyond what is captured here influence surgical decision-making.',
        },

        recommendedNextSteps: [
            {
                type: 'consultation',
                recommendation: 'URGENT spine surgery consultation within 1-2 weeks',
                urgency: 'urgent',
                rationale: 'Progressive myelopathy with cord changes requires urgent surgical evaluation.',
            },
            {
                type: 'watchful_waiting',
                recommendation: 'Avoid activities that could cause neck injury',
                urgency: 'urgent',
                rationale: 'With severe stenosis, even minor trauma could cause significant cord injury.',
            },
        ],

        whatWouldChangeThePlan: [
            {
                condition: 'Rapid worsening of gait or complete inability to walk',
                impact: 'Would require EMERGENT surgical intervention.',
                checked: false,
            },
            {
                condition: 'Development of bowel or bladder dysfunction',
                impact: 'Would indicate severe cord compression - EMERGENT surgery needed.',
                checked: false,
            },
            {
                condition: 'Any fall or neck injury',
                impact: 'High risk of cord injury - go to ER immediately.',
                checked: false,
            },
        ],

        educationalContent: [
            {
                title: 'Understanding Cervical Myelopathy',
                type: 'article',
                url: '/education/cervical-myelopathy',
            },
            {
                title: 'Cervical Spine Surgery Options',
                type: 'video',
                url: '/education/cervical-surgery-options',
                duration: '7 min',
            },
            {
                title: 'Why Myelopathy Requires Prompt Treatment',
                type: 'article',
                url: '/education/myelopathy-urgency',
            },
        ],

        aiModelVersion: 'SpineSense-v2.1.0',
        processingTimeMs: 2050,
    },
];

// Utility functions
export const getAssessmentById = (id: string): Assessment | undefined => {
    return assessments.find(a => a.id === id);
};

export const getAssessmentByPatientId = (patientId: string): Assessment | undefined => {
    return assessments.find(a => a.patientId === patientId);
};

export const getUrgentAssessments = (): Assessment[] => {
    return assessments.filter(a => a.surgicalLikelihood.score >= 80);
};
