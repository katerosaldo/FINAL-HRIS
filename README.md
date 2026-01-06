# HRIS - Human Resource Information System

A modern, enterprise-grade HRIS frontend application built with React, Vite, and Tailwind CSS. This application covers the complete HR lifecycle from recruitment to offboarding.

## 🚀 Features

### Recruitment & Onboarding (High Priority)
- **Job Request Management**: Create and track job requests with auto-generated IDs and onboarding date calculation
- **Applicant Screening**: Review applicants with qualification checklist (experience, location, age, board passer, master's degree)
- **Interview Management**: Assign interviewers, schedule interviews, and track interview stages
- **Onboarding Approval**: Approve applicants and convert them to employees

### Applicant Portal
- **Job Listings**: Browse available positions
- **Wizard-Type Application Form**: Step-by-step application process with progress tracking
- **Application Status**: Track application status and receive email verification

### Operational Process
- **Employee Dashboard**: Overview of profile, attendance, payroll, training, and performance
- **Admin Views**: Employee list, attendance overview, performance indicators, training tracking

### Offboarding Module
- **Admin**: Exit checklist management (clearance, equipment return, final pay, exit interview)
- **Employee**: Resignation form and exit process tracker

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Context API** - State management
- **Lucide React** - Icon library

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 🎯 User Roles

### External Users
- **Applicant**: Can browse jobs, apply, and track application status

### Internal Users
- **CEO/COO**: Full admin access
- **HR Director/HR Head**: Full admin access
- **HR Manager/Officer/Analyst**: Full admin access
- **Department Manager/Supervisor**: Admin access
- **Employee**: Employee dashboard access

## 📁 Project Structure

```
src/
├── components/
│   └── shared/
│       ├── Layout.jsx          # Main layout with sidebar navigation
│       └── ProgressBar.jsx     # Progress indicator component
├── context/
│   └── AuthContext.jsx         # Authentication context
├── data/
│   └── mockData.js              # Mock data for all modules
├── pages/
│   ├── Login.jsx                # Login page
│   ├── admin/                   # Admin dashboard pages
│   │   ├── AdminDashboard.jsx
│   │   ├── DashboardHome.jsx
│   │   ├── JobRequestPage.jsx
│   │   ├── ScreeningPage.jsx
│   │   ├── InterviewManagementPage.jsx
│   │   ├── OnboardingApprovalPage.jsx
│   │   ├── EmployeeListPage.jsx
│   │   ├── AttendanceOverviewPage.jsx
│   │   └── OffboardingPage.jsx
│   ├── applicant/               # Applicant portal pages
│   │   ├── ApplicantPortal.jsx
│   │   ├── JobListingsPage.jsx
│   │   ├── ApplicationFormPage.jsx
│   │   └── ApplicationStatusPage.jsx
│   └── employee/                # Employee dashboard pages
│       ├── EmployeeDashboard.jsx
│       ├── DashboardHome.jsx
│       ├── ProfilePage.jsx
│       ├── AttendancePage.jsx
│       ├── PayrollPage.jsx
│       ├── TrainingPage.jsx
│       ├── PerformancePage.jsx
│       └── OffboardingPage.jsx
├── App.jsx                       # Main app component with routing
├── main.jsx                       # Entry point
└── index.css                     # Global styles
```

## 🎨 Design Features

- **Modern UI**: Clean, enterprise-grade design with Tailwind CSS
- **Responsive**: Mobile-friendly layout with responsive grid system
- **Wizard Forms**: Step-by-step guided forms with progress indicators
- **Real-time Validation**: UI-level form validation
- **Role-based Views**: Different dashboards based on user role
- **Progress Tracking**: Visual progress indicators throughout the application

## 🔐 Authentication

The application uses a mock authentication system. To login:
1. Select a role from the dropdown
2. Enter any email and password
3. You'll be redirected to the appropriate dashboard based on your role

## 📝 Notes

- This is a **frontend-only** application with mock data
- No backend APIs are implemented
- Data is stored in memory and localStorage for demo purposes
- All file uploads are simulated (file names only)

## 🚧 Future Enhancements

- Backend API integration
- Real file upload functionality
- Email notifications
- Advanced search and filtering
- Export functionality (PDF, Excel)
- Real-time notifications
- Calendar integration
- Document management system

## 📄 License

This project is for demonstration purposes.

