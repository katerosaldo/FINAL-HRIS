// Mock data for the HRIS application

export const mockJobRequests = [
  {
    id: 'JR-001',
    department: 'Engineering',
    position: 'Senior Software Engineer',
    jobLevel: 'Senior',
    description: 'We are looking for an experienced software engineer...',
    location: 'Hybrid',
    targetHireDate: '2024-06-01',
    status: 'Pending',
    createdAt: '2024-01-15',
  },
  {
    id: 'JR-002',
    department: 'Marketing',
    position: 'Marketing Manager',
    jobLevel: 'Manager',
    description: 'Lead our marketing initiatives...',
    location: 'Onsite',
    targetHireDate: '2024-05-15',
    status: 'Approved',
    createdAt: '2024-01-10',
  },
]

export const mockApplicants = [
  {
    id: 'APP-001',
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    position: 'Senior Software Engineer',
    department: 'Engineering',
    employmentType: 'Full-time',
    startDate: '2024-06-01',
    status: 'Screening',
    resume: 'resume_john_doe.pdf',
    validId: 'id_john_doe.pdf',
    yearsOfExperience: 5,
    location: 'Metro Manila',
    age: 28,
    boardPasser: true,
    mastersDegree: false,
    interviewStage: null,
    interviewer: null,
  },
  {
    id: 'APP-002',
    fullName: 'Jane Smith',
    email: 'jane.smith@email.com',
    position: 'Marketing Manager',
    department: 'Marketing',
    employmentType: 'Full-time',
    startDate: '2024-05-15',
    status: 'Interview',
    resume: 'resume_jane_smith.pdf',
    validId: 'id_jane_smith.pdf',
    yearsOfExperience: 8,
    location: 'Metro Manila',
    age: 32,
    boardPasser: false,
    mastersDegree: true,
    interviewStage: 'Initial Interview',
    interviewer: 'HR Manager',
  },
]

export const mockEmployees = [
  {
    id: 'EMP-001',
    employeeId: 'E001',
    fullName: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    position: 'Software Engineer',
    department: 'Engineering',
    employmentType: 'Full-time',
    startDate: '2023-01-15',
    status: 'Active',
    attendance: {
      present: 20,
      absent: 1,
      late: 2,
    },
    performance: {
      rating: 4.5,
      lastReview: '2024-01-01',
    },
  },
]

export const mockJobListings = [
  {
    id: 'JOB-001',
    title: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'Hybrid',
    employmentType: 'Full-time',
    description: 'We are looking for an experienced software engineer...',
    requirements: ['5+ years experience', 'Bachelor\'s degree', 'Strong problem-solving skills'],
    postedDate: '2024-01-15',
    status: 'Open',
  },
  {
    id: 'JOB-002',
    title: 'Marketing Manager',
    department: 'Marketing',
    location: 'Onsite',
    employmentType: 'Full-time',
    description: 'Lead our marketing initiatives...',
    requirements: ['8+ years experience', 'Master\'s degree preferred', 'Leadership experience'],
    postedDate: '2024-01-10',
    status: 'Open',
  },
]

export const mockDepartments = [
  'Engineering',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
]

export const mockPositions = {
  Engineering: ['Junior Software Engineer', 'Software Engineer', 'Senior Software Engineer', 'Tech Lead'],
  Marketing: ['Marketing Assistant', 'Marketing Specialist', 'Marketing Manager', 'Marketing Director'],
  Sales: ['Sales Representative', 'Sales Manager', 'Sales Director'],
  HR: ['HR Assistant', 'HR Officer', 'HR Manager', 'HR Director'],
  Finance: ['Accountant', 'Senior Accountant', 'Finance Manager'],
  Operations: ['Operations Assistant', 'Operations Manager'],
}

export const mockJobLevels = ['Junior', 'Senior', 'Supervisor', 'Manager']

export const mockEmploymentTypes = ['Full-time', 'Part-time', 'Contract', 'Internship']

export const mockLocations = ['Onsite', 'WFH', 'Hybrid']

export const mockInterviewStages = ['Initial Interview', 'Final Interview (1v1)', 'Final Interview (Panel)']

