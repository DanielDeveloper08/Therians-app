import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, AlertTriangle, Users, Trash2, Ban, CheckCircle, XCircle, Eye, ChevronDown, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ReportService } from '@/services/report.service';
import type { ReportItem, AdminUser, TherianUser } from '@/types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

interface AdminViewProps {
    user: TherianUser;
    isDesktop: boolean;
}

type AdminTab = 'reports' | 'users';

export function AdminView({ user, isDesktop }: AdminViewProps) {
    const [activeTab, setActiveTab] = useState<AdminTab>('reports');
    const [reports, setReports] = useState<ReportItem[]>([]);
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [expandedReport, setExpandedReport] = useState<string | null>(null);

    const loadData = useCallback(async () => {
        setIsLoading(true);
        try {
            const [reportsData, usersData] = await Promise.all([
                ReportService.getReports(),
                ReportService.getUsers()
            ]);
            setReports(reportsData);
            setUsers(usersData);
        } catch (e) {
            console.error('Error loading admin data:', e);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleDeletePost = async (postId: string) => {
        try {
            await ReportService.adminDeletePost(postId);
            setReports(prev => prev.map(r =>
                r.postId === postId ? { ...r, status: 'reviewed' } : r
            ));
        } catch (e) {
            console.error('Error deleting post:', e);
        }
    };

    const handleDismissReport = async (reportId: string) => {
        try {
            await ReportService.dismissReport(reportId);
            setReports(prev => prev.map(r =>
                r.id === reportId ? { ...r, status: 'dismissed' } : r
            ));
        } catch (e) {
            console.error('Error dismissing report:', e);
        }
    };

    const handleToggleSuspend = async (userId: string, currentlySuspended: boolean) => {
        try {
            await ReportService.suspendUser(userId, !currentlySuspended);
            setUsers(prev => prev.map(u =>
                u.id === userId ? { ...u, isSuspended: !currentlySuspended } : u
            ));
        } catch (e) {
            console.error('Error toggling suspension:', e);
        }
    };

    if (user.role !== 'admin') {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <Shield className="text-nature-300 mx-auto mb-4" size={48} />
                    <h2 className="text-xl font-bold text-nature-900 mb-2">Acceso Restringido</h2>
                    <p className="text-nature-500">No tienes permisos de administrador.</p>
                </div>
            </div>
        );
    }

    const pendingReports = reports.filter(r => r.status === 'pending');
    const resolvedReports = reports.filter(r => r.status !== 'pending');

    return (
        <div className={cn("space-y-6", isDesktop ? "max-w-4xl mx-auto" : "")}>
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-between items-center"
            >
                <div>
                    <h1 className={cn("font-bold text-nature-900 flex items-center gap-2", isDesktop ? "text-3xl" : "text-2xl")}>
                        <Shield className="text-nature-600" size={isDesktop ? 28 : 24} />
                        Panel de Administración
                    </h1>
                    <p className="text-nature-500 text-sm mt-1">Gestiona reportes y usuarios</p>
                </div>
                <button
                    onClick={loadData}
                    className="flex items-center gap-2 bg-nature-100 text-nature-700 px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-nature-200 transition-colors"
                >
                    <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
                    Actualizar
                </button>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
                <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 rounded-2xl text-center">
                    <p className="text-2xl font-bold">{pendingReports.length}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/70">Pendientes</p>
                </div>
                <div className="bg-gradient-to-r from-nature-500 to-nature-600 text-white p-4 rounded-2xl text-center">
                    <p className="text-2xl font-bold">{resolvedReports.length}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/70">Resueltos</p>
                </div>
                <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-2xl text-center">
                    <p className="text-2xl font-bold">{users.filter(u => u.isSuspended).length}</p>
                    <p className="text-xs font-bold uppercase tracking-wider text-white/70">Suspendidos</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 bg-nature-100 p-1 rounded-xl">
                <button
                    onClick={() => setActiveTab('reports')}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all",
                        activeTab === 'reports' ? "bg-white text-nature-900 shadow-sm" : "text-nature-500 hover:text-nature-700"
                    )}
                >
                    <AlertTriangle size={16} />
                    Reportes {pendingReports.length > 0 && (
                        <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">{pendingReports.length}</span>
                    )}
                </button>
                <button
                    onClick={() => setActiveTab('users')}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all",
                        activeTab === 'users' ? "bg-white text-nature-900 shadow-sm" : "text-nature-500 hover:text-nature-700"
                    )}
                >
                    <Users size={16} />
                    Usuarios ({users.length})
                </button>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-12">
                    <div className="w-10 h-10 border-3 border-nature-600 border-t-transparent rounded-full animate-spin" />
                </div>
            ) : activeTab === 'reports' ? (
                /* Reports List */
                <div className="space-y-3">
                    {reports.length === 0 ? (
                        <div className="bg-nature-50/50 border border-nature-200 border-dashed rounded-2xl p-10 flex flex-col items-center text-center">
                            <CheckCircle className="text-nature-400 mb-3" size={32} />
                            <h3 className="font-bold text-nature-900 mb-1">Todo tranquilo</h3>
                            <p className="text-nature-500 text-sm">No hay reportes pendientes.</p>
                        </div>
                    ) : (
                        reports.map((report, idx) => (
                            <motion.div
                                key={report.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.03 }}
                                className={cn(
                                    "bg-white rounded-2xl border overflow-hidden shadow-sm",
                                    report.status === 'pending' ? "border-amber-200" : "border-nature-100"
                                )}
                            >
                                <div
                                    className="p-4 cursor-pointer"
                                    onClick={() => setExpandedReport(expandedReport === report.id ? null : report.id)}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={cn(
                                                    "text-xs font-bold px-2 py-0.5 rounded-full",
                                                    report.status === 'pending' ? "bg-amber-100 text-amber-700" :
                                                        report.status === 'reviewed' ? "bg-green-100 text-green-700" :
                                                            "bg-nature-100 text-nature-600"
                                                )}>
                                                    {report.status === 'pending' ? 'Pendiente' : report.status === 'reviewed' ? 'Revisado' : 'Descartado'}
                                                </span>
                                                <span className="text-xs text-nature-400">
                                                    {formatDistanceToNow(new Date(report.createdAt), { addSuffix: true, locale: es })}
                                                </span>
                                            </div>
                                            <p className="text-sm text-nature-700 mt-1">
                                                <span className="font-bold">@{report.reporterUsername}</span> reportó a <span className="font-bold">@{report.postUsername}</span>
                                            </p>
                                            <p className="text-xs text-nature-500 mt-1">Razón: {report.reason}</p>
                                        </div>
                                        <ChevronDown
                                            size={18}
                                            className={cn("text-nature-400 transition-transform", expandedReport === report.id && "rotate-180")}
                                        />
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {expandedReport === report.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="border-t border-nature-50"
                                        >
                                            <div className="p-4 bg-nature-50/30">
                                                <p className="text-xs font-bold text-nature-500 mb-2 uppercase tracking-wider">Contenido del Post:</p>
                                                <p className="text-sm text-nature-700 bg-white p-3 rounded-xl border border-nature-100">{report.postContent}</p>

                                                {report.status === 'pending' && (
                                                    <div className="flex gap-2 mt-4">
                                                        <button
                                                            onClick={() => handleDeletePost(report.postId)}
                                                            className="flex items-center gap-1.5 px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-colors"
                                                        >
                                                            <Trash2 size={14} /> Eliminar Post
                                                        </button>
                                                        <button
                                                            onClick={() => handleDismissReport(report.id)}
                                                            className="flex items-center gap-1.5 px-4 py-2 bg-nature-200 text-nature-700 rounded-xl text-xs font-bold hover:bg-nature-300 transition-colors"
                                                        >
                                                            <XCircle size={14} /> Descartar
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))
                    )}
                </div>
            ) : (
                /* Users List */
                <div className="space-y-2">
                    {users.map((u, idx) => (
                        <motion.div
                            key={u.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.02 }}
                            className={cn(
                                "flex items-center gap-4 p-4 bg-white rounded-2xl border shadow-sm transition-colors",
                                u.isSuspended ? "border-red-200 bg-red-50/30" : "border-nature-100"
                            )}
                        >
                            <img
                                src={u.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${u.username}`}
                                alt={u.username}
                                className="w-10 h-10 rounded-full bg-nature-100 object-cover"
                            />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <h4 className="font-bold text-nature-900 text-sm truncate">{u.username}</h4>
                                    {u.role === 'admin' && (
                                        <span className="text-xs bg-nature-100 text-nature-600 px-2 py-0.5 rounded-full font-medium">Admin</span>
                                    )}
                                    {u.isSuspended && (
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">Suspendido</span>
                                    )}
                                </div>
                                <p className="text-xs text-nature-500 truncate">{u.email || u.theriotype || 'Sin información'}</p>
                            </div>
                            {u.role !== 'admin' && (
                                <button
                                    onClick={() => handleToggleSuspend(u.id, u.isSuspended)}
                                    className={cn(
                                        "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors",
                                        u.isSuspended
                                            ? "bg-nature-100 text-nature-700 hover:bg-nature-200"
                                            : "bg-red-50 text-red-600 hover:bg-red-100"
                                    )}
                                >
                                    <Ban size={14} />
                                    {u.isSuspended ? 'Reactivar' : 'Suspender'}
                                </button>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
