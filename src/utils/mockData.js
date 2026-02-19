// This file contains all mock data that will be imported by other screens

export const mockAssignments = [
  {
    id: '1',
    title: 'Math Homework - Algebra',
    subject: 'Mathematics',
    teacher: 'Mr. Johnson',
    dueDate: '2026-02-20',
    description: 'Complete exercises 5.1 to 5.5 from the textbook',
    attachments: ['worksheet.pdf'],
    status: 'pending',
  },
  {
    id: '2',
    title: 'Science Lab Report',
    subject: 'Science',
    teacher: 'Ms. Davis',
    dueDate: '2026-02-22',
    description: 'Write a lab report on the photosynthesis experiment',
    attachments: ['lab_template.docx'],
    status: 'in_progress',
  },
  {
    id: '3',
    title: 'History Essay',
    subject: 'History',
    teacher: 'Dr. Williams',
    dueDate: '2026-02-25',
    description: 'Write a 500-word essay on World War II',
    attachments: [],
    status: 'pending',
  },
  {
    id: '4',
    title: 'English Literature',
    subject: 'English',
    teacher: 'Mrs. Brown',
    dueDate: '2026-02-18',
    description: 'Read Chapter 5 and answer questions',
    attachments: ['questions.pdf'],
    status: 'overdue',
  },
];

export const mockReels = [
  {
    id: '1',
    title: 'Pythagoras Theorem Explained',
    subject: 'Mathematics',
    teacher: 'Mr. Johnson',
    duration: '45',
    thumbnail: 'https://via.placeholder.com/300x200',
    videoUrl: 'sample_video_1.mp4',
    views: 234,
  },
  {
    id: '2',
    title: 'Photosynthesis in 60 seconds',
    subject: 'Science',
    teacher: 'Ms. Davis',
    duration: '60',
    thumbnail: 'https://via.placeholder.com/300x200',
    videoUrl: 'sample_video_2.mp4',
    views: 156,
  },
  {
    id: '3',
    title: 'French Revolution Key Dates',
    subject: 'History',
    teacher: 'Dr. Williams',
    duration: '50',
    thumbnail: 'https://via.placeholder.com/300x200',
    videoUrl: 'sample_video_3.mp4',
    views: 89,
  },
];

export const mockComments = [
  {
    id: '1',
    assignmentId: '1',
    teacher: 'Mr. Johnson',
    comment: 'Good work on the algebra problems! Just check question 5 again.',
    timestamp: '2026-02-17T10:30:00',
    student: 'You',
  },
  {
    id: '2',
    assignmentId: '2',
    teacher: 'Ms. Davis',
    comment: 'Your hypothesis is well stated. Remember to include more details in the methodology section.',
    timestamp: '2026-02-16T14:20:00',
    student: 'You',
  },
  {
    id: '3',
    assignmentId: '3',
    teacher: 'Dr. Williams',
    comment: 'Great thesis statement! Looking forward to reading your essay.',
    timestamp: '2026-02-15T09:15:00',
    student: 'You',
  },
];