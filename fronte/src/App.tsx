import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { RoleBasedRoute } from './components/RoleBasedRoute';
import Layout from './components/Layout';
import Login from './pages/auth/Login';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import Students from './pages/admin/Students';
import AddStudent from './pages/admin/AddStudent';
import EditStudent from './pages/admin/EditStudent';
import Teachers from './pages/admin/Teachers';
import AddTeacher from './pages/admin/AddTeacher';
import EditTeacher from './pages/admin/EditTeacher';
import Classes from './pages/admin/Classes';
import AddClass from './pages/admin/AddClass';
import EditClass from './pages/admin/EditClass';
import AdminAttendance from './pages/admin/Attendance';
import AdminExams from './pages/admin/Exams';
import AddExam from './pages/admin/AddExam';
import EnterResults from './pages/admin/EnterResults';
import Fees from './pages/admin/Fees';
import AddFee from './pages/admin/AddFee';
import Reports from './pages/admin/Reports';

// Teacher pages
import TeacherDashboard from './pages/teacher/Dashboard';
import TeacherAttendance from './pages/teacher/Attendance';
import TeacherExams from './pages/teacher/Exams';

// Parent & Student
import ParentDashboard from './pages/parent/Dashboard';
import StudentDashboard from './pages/student/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['ADMIN']}><Layout /></RoleBasedRoute>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/students" element={<Students />} />
            <Route path="/admin/students/add" element={<AddStudent />} />
            <Route path="/admin/students/:id/edit" element={<EditStudent />} />
            <Route path="/admin/teachers" element={<Teachers />} />
            <Route path="/admin/teachers/add" element={<AddTeacher />} />
            <Route path="/admin/teachers/:id/edit" element={<EditTeacher />} />
            <Route path="/admin/classes" element={<Classes />} />
            <Route path="/admin/classes/add" element={<AddClass />} />
            <Route path="/admin/classes/:id/edit" element={<EditClass />} />
            <Route path="/admin/attendance" element={<AdminAttendance />} />
            <Route path="/admin/exams" element={<AdminExams />} />
            <Route path="/admin/exams/add" element={<AddExam />} />
            <Route path="/admin/exams/:id/enter-results" element={<EnterResults />} />
            <Route path="/admin/fees" element={<Fees />} />
            <Route path="/admin/fees/add" element={<AddFee />} />
            <Route path="/admin/reports" element={<Reports />} />
          </Route>

          {/* Teacher Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['TEACHER']}><Layout /></RoleBasedRoute>}>
            <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/attendance" element={<TeacherAttendance />} />
            <Route path="/teacher/exams" element={<TeacherExams />} />
          </Route>

          {/* Parent Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['PARENT']}><Layout /></RoleBasedRoute>}>
            <Route path="/parent/dashboard" element={<ParentDashboard />} />
          </Route>

          {/* Student Routes */}
          <Route element={<RoleBasedRoute allowedRoles={['STUDENT']}><Layout /></RoleBasedRoute>}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;