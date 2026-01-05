import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ filters, onFilterChange, onReset, onExport }) => {
  const actionOptions = [
    { value: 'ALL', label: 'All Actions' },
    { value: 'SCAN', label: 'Scan' },
    { value: 'VERIFY', label: 'Verify' },
    { value: 'MARK_STOLEN', label: 'Mark Stolen' },
    { value: 'UNBLOCK', label: 'Unblock' },
    { value: 'BLOCK', label: 'Block' },
    { value: 'REGISTER', label: 'Register' }
  ];

  const statusOptions = [
    { value: 'ALL', label: 'All Statuses' },
    { value: 'ACTIVE', label: 'Active' },
    { value: 'STOLEN', label: 'Stolen' },
    { value: 'BLOCKED', label: 'Blocked' }
  ];

  const roleOptions = [
    { value: 'ALL', label: 'All Roles' },
    { value: 'ADMIN', label: 'Admin' },
    { value: 'SECURITY', label: 'Security' },
    { value: 'STUDENT', label: 'Student' }
  ];

  return (
    <div className="bg-card rounded-lg shadow-warm p-4 md:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-caption font-semibold text-foreground text-base md:text-lg flex items-center gap-2">
          <Icon name="Filter" size={20} />
          Filter Logs
        </h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="date"
          label="Start Date"
          value={filters?.startDate}
          onChange={(e) => onFilterChange('startDate', e?.target?.value)}
        />

        <Input
          type="date"
          label="End Date"
          value={filters?.endDate}
          onChange={(e) => onFilterChange('endDate', e?.target?.value)}
        />

        <Select
          label="Action Type"
          options={actionOptions}
          value={filters?.action}
          onChange={(value) => onFilterChange('action', value)}
        />

        <Select
          label="Device Status"
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
        />

        <Select
          label="Scanner Role"
          options={roleOptions}
          value={filters?.role}
          onChange={(value) => onFilterChange('role', value)}
        />

        <Input
          type="text"
          label="Scanner Name"
          placeholder="Search by name..."
          value={filters?.scannerName}
          onChange={(e) => onFilterChange('scannerName', e?.target?.value)}
        />

        <Input
          type="text"
          label="Device Serial"
          placeholder="Search serial number..."
          value={filters?.serialNumber}
          onChange={(e) => onFilterChange('serialNumber', e?.target?.value)}
        />

        <Input
          type="text"
          label="Location"
          placeholder="Search location..."
          value={filters?.location}
          onChange={(e) => onFilterChange('location', e?.target?.value)}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <Button
          variant="default"
          iconName="Download"
          iconPosition="left"
          onClick={onExport}
          className="sm:w-auto"
        >
          Export Filtered Logs
        </Button>
        <Button
          variant="outline"
          iconName="FileText"
          iconPosition="left"
          onClick={() => onExport('pdf')}
          className="sm:w-auto"
        >
          Export as PDF
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;