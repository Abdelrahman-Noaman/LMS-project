import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, Filter } from 'lucide-react';

const MyCourses = () => {
    const courses = [
        { id: 1, code: 'CSE301', name: 'Database Systems', instructor: 'Dr. Abdulhameed Sharaf', progress: 75, gradient: 'from-blue-600 to-cyan-500' },
        { id: 2, code: 'CSE405', name: 'AI Agents Architecture', instructor: 'Dr. Abdulhameed Sharaf', progress: 40, gradient: 'from-indigo-600 to-blue-500' },
        { id: 3, code: 'SWE202', name: 'Software Engineering', instructor: 'Dr. Abdulhameed Sharaf', progress: 90, gradient: 'from-cyan-600 to-blue-400' }
    ];

    return (
        <div className="min-h-screen pt-10 px-6 pb-20">
            <div className="max-w-7xl mx-auto space-y-10">

                {/* Header مع Search Bar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic">My Courses</h1>
                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em] mt-1">Academic Year 2025/2026</p>
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search your courses..."
                                className="w-full pl-12 pr-4 py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl focus:outline-none focus:border-blue-500 transition-all text-sm"
                            />
                        </div>
                        <button className="p-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-slate-400 hover:text-blue-500">
                            <Filter size={20} />
                        </button>
                    </div>
                </div>

                {/* Courses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course, idx) => (
                        <Link to={`/course/${course.id}`} key={course.id}>
                            <motion.div
                                whileHover={{ y: -10 }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                                className="glass-card p-8 group relative overflow-hidden h-full flex flex-col"
                            >
                                <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${course.gradient} opacity-10 rounded-full blur-3xl group-hover:opacity-30 transition-all duration-500`}></div>

                                <div className="flex justify-between mb-8 relative z-10">
                                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black text-white bg-gradient-to-r ${course.gradient} shadow-lg shadow-blue-500/20`}>
                                        {course.code}
                                    </span>
                                    <ArrowUpRight className="text-slate-300 dark:text-slate-500 group-hover:text-cyan-400 transition-all group-hover:rotate-45" size={22} />
                                </div>

                                <h3 className="text-xl font-black text-slate-800 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors uppercase tracking-tight">
                                    {course.name}
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold mb-10 italic">
                                    {course.instructor}
                                </p>

                                <div className="mt-auto space-y-3">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <span>Progress</span>
                                        <span className="text-blue-500">{course.progress}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${course.progress}%` }}
                                            className={`h-full bg-gradient-to-r ${course.gradient}`}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyCourses;