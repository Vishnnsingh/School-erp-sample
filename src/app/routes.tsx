import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Admission from "./pages/Admission";
import AdmissionForm from "./pages/AdmissionForm";
import Academics from "./pages/Academics";
import StudentLife from "./pages/StudentLife";
import Campus from "./pages/Campus";
import Affiliation from "./pages/Affiliation";
import FAQ from "./pages/FAQ";
import Gallery from "./pages/Gallery";
import VideoGallery from "./pages/VideoGallery";
import TeachersPage from "./pages/TeachersPage";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Success from "./pages/Success";
import Error500 from "./pages/Error500";
import AdminDashboard from "./pages/admin/Dashboard";
import Students from "./pages/admin/Students";
import Teachers from "./pages/admin/Teachers";
import Fees from "./pages/admin/Fees";
import Transport from "./pages/admin/Transport";
import TransportComplete from "./pages/admin/TransportComplete";
import AIInsights from "./pages/admin/AIInsights";
import Settings from "./pages/admin/Settings";
import AdminResults from "./pages/admin/Results";
import AdminChildTrack from "./pages/admin/ChildTrack";
import Attendance from "./pages/admin/Attendance";
import AttendanceComplete from "./pages/admin/AttendanceComplete";
import Exams from "./pages/admin/Exams";
import ExamsComplete from "./pages/admin/ExamsComplete";
import Communication from "./pages/admin/Communication";
import CommunicationComplete from "./pages/admin/CommunicationComplete";
import Notifications from "./pages/admin/Notifications";
import ActivityLog from "./pages/admin/ActivityLog";
import PermissionManager from "./pages/admin/PermissionManager";
import Library from "./pages/admin/Library";
import Inventory from "./pages/admin/Inventory";
import HRPayroll from "./pages/admin/HRPayroll";
import Timetable from "./pages/admin/Timetable";
import Assignments from "./pages/admin/Assignments";
import Feedback from "./pages/admin/Feedback";
import ContentManager from "./pages/admin/ContentManager";
import ModulesDirectory from "./pages/admin/ModulesDirectory";
import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherResults from "./pages/teacher/Results";
import TeacherChildTrack from "./pages/teacher/ChildTrack";
import StudentDashboard from "./pages/student/Dashboard";
import ReportCard from "./pages/student/ReportCard";
import StudentChildTrack from "./pages/student/ChildTrack";
import ParentLogin from "./pages/parent/Login";
import ParentRegister from "./pages/parent/Register";
import ParentDashboard from "./pages/parent/Dashboard";
import StudentApp from "./pages/mobile/StudentApp";
import ParentApp from "./pages/mobile/ParentApp";
import ResultManagement from "./pages/ResultManagement";
import ChildTrack from "./pages/ChildTrack";
import Pricing from "./pages/Pricing";
import Layout from "./components/Layout";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "admission", Component: Admission },
      { path: "admission/apply", Component: AdmissionForm },
      { path: "academics", Component: Academics },
      { path: "student-life", Component: StudentLife },
      { path: "campus", Component: Campus },
      { path: "affiliation", Component: Affiliation },
      { path: "pricing", Component: Pricing },
      { path: "faq", Component: FAQ },
      { path: "gallery", Component: Gallery },
      { path: "video-gallery", Component: VideoGallery },
      { path: "teachers", Component: TeachersPage },
      { path: "careers", Component: Careers },
      { path: "contact", Component: Contact },
      { path: "success", Component: Success },
    ],
  },
  {
    path: "/admin",
    Component: AdminDashboard,
  },
  {
    path: "/admin/students",
    Component: Students,
  },
  {
    path: "/admin/teachers",
    Component: Teachers,
  },
  {
    path: "/admin/fees",
    Component: Fees,
  },
  {
    path: "/admin/transport",
    Component: TransportComplete,
  },
  {
    path: "/admin/ai-insights",
    Component: AIInsights,
  },
  {
    path: "/admin/settings",
    Component: Settings,
  },
  {
    path: "/admin/results",
    Component: AdminResults,
  },
  {
    path: "/admin/child-track",
    Component: AdminChildTrack,
  },
  {
    path: "/admin/attendance",
    Component: AttendanceComplete,
  },
  {
    path: "/admin/exams",
    Component: ExamsComplete,
  },
  {
    path: "/admin/communication",
    Component: CommunicationComplete,
  },
  {
    path: "/admin/notifications",
    Component: Notifications,
  },
  {
    path: "/admin/activity-log",
    Component: ActivityLog,
  },
  {
    path: "/admin/permissions",
    Component: PermissionManager,
  },
  {
    path: "/admin/library",
    Component: Library,
  },
  {
    path: "/admin/inventory",
    Component: Inventory,
  },
  {
    path: "/admin/hr-payroll",
    Component: HRPayroll,
  },
  {
    path: "/admin/timetable",
    Component: Timetable,
  },
  {
    path: "/admin/assignments",
    Component: Assignments,
  },
  {
    path: "/admin/feedback",
    Component: Feedback,
  },
  {
    path: "/admin/content-manager",
    Component: ContentManager,
  },
  {
    path: "/admin/modules",
    Component: ModulesDirectory,
  },
  {
    path: "/teacher",
    Component: TeacherDashboard,
  },
  {
    path: "/teacher/results",
    Component: TeacherResults,
  },
  {
    path: "/teacher/child-track",
    Component: TeacherChildTrack,
  },
  {
    path: "/student",
    Component: StudentDashboard,
  },
  {
    path: "/student/report-card",
    Component: ReportCard,
  },
  {
    path: "/student/child-track",
    Component: StudentChildTrack,
  },
  {
    path: "/parent/login",
    Component: ParentLogin,
  },
  {
    path: "/parent/register",
    Component: ParentRegister,
  },
  {
    path: "/parent/dashboard",
    Component: ParentDashboard,
  },
  {
    path: "/student-app",
    Component: StudentApp,
  },
  {
    path: "/parent-app",
    Component: ParentApp,
  },
  {
    path: "/results",
    Component: ResultManagement,
  },
  {
    path: "/child-track",
    Component: ChildTrack,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);