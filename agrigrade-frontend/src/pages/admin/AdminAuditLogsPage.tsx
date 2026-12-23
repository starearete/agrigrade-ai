import React, { useEffect, useState } from 'react';
import { adminService, AuditLog } from '../../services/adminService';
import { LoadingState } from '../../components/common/LoadingState';
import { useNotification } from '../../context/NotificationContext';
import { FileText, ShieldAlert, CheckCircle2, Calendar, User } from 'lucide-react';

export const AdminAuditLogsPage: React.FC = () => {
  const { showToast } = useNotification();
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await adminService.getAuditLogs();
        setLogs(data);
      } catch (err: any) {
        showToast(err.message || 'Failed to fetch administrative audit logs.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (loading) {
    return <LoadingState message="Loading administrative audit logs..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142018] tracking-tight">System Audit Trail</h1>
          <p className="text-xs sm:text-sm text-[#526158] mt-1">
            Immutable log of user status changes, listing moderations, and governance actions.
          </p>
        </div>
        <div className="text-xs font-bold text-[#526158] ag-card px-4 py-2 rounded-xl tabular-nums">
          Logged Actions: <span className="text-[#1B5E20] font-extrabold">{logs.length}</span>
        </div>
      </div>

      {logs.length === 0 ? (
        <div className="ag-card rounded-3xl p-8 text-center text-xs text-[#526158] font-bold">
          No administrative actions logged in system memory yet.
        </div>
      ) : (
        <div className="ag-card rounded-3xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EEF8F0]/80 border-b border-[#E3EFE6] text-[#142018] font-extrabold uppercase text-[11px] tracking-wider">
                <th className="p-4">Timestamp</th>
                <th className="p-4">Administrator</th>
                <th className="p-4">Action Code</th>
                <th className="p-4">Target Account / Subject</th>
                <th className="p-4">Reason & Justification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EFE6] text-[#142018]">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-[#F8FAF7] transition-colors">
                  <td className="p-4 font-mono text-[11px] text-[#526158] whitespace-nowrap tabular-nums">
                    {log.executedAt ? new Date(log.executedAt).toLocaleString() : 'Just now'}
                  </td>
                  <td className="p-4">
                    <div className="font-extrabold text-[#1B5E20]">{log.adminName}</div>
                    <div className="text-[11px] text-[#526158]">{log.adminEmail}</div>
                  </td>
                  <td className="p-4 font-bold">
                    <span className={`px-2.5 py-1 text-[10px] rounded-full font-mono font-bold ${
                      log.actionCode?.includes('DELETED') || log.actionCode?.includes('REMOVED')
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : log.actionCode?.includes('SUSPENDED')
                        ? 'bg-amber-50 text-amber-800 border border-amber-200'
                        : log.actionCode?.includes('VERIFIED') || log.actionCode?.includes('ACTIVE')
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {log.actionCode}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-[#142018]">
                    {log.targetUserName || (log.targetUserId ? `User ID: ${log.targetUserId}` : 'System Wide')}
                  </td>
                  <td className="p-4 text-[#526158] font-medium max-w-xs truncate">
                    {log.reason || 'Standard administrative action'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
