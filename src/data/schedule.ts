// ============================================================================
// SCHEDULE DATA - SpineSense Mock Data
// Today's clinic schedule for Dr. Torres (12 patient slots)
// ============================================================================

export interface ScheduleSlot {
    id: string;
    time: string; // HH:MM format
    endTime: string;
    patientName: string;
    patientId?: string;
    visitType: 'new_consult' | 'follow_up' | 'post_op' | 'urgent_add_on' | 'procedure' | 'telehealth';
    chiefComplaint: string;
    urgency: 'routine' | 'soon' | 'urgent';
    status: 'scheduled' | 'checked_in' | 'in_progress' | 'completed' | 'no_show' | 'cancelled';
    duration: number; // minutes
    notes?: string;
    room?: string;
    provider: string;
}

export interface DaySchedule {
    date: string;
    provider: string;
    location: string;
    slots: ScheduleSlot[];
}

// ============================================================================
// TODAY'S SCHEDULE - February 7, 2026
// ============================================================================

export const todaySchedule: DaySchedule = {
    date: '2026-02-07',
    provider: 'Dr. Michael Torres',
    location: 'Pacific Spine Institute - Main Campus',
    slots: [
        // MORNING BLOCK (8:00 AM - 12:00 PM)
        {
            id: 'slot-001',
            time: '08:00',
            endTime: '08:45',
            patientName: 'Maria Santos',
            patientId: 'pt-001',
            visitType: 'follow_up',
            chiefComplaint: 'Lumbar stenosis - surgical planning discussion',
            urgency: 'soon',
            status: 'scheduled',
            duration: 45,
            notes: 'Per previous visit, patient is considering L4-5 laminectomy. Bring surgical consent.',
            room: 'Exam 3',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-002',
            time: '08:45',
            endTime: '09:30',
            patientName: 'Catherine Park',
            patientId: undefined,
            visitType: 'new_consult',
            chiefComplaint: 'Cervical myelopathy - urgent referral from neurology',
            urgency: 'urgent',
            status: 'checked_in',
            duration: 45,
            notes: 'RED FLAG: Rapid progression, myelomalacia on MRI. Probable surgical candidate.',
            room: 'Exam 1',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-003',
            time: '09:30',
            endTime: '10:00',
            patientName: 'Karen Mitchell',
            patientId: undefined,
            visitType: 'post_op',
            chiefComplaint: '6-week post-op L4-5 laminectomy',
            urgency: 'routine',
            status: 'scheduled',
            duration: 30,
            notes: 'Routine post-op check. PT going well per notes.',
            room: 'Exam 2',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-004',
            time: '10:00',
            endTime: '10:30',
            patientName: 'George Wilson',
            patientId: undefined,
            visitType: 'post_op',
            chiefComplaint: '3-month post-op ACDF C5-6',
            urgency: 'routine',
            status: 'scheduled',
            duration: 30,
            notes: 'Check fusion progress. Flexion-extension X-rays ordered.',
            room: 'Exam 3',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-005',
            time: '10:30',
            endTime: '11:15',
            patientName: 'James Chen',
            patientId: 'pt-002',
            visitType: 'follow_up',
            chiefComplaint: 'C5-6 disc herniation - 4-week follow-up after cervical ESI',
            urgency: 'routine',
            status: 'scheduled',
            duration: 45,
            notes: 'Assess response to injection. Discuss surgery if persistent symptoms.',
            room: 'Exam 1',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-006',
            time: '11:15',
            endTime: '12:00',
            patientName: 'Sarah Williams',
            patientId: 'pt-003',
            visitType: 'urgent_add_on',
            chiefComplaint: 'L5-S1 disc extrusion with progressive foot drop - pre-op',
            urgency: 'urgent',
            status: 'scheduled',
            duration: 45,
            notes: 'URGENT: Progressive weakness. Pre-op evaluation. Surgery scheduled 02/08.',
            room: 'Exam 2',
            provider: 'Dr. Michael Torres',
        },

        // LUNCH (12:00 PM - 1:00 PM) - No slots

        // AFTERNOON BLOCK (1:00 PM - 5:00 PM)
        {
            id: 'slot-007',
            time: '13:00',
            endTime: '13:45',
            patientName: 'Robert Johnson',
            patientId: 'pt-004',
            visitType: 'follow_up',
            chiefComplaint: 'Adult degenerative scoliosis - imaging review and discussion',
            urgency: 'routine',
            status: 'scheduled',
            duration: 45,
            notes: 'Review scoliosis series. Discuss surgical vs non-surgical management.',
            room: 'Exam 1',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-008',
            time: '13:45',
            endTime: '14:30',
            patientName: 'Angela Rodriguez',
            patientId: undefined,
            visitType: 'new_consult',
            chiefComplaint: 'L5-S1 disc herniation - failed conservative care',
            urgency: 'soon',
            status: 'scheduled',
            duration: 45,
            notes: 'Young patient. 10 weeks conservative treatment. Wants to discuss microdiscectomy.',
            room: 'Exam 3',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-009',
            time: '14:30',
            endTime: '15:00',
            patientName: 'Linda Foster',
            patientId: undefined,
            visitType: 'post_op',
            chiefComplaint: '2-week post-op L5-S1 microdiscectomy',
            urgency: 'routine',
            status: 'scheduled',
            duration: 30,
            notes: 'Wound check. Early post-op assessment.',
            room: 'Exam 2',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-010',
            time: '15:00',
            endTime: '15:45',
            patientName: 'Emily Davis',
            patientId: 'pt-005',
            visitType: 'follow_up',
            chiefComplaint: 'Cervical myelopathy - surgical planning',
            urgency: 'urgent',
            status: 'scheduled',
            duration: 45,
            notes: 'RED FLAG patient. Cord compression with myelomalacia. Discuss surgical options (laminoplasty vs ACDF).',
            room: 'Exam 1',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-011',
            time: '15:45',
            endTime: '16:30',
            patientName: 'Thomas Wright',
            patientId: undefined,
            visitType: 'new_consult',
            chiefComplaint: 'Lumbar stenosis - failed conservative management, consider surgery',
            urgency: 'soon',
            status: 'scheduled',
            duration: 45,
            notes: 'Referral from Pain Management. 3 ESIs with diminishing returns. Multi-level stenosis.',
            room: 'Exam 3',
            provider: 'Dr. Michael Torres',
        },
        {
            id: 'slot-012',
            time: '16:30',
            endTime: '17:00',
            patientName: 'Michael Brown',
            patientId: undefined,
            visitType: 'follow_up',
            chiefComplaint: 'Chronic low back pain - long-term management check-in',
            urgency: 'routine',
            status: 'scheduled',
            duration: 30,
            notes: 'Stable patient. Annual check. No surgical indication.',
            room: 'Exam 2',
            provider: 'Dr. Michael Torres',
        },
    ],
};

// Utility functions
export const getSlotsByStatus = (status: ScheduleSlot['status']): ScheduleSlot[] => {
    return todaySchedule.slots.filter(s => s.status === status);
};

export const getUrgentSlots = (): ScheduleSlot[] => {
    return todaySchedule.slots.filter(s => s.urgency === 'urgent');
};

export const getNewConsults = (): ScheduleSlot[] => {
    return todaySchedule.slots.filter(s => s.visitType === 'new_consult');
};

export const getPostOps = (): ScheduleSlot[] => {
    return todaySchedule.slots.filter(s => s.visitType === 'post_op');
};

export const getMorningSlots = (): ScheduleSlot[] => {
    return todaySchedule.slots.filter(s => parseInt(s.time.split(':')[0]) < 12);
};

export const getAfternoonSlots = (): ScheduleSlot[] => {
    return todaySchedule.slots.filter(s => parseInt(s.time.split(':')[0]) >= 12);
};

export const getScheduleSummary = () => {
    const slots = todaySchedule.slots;
    return {
        total: slots.length,
        newConsults: slots.filter(s => s.visitType === 'new_consult').length,
        followUps: slots.filter(s => s.visitType === 'follow_up').length,
        postOps: slots.filter(s => s.visitType === 'post_op').length,
        urgentAddOns: slots.filter(s => s.visitType === 'urgent_add_on').length,
        urgent: slots.filter(s => s.urgency === 'urgent').length,
    };
};
