import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// استيراد الصفحات (تأكدي من صحة المسارات عندك في الفولدرات)
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CourseDetails from './pages/CourseDetails';
import MyCourses from './pages/MyCourses';
import Profile from './pages/Profile';
import Grades from './pages/Grades';      // 👈 المسار الجديد للدرجات
import Assignments from './pages/Assignments'; // 👈 المسار الجديد للتكليفات
import Login from './pages/Login';

// 🛡️ Protected Route Component
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  return user ? children : <Navigate to="/login" replace />;
};

const App = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-[#020617] transition-colors duration-500">
        <AnimatePresence mode="wait">
          <Routes>
            {/* 1. مسار تسجيل الدخول - خارج الـ Protected Route */}
            <Route path="/login" element={<Login />} />

            {/* 2. باقي المسارات المحمية تحت مظلة الـ Layout الموحد */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <div className="flex h-screen overflow-hidden">
                    {/* السايد بار الثابت مع تمرير الـ theme props */}
                    <Sidebar isDark={isDark} toggleTheme={toggleTheme} />

                    {/* منطقة المحتوى المتغير */}
                    <main className="flex-1 relative overflow-y-auto custom-scrollbar">
                      <div className="p-4 md:p-8">
                        <Routes>
                          <Route path="/" element={<Dashboard />} />
                          <Route path="/courses" element={<MyCourses />} />
                          <Route path="/course/:id" element={<CourseDetails />} />
                          <Route path="/profile" element={<Profile />} />
                          <Route path="/grades" element={<Grades />} />           {/* 👈 صفحة الدرجات */}
                          <Route path="/assignments" element={<Assignments />} /> {/* 👈 صفحة التكليفات */}

                          {/* تحويل أي مسار غلط للرئيسية */}
                          <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                      </div>

                      {/* تأثيرات الإضاءة الخلفية (Glow) الثابتة في الخلفية */}
                      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-30 dark:opacity-60">
                        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full"></div>
                        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#a78bfa]/20 blur-[120px] rounded-full"></div>
                      </div>
                    </main>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;