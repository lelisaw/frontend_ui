import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleBasedNavbar from '../../components/ui/RoleBasedNavbar';
import AlertNotificationBanner from '../../components/ui/AlertNotificationBanner';
import BreadcrumbNavigation from '../../components/ui/BreadcrumbNavigation';
import QuickActionSidebar from '../../components/ui/QuickActionSidebar';
import Icon from '../../components/AppIcon';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import LogsTable from './components/LogsTable';
import FilterPanel from './components/FilterPanel';
import TimelineVisualization from './components/TimelineVisualization';
import StatsCards from './components/StatsCards';

const LogsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRows, setExpandedRows] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [alerts, setAlerts] = useState([]);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    action: 'ALL',
    status: 'ALL',
    role: 'ALL',
    scannerName: '',
    serialNumber: '',
    location: ''
  });

  const mockLogs = [
  {
    id: 1,
    timestamp: new Date('2025-12-27T10:30:00'),
    deviceBrand: 'Dell XPS 15',
    serialNumber: 'DXP15-2024-001',
    scannerName: 'John Smith',
    scannerRole: 'SECURITY',
    action: 'SCAN',
    location: 'Main Library - Floor 2',
    deviceStatus: 'ACTIVE',
    deviceImage: "https://images.unsplash.com/photo-1518472803163-8d3a9e90792c",
    deviceImageAlt: 'Silver Dell XPS 15 laptop with black keyboard on white desk with modern office background',
    ownerName: 'Sarah Johnson',
    ownerEmail: 'sarah.j@university.edu',
    ipAddress: '192.168.1.45',
    verificationResult: 'VERIFIED',
    notes: 'Routine security check completed successfully'
  },
  {
    id: 2,
    timestamp: new Date('2025-12-27T10:15:00'),
    deviceBrand: 'MacBook Pro',
    serialNumber: 'MBP16-2024-042',
    scannerName: 'Emily Davis',
    scannerRole: 'SECURITY',
    action: 'VERIFY',
    location: 'Engineering Building - Lab 3',
    deviceStatus: 'ACTIVE',
    deviceImage: "https://images.unsplash.com/photo-1734797129438-62f0ec468417",
    deviceImageAlt: 'Space gray MacBook Pro with glowing Apple logo on wooden desk in modern workspace',
    ownerName: 'Michael Chen',
    ownerEmail: 'michael.c@university.edu',
    ipAddress: '192.168.1.78',
    verificationResult: 'VERIFIED',
    notes: 'Owner verification completed'
  },
  {
    id: 3,
    timestamp: new Date('2025-12-27T09:45:00'),
    deviceBrand: 'HP Pavilion',
    serialNumber: 'HPP14-2024-089',
    scannerName: 'Admin System',
    scannerRole: 'ADMIN',
    action: 'MARK_STOLEN',
    location: 'Admin Office',
    deviceStatus: 'STOLEN',
    deviceImage: "https://images.unsplash.com/photo-1732465021511-dc4be958b789",
    deviceImageAlt: 'Black HP Pavilion laptop with silver trim on dark surface with dramatic lighting',
    ownerName: 'Jessica Martinez',
    ownerEmail: 'jessica.m@university.edu',
    ipAddress: '192.168.1.92',
    verificationResult: 'FAILED',
    notes: 'Device reported stolen by owner. Alert sent to all security personnel.'
  },
  {
    id: 4,
    timestamp: new Date('2025-12-27T09:30:00'),
    deviceBrand: 'Lenovo ThinkPad',
    serialNumber: 'LTP15-2024-156',
    scannerName: 'Robert Wilson',
    scannerRole: 'SECURITY',
    action: 'SCAN',
    location: 'Student Center - Cafeteria',
    deviceStatus: 'ACTIVE',
    deviceImage: "https://images.unsplash.com/photo-1497171090531-fa6297066879",
    deviceImageAlt: 'Black Lenovo ThinkPad laptop with red trackpoint on wooden table in bright cafe setting',
    ownerName: 'David Brown',
    ownerEmail: 'david.b@university.edu',
    ipAddress: '192.168.1.103',
    verificationResult: 'VERIFIED',
    notes: null
  },
  {
    id: 5,
    timestamp: new Date('2025-12-27T09:00:00'),
    deviceBrand: 'ASUS ROG',
    serialNumber: 'AROG17-2024-023',
    scannerName: 'Admin System',
    scannerRole: 'ADMIN',
    action: 'UNBLOCK',
    location: 'Admin Office',
    deviceStatus: 'ACTIVE',
    deviceImage: "https://images.unsplash.com/photo-1636036824578-d0d300a4effb",
    deviceImageAlt: 'Gaming laptop ASUS ROG with RGB keyboard lighting and red accents on dark gaming desk',
    ownerName: 'Alex Turner',
    ownerEmail: 'alex.t@university.edu',
    ipAddress: '192.168.1.115',
    verificationResult: 'VERIFIED',
    notes: 'Device unblocked after verification of ownership documents'
  },
  {
    id: 6,
    timestamp: new Date('2025-12-27T08:45:00'),
    deviceBrand: 'Microsoft Surface',
    serialNumber: 'MSP13-2024-067',
    scannerName: 'Lisa Anderson',
    scannerRole: 'SECURITY',
    action: 'SCAN',
    location: 'Science Building - Lecture Hall A',
    deviceStatus: 'BLOCKED',
    deviceImage: "https://images.unsplash.com/photo-1617780421515-08fae9caa171",
    deviceImageAlt: 'Silver Microsoft Surface laptop with touchscreen display on white desk with stylus pen',
    ownerName: 'Emma Wilson',
    ownerEmail: 'emma.w@university.edu',
    ipAddress: '192.168.1.127',
    verificationResult: 'FAILED',
    notes: 'Device blocked pending investigation'
  },
  {
    id: 7,
    timestamp: new Date('2025-12-27T08:30:00'),
    deviceBrand: 'Acer Aspire',
    serialNumber: 'AAP15-2024-134',
    scannerName: 'Student System',
    scannerRole: 'STUDENT',
    action: 'REGISTER',
    location: 'Online Portal',
    deviceStatus: 'ACTIVE',
    deviceImage: "https://images.unsplash.com/photo-1641732699280-761376592666",
    deviceImageAlt: 'Blue Acer Aspire laptop with silver keyboard on modern white desk with coffee cup',
    ownerName: 'Ryan Garcia',
    ownerEmail: 'ryan.g@university.edu',
    ipAddress: '192.168.1.139',
    verificationResult: 'VERIFIED',
    notes: 'New device registration completed'
  },
  {
    id: 8,
    timestamp: new Date('2025-12-27T08:15:00'),
    deviceBrand: 'Samsung Galaxy Book',
    serialNumber: 'SGB15-2024-078',
    scannerName: 'Mark Thompson',
    scannerRole: 'SECURITY',
    action: 'VERIFY',
    location: 'Arts Building - Studio 5',
    deviceStatus: 'ACTIVE',
    deviceImage: "https://images.unsplash.com/photo-1631656537951-092b9dea60a7",
    deviceImageAlt: 'Sleek Samsung Galaxy Book laptop with silver finish on minimalist desk with plant',
    ownerName: 'Olivia Taylor',
    ownerEmail: 'olivia.t@university.edu',
    ipAddress: '192.168.1.142',
    verificationResult: 'VERIFIED',
    notes: null
  }];


  const mockTimelineEvents = [
  {
    id: 1,
    type: 'ALERT',
    title: 'Security Alert Triggered',
    description: 'Stolen device detected during routine scan at Main Library',
    timestamp: new Date('2025-12-27T10:30:00'),
    device: 'HP Pavilion HPP14-2024-089',
    user: 'Emily Davis (Security)',
    location: 'Main Library - Floor 2',
    status: 'FAILED'
  },
  {
    id: 2,
    type: 'VERIFY',
    title: 'Device Verification Completed',
    description: 'MacBook Pro ownership verified successfully',
    timestamp: new Date('2025-12-27T10:15:00'),
    device: 'MacBook Pro MBP16-2024-042',
    user: 'Emily Davis (Security)',
    location: 'Engineering Building - Lab 3',
    status: 'VERIFIED'
  },
  {
    id: 3,
    type: 'MARK_STOLEN',
    title: 'Device Marked as Stolen',
    description: 'HP Pavilion reported stolen by owner. System-wide alert issued.',
    timestamp: new Date('2025-12-27T09:45:00'),
    device: 'HP Pavilion HPP14-2024-089',
    user: 'Admin System',
    location: 'Admin Office',
    status: 'FAILED'
  },
  {
    id: 4,
    type: 'SCAN',
    title: 'Routine Security Scan',
    description: 'Dell XPS 15 scanned and verified at library entrance',
    timestamp: new Date('2025-12-27T09:30:00'),
    device: 'Dell XPS 15 DXP15-2024-001',
    user: 'John Smith (Security)',
    location: 'Main Library - Entrance',
    status: 'VERIFIED'
  },
  {
    id: 5,
    type: 'UNBLOCK',
    title: 'Device Unblocked',
    description: 'ASUS ROG unblocked after successful ownership verification',
    timestamp: new Date('2025-12-27T09:00:00'),
    device: 'ASUS ROG AROG17-2024-023',
    user: 'Admin System',
    location: 'Admin Office',
    status: 'VERIFIED'
  },
  {
    id: 6,
    type: 'REGISTER',
    title: 'New Device Registered',
    description: 'Acer Aspire successfully registered to student account',
    timestamp: new Date('2025-12-27T08:30:00'),
    device: 'Acer Aspire AAP15-2024-134',
    user: 'Ryan Garcia (Student)',
    location: 'Online Portal',
    status: 'VERIFIED'
  }];


  const mockStats = {
    totalScans: 1247,
    scansTrend: 12,
    verifiedDevices: 1189,
    verifiedTrend: 95,
    securityAlerts: 8,
    alertsTrend: -15,
    activeScanners: 24,
    scannersTrend: 8
  };

  useEffect(() => {
    const stolenDeviceAlert = mockLogs?.find((log) => log?.deviceStatus === 'STOLEN');
    if (stolenDeviceAlert) {
      setAlerts([{
        id: 1,
        type: 'error',
        title: 'Security Alert',
        message: `Stolen device detected: ${stolenDeviceAlert?.deviceBrand} (${stolenDeviceAlert?.serialNumber}) scanned at ${stolenDeviceAlert?.location}`,
        action: {
          label: 'View Details',
          onClick: () => navigate('/device-detail')
        }
      }]);
    }
  }, []);

  const breadcrumbItems = [
  { label: 'Dashboard', path: '/admin-dashboard', icon: 'LayoutDashboard' },
  { label: 'Logs', icon: 'FileText' }];


  const handleRowExpand = (logId) => {
    setExpandedRows((prev) =>
    prev?.includes(logId) ? prev?.filter((id) => id !== logId) : [...prev, logId]
    );
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      action: 'ALL',
      status: 'ALL',
      role: 'ALL',
      scannerName: '',
      serialNumber: '',
      location: ''
    });
  };

  const handleExport = (format = 'csv') => {
    console.log(`Exporting logs as ${format}`);
    setAlerts([{
      id: Date.now(),
      type: 'success',
      message: `Logs exported successfully as ${format?.toUpperCase()}`
    }]);
  };

  const handleQuickAction = (actionId) => {
    const actions = {
      'mark-stolen': () => navigate('/stolen-devices'),
      'verify-device': () => navigate('/security-scan'),
      'export-data': () => handleExport(),
      'send-alert': () => setAlerts([{
        id: Date.now(),
        type: 'info',
        message: 'Alert notification sent to all security personnel'
      }])
    };

    if (actions?.[actionId]) {
      actions?.[actionId]();
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const filteredLogs = mockLogs?.filter((log) => {
    const matchesSearch = searchQuery === '' ||
    log?.deviceBrand?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    log?.serialNumber?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    log?.scannerName?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    log?.location?.toLowerCase()?.includes(searchQuery?.toLowerCase());

    const matchesAction = filters?.action === 'ALL' || log?.action === filters?.action;
    const matchesStatus = filters?.status === 'ALL' || log?.deviceStatus === filters?.status;
    const matchesRole = filters?.role === 'ALL' || log?.scannerRole === filters?.role;
    const matchesScannerName = filters?.scannerName === '' ||
    log?.scannerName?.toLowerCase()?.includes(filters?.scannerName?.toLowerCase());
    const matchesSerial = filters?.serialNumber === '' ||
    log?.serialNumber?.toLowerCase()?.includes(filters?.serialNumber?.toLowerCase());
    const matchesLocation = filters?.location === '' ||
    log?.location?.toLowerCase()?.includes(filters?.location?.toLowerCase());

    return matchesSearch && matchesAction && matchesStatus && matchesRole &&
    matchesScannerName && matchesSerial && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-background">
      <RoleBasedNavbar userRole="admin" onLogout={handleLogout} />
      <AlertNotificationBanner
        alerts={alerts}
        onDismiss={(id) => setAlerts(alerts?.filter((a) => a?.id !== id))}
        autoHideDuration={5000} />

      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
          <BreadcrumbNavigation items={breadcrumbItems} />

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Audit Logs & Scan History
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Comprehensive device activity tracking and security monitoring
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant={showTimeline ? 'default' : 'outline'}
                iconName="Clock"
                iconPosition="left"
                onClick={() => setShowTimeline(!showTimeline)}>

                Timeline View
              </Button>
              <Button
                variant={showFilters ? 'default' : 'outline'}
                iconName="Filter"
                iconPosition="left"
                onClick={() => setShowFilters(!showFilters)}>

                {showFilters ? 'Hide' : 'Show'} Filters
              </Button>
            </div>
          </div>

          <StatsCards stats={mockStats} />

          <div className="mt-6 md:mt-8">
            {showFilters &&
            <div className="mb-6">
                <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
                onExport={handleExport} />

              </div>
            }

            {showTimeline &&
            <div className="mb-6">
                <TimelineVisualization events={mockTimelineEvents} />
              </div>
            }

            <div className="bg-card rounded-lg shadow-warm overflow-hidden">
              <div className="p-4 md:p-6 border-b border-border">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1">
                    <Input
                      type="search"
                      placeholder="Search logs by device, serial number, scanner, or location..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e?.target?.value)} />

                  </div>
                  <Button
                    variant="outline"
                    iconName="Download"
                    iconPosition="left"
                    onClick={() => handleExport()}>

                    Export
                  </Button>
                </div>
              </div>

              <LogsTable
                logs={filteredLogs}
                onRowExpand={handleRowExpand}
                expandedRows={expandedRows} />


              {filteredLogs?.length === 0 &&
              <div className="p-8 md:p-12 text-center">
                  <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-caption font-semibold text-foreground text-lg mb-2">
                    No logs found
                  </h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
      <QuickActionSidebar
        userRole="admin"
        onActionClick={handleQuickAction}
        position="right" />

    </div>);

};

export default LogsPage;