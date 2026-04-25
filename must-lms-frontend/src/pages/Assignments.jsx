import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Clock, CheckCircle2 } from 'lucide-react';

const Assignments = () => {
    // 💡 بيانات Assignments فقط للمواد الأساسية
    const tasks = [
        { id: 1, title: "Assignment #1: System Stability", course: "Control Systems", deadline: "Today, 11:59 PM", status: "Pending", priority: "High" },
        { id: 2, title: "Assignment #2: Fourier Transform", course: "Signals & Systems", deadline: "Oct 28, 2025", status: "Pending", priority: "Normal" },
        { id: 3, title: "Assignment #1: Linked Lists", course: "Data Structures", deadline: "Oct 25, 2025", status: "Submitted", priority: "Normal" },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-screen pb-20 pt-10 px-4 sm:px-10 bg-slate-50 dark:bg-slate-950/60"
        >
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="space-y-1">
                    <h1 className="text-3xl font-black text-slate-950 dark:text-white uppercase tracking-tighter italic flex items-center gap-3">
                        <ClipboardList className="text-[#a78bfa]" size={32} />
                        Assignments
                    </h1>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest ml-11">Course Tasks & Submissions</p>
                </div>

                {/* Assignments List */}
                <div className="grid grid-cols-1 gap-4">
                    {tasks.map((task) => (
                        <div
                            key={task.id}
                            className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-100 dark:border-white/5 bg-white/70 dark:bg-slate-900/60 hover:border-[#a78bfa]/30 transition-all group shadow-sm hover:shadow-xl hover:shadow-[#a78bfa]/5"
                        >
                            <div className="flex items-start gap-5">
                                {/* Status Icon */}
                                <div className={`p-4 rounded-2xl transition-colors duration-300 ${task.status === "Submitted"
                                        ? "bg-emerald-500/10 text-emerald-500"
                                        : "bg-[#a78bfa]/10 text-[#a78bfa]"
                                    }`}>
                                    {task.status === "Submitted" ? <CheckCircle2 size={24} /> : <Clock size={24} />}
                                </div>

                                {/* Task Info */}
                                <div className="space-y-1">
                                    <p className="text-sm font-black text-slate-800 dark:text-slate-200 group-hover:text-[#a78bfa] transition-colors">
                                        {task.title}
                                    </p>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                        {task.course}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 md:gap-12">
                                {/* Deadline Info */}
                                <div className="space-y-1">
                                    <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Deadline</p>
                                    <p className={`text-xs font-bold ${task.priority === "High" && task.status === "Pending"
                                            ? "text-red-400 animate-pulse"
                                            : "text-slate-600 dark:text-slate-300"
                                        }`}>
                                        {task.deadline}
                                    </p>
                                </div>

                                {/* Action Button */}
                                <button className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${task.status === "Submitted"
                                        ? "bg-slate-100 dark:bg-white/5 text-slate-400 cursor-default"
                                        : "bg-slate-950 dark:bg-white text-white dark:text-slate-950 shadow-lg hover:scale-105 active:scale-95"
                                    }`}>
                                    {task.status === "Submitted" ? "Submitted" : "Upload Work"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Quote */}
                <div className="pt-10 text-center">
                    <p className="text-[9px] font-black text-slate-400 dark:text-slate-600 uppercase tracking-[0.4em]">
                        Stay focused • Keep building • MUST Engineering
                    </p>
                </div>
            </div>
        </motion.div>
    );
};

export default Assignments;