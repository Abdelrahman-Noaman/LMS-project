import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft, FileText, Video, ClipboardList,
    Download, ChevronRight, PlayCircle,
    BookOpen, Layers, Monitor
} from 'lucide-react';

const CourseDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // محاكاة لجلب البيانات بناءً على CourseID من الـ SQL Schema
    const allCourses = {
        '1': {
            CourseID: 1,
            name: 'Database Systems',
            code: 'CSE 301',
            instructorName: 'Dr. Abdulhameed Sharaf',
            weeks: [
                {
                    number: 1, title: 'Introduction to Relational Databases',
                    materials: [
                        { type: 'pdf', title: 'Lecture 1: Basics.pdf', size: '2.4 MB' },
                    ]
                },
                {
                    number: 2, title: 'ER Diagram Modeling',
                    materials: [
                        { type: 'pdf', title: 'Lecture 2: ERD Fundamentals.pdf', size: '1.8 MB' },
                        { type: 'task', title: 'Assignment 1: Entity Design', deadline: 'Sunday' }
                    ]
                }
            ]
        },
        '2': {
            CourseID: 2,
            name: 'Computer Interface',
            code: 'CSE 491',
            instructorName: 'Dr. Abdulhameed Sharaf',
            weeks: [
                {
                    number: 1, title: 'Interface Hardware Basics',
                    materials: [
                        { type: 'pdf', title: 'Lec 1: I/O Ports.pdf', size: '3.1 MB' },
                    ]
                }
            ]
        },
        '3': {
            CourseID: 3,
            name: 'Embedded Systems',
            code: 'MTE 306',
            instructorName: 'Dr. Abdulhameed Sharaf',
            weeks: [
                {
                    number: 1, title: 'Microcontroller Architecture',
                    materials: [
                        { type: 'pdf', title: 'Unit 1: Registers.pdf', size: '1.2 MB' }
                    ]
                }
            ]
        }
    };

    // جلب بيانات الكورس المختار أو عرض الأول كافتراضي
    const courseInfo = allCourses[id] || allCourses['1'];

    return (
        <div className="min-h-screen pt-10 px-6 pb-20 selection:bg-cyan-500/30">
            <div className="max-w-5xl mx-auto space-y-10">

                {/* 🔙 Navigation & Header */}
                <div className="space-y-6">
                    <button
                        onClick={() => navigate('/courses')} // العودة لصفحة الكورسات
                        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 dark:hover:text-cyan-400 transition-all group w-fit bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-full border border-transparent hover:border-blue-500/30"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Back to My Courses</span>
                    </button>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <span className="bg-blue-600 text-white text-[10px] font-black px-3 py-1 rounded-lg tracking-tighter uppercase">
                                    {courseInfo.code}
                                </span>
                                <div className="h-px w-8 bg-slate-300 dark:bg-white/10"></div>
                                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest italic">Engineering Department</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white uppercase tracking-tighter leading-none">
                                {courseInfo.name}
                            </h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-4 font-bold italic flex items-center gap-2">
                                <Monitor size={16} className="text-blue-500" />
                                {courseInfo.instructorName}
                            </p>
                        </motion.div>
                    </div>
                </div>

                {/* 📅 Course Content / Syllabus */}
                <div className="space-y-8">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-900 dark:text-white flex items-center gap-2">
                            <Layers className="text-blue-600" />
                            Course Syllabus
                        </h2>
                        <div className="h-px flex-1 bg-gradient-to-r from-slate-200 dark:from-white/10 to-transparent"></div>
                    </div>

                    <div className="grid gap-6">
                        {courseInfo.weeks.map((week, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card overflow-hidden group border-l-4 border-l-transparent hover:border-l-blue-600 transition-all bg-white dark:bg-slate-900/40"
                            >
                                {/* Week Header */}
                                <div className="p-6 flex justify-between items-center bg-slate-50/50 dark:bg-white/5 border-b border-slate-100 dark:border-white/5 group-hover:bg-blue-600/5 transition-colors">
                                    <div className="flex items-center gap-5">
                                        <div className="relative">
                                            <div className="w-14 h-14 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center text-xl font-black shadow-2xl transition-transform group-hover:scale-110">
                                                {week.number < 10 ? `0${week.number}` : week.number}
                                            </div>
                                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-cyan-500 rounded-full border-2 border-white dark:border-slate-900"></div>
                                        </div>
                                        <div>
                                            <h3 className="font-black text-slate-800 dark:text-white uppercase text-lg tracking-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                                                Week {week.number}
                                            </h3>
                                            <p className="text-xs text-slate-500 font-bold italic">{week.title}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="text-slate-300 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                                </div>

                                {/* Week Materials Grid */}
                                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {week.materials.map((item, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 hover:shadow-xl hover:shadow-blue-500/5 transition-all group/item"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 rounded-xl bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 group-hover/item:bg-blue-600 group-hover/item:text-white transition-all shadow-sm">
                                                    {item.type === 'pdf' && <FileText size={20} />}
                                                    {item.type === 'task' && <ClipboardList size={20} />}
                                                    {item.type === 'video' && <Video size={20} />}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-black text-slate-700 dark:text-slate-200 tracking-tight">{item.title}</p>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <span className="text-[9px] text-cyan-600 dark:text-cyan-500 font-black uppercase tracking-widest">
                                                            {item.type}
                                                        </span>
                                                        <span className="text-[9px] text-slate-400 font-bold">•</span>
                                                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">
                                                            {item.size || item.duration || `Due: ${item.deadline}`}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <button className="p-2.5 rounded-lg text-slate-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all">
                                                {item.type === 'video' ? <PlayCircle size={18} /> : <Download size={18} />}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;