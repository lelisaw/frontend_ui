import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LogsTable = ({ logs, onRowExpand, expandedRows }) => {
  const getActionIcon = (action) => {
    const icons = {
      SCAN: 'Scan',
      VERIFY: 'CheckCircle',
      MARK_STOLEN: 'AlertTriangle',
      UNBLOCK: 'Unlock',
      BLOCK: 'Lock',
      REGISTER: 'Plus'
    };
    return icons?.[action] || 'Activity';
  };

  const getActionColor = (action) => {
    const colors = {
      SCAN: 'text-secondary',
      VERIFY: 'text-success',
      MARK_STOLEN: 'text-error',
      UNBLOCK: 'text-success',
      BLOCK: 'text-warning',
      REGISTER: 'text-primary'
    };
    return colors?.[action] || 'text-foreground';
  };

  const getStatusBadge = (status) => {
    const styles = {
      ACTIVE: 'bg-success/10 text-success',
      STOLEN: 'bg-error/10 text-error',
      BLOCKED: 'bg-warning/10 text-warning'
    };
    return styles?.[status] || 'bg-muted text-muted-foreground';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return {
      date: date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-muted/50 border-b border-border">
          <tr>
            <th className="px-4 py-3 text-left">
              <span className="caption font-semibold text-muted-foreground">Timestamp</span>
            </th>
            <th className="px-4 py-3 text-left hidden md:table-cell">
              <span className="caption font-semibold text-muted-foreground">Device</span>
            </th>
            <th className="px-4 py-3 text-left hidden lg:table-cell">
              <span className="caption font-semibold text-muted-foreground">Scanner</span>
            </th>
            <th className="px-4 py-3 text-left">
              <span className="caption font-semibold text-muted-foreground">Action</span>
            </th>
            <th className="px-4 py-3 text-left hidden xl:table-cell">
              <span className="caption font-semibold text-muted-foreground">Location</span>
            </th>
            <th className="px-4 py-3 text-left hidden md:table-cell">
              <span className="caption font-semibold text-muted-foreground">Status</span>
            </th>
            <th className="px-4 py-3 text-center">
              <span className="caption font-semibold text-muted-foreground">Details</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {logs?.map((log) => {
            const { date, time } = formatTimestamp(log?.timestamp);
            const isExpanded = expandedRows?.includes(log?.id);
            
            return (
              <React.Fragment key={log?.id}>
                <tr className="hover:bg-muted/30 transition-smooth">
                  <td className="px-4 py-3">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-foreground">{date}</span>
                      <span className="caption text-muted-foreground">{time}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-foreground">{log?.deviceBrand}</span>
                      <span className="caption text-muted-foreground data-text">{log?.serialNumber}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-foreground">{log?.scannerName}</span>
                      <span className="caption text-muted-foreground">{log?.scannerRole}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Icon name={getActionIcon(log?.action)} size={18} className={getActionColor(log?.action)} />
                      <span className="text-sm font-medium text-foreground">{log?.action?.replace('_', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden xl:table-cell">
                    <div className="flex items-center gap-2">
                      <Icon name="MapPin" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">{log?.location}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md caption font-semibold ${getStatusBadge(log?.deviceStatus)}`}>
                      {log?.deviceStatus}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
                      onClick={() => onRowExpand(log?.id)}
                    />
                  </td>
                </tr>
                {isExpanded && (
                  <tr>
                    <td colSpan="7" className="px-4 py-4 bg-muted/20">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="flex items-start gap-3">
                          <div className="w-20 h-20 rounded-md overflow-hidden bg-background flex-shrink-0">
                            <Image
                              src={log?.deviceImage}
                              alt={log?.deviceImageAlt}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="caption text-muted-foreground">Device Owner</span>
                            <span className="text-sm font-medium text-foreground">{log?.ownerName}</span>
                            <span className="caption text-muted-foreground">{log?.ownerEmail}</span>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <Icon name="MapPin" size={16} className="text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="caption text-muted-foreground">Location</span>
                              <span className="text-sm text-foreground">{log?.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Icon name="Wifi" size={16} className="text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="caption text-muted-foreground">IP Address</span>
                              <span className="text-sm data-text text-foreground">{log?.ipAddress}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <Icon name="User" size={16} className="text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="caption text-muted-foreground">Scanner</span>
                              <span className="text-sm text-foreground">{log?.scannerName}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Icon name="Shield" size={16} className="text-muted-foreground" />
                            <div className="flex flex-col">
                              <span className="caption text-muted-foreground">Verification Result</span>
                              <span className={`text-sm font-medium ${log?.verificationResult === 'VERIFIED' ? 'text-success' : 'text-error'}`}>
                                {log?.verificationResult}
                              </span>
                            </div>
                          </div>
                        </div>
                        {log?.notes && (
                          <div className="md:col-span-2 lg:col-span-3">
                            <span className="caption text-muted-foreground">Notes</span>
                            <p className="text-sm text-foreground mt-1">{log?.notes}</p>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default LogsTable;