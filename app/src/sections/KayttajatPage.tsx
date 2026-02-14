import { useState, useEffect } from 'react';
import { useUsers, useJobTitles, usePatientAccounts, usePatients } from '@/hooks/useStorage';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { 
  Users, 
  Plus, 
  Trash2, 
  User,
  Clock,
  Shield,
  Copy,
  Check,
  Briefcase,
  Save,
  UserCircle,
  Stethoscope,
  X,
  MapPin,
  Coffee,
  Edit3
} from 'lucide-react';
import { format } from 'date-fns';
import type { UserRole } from '@/types';

// Simple Modal Component
function SimpleModal({ 
  isOpen, 
  onClose, 
  title, 
  children 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode;
}) {
  if (!isOpen) return null;
  
  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[calc(90vh-80px)]">
          {children}
        </div>
      </div>
    </div>
  );
}

// Staff Edit Modal
function StaffEditModal({
  isOpen,
  onClose,
  user,
  onSave,
  jobTitles,
  staffUsers
}: {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onSave: (updates: any) => void;
  jobTitles: any[];
  staffUsers: any[];
}) {
  const [name, setName] = useState(user?.name || '');
  const [role, setRole] = useState<UserRole>(user?.role || 'LÄÄKÄRI');
  const [jobTitleId, setJobTitleId] = useState(user?.jobTitleId || '');
  const [supervisorId, setSupervisorId] = useState(user?.supervisorId || '');
  const [location, setLocation] = useState(user?.location || '');
  const [status, setStatus] = useState(user?.status || 'available');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setRole(user.role || 'LÄÄKÄRI');
      setJobTitleId(user.jobTitleId || '');
      setSupervisorId(user.supervisorId || '');
      setLocation(user.location || '');
      setStatus(user.status || 'available');
    }
  }, [user]);

  if (!isOpen || !user) return null;

  return (
    <SimpleModal
      isOpen={isOpen}
      onClose={onClose}
      title="Muokkaa käyttäjää"
    >
      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium">Nimi</Label>
          <Input 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <Label className="text-sm font-medium">Tehtävänkuva</Label>
          <Select value={jobTitleId} onValueChange={setJobTitleId}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Valitse tehtävänkuva..." />
            </SelectTrigger>
            <SelectContent>
              {jobTitles.map((job) => (
                <SelectItem key={job.id} value={job.id}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: job.color }} />
                    {job.name}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-sm font-medium">Rooli</Label>
          <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="LÄÄKÄRI">Lääkäri</SelectItem>
              <SelectItem value="ERIKOISLÄÄKÄRI">Erikoislääkäri</SelectItem>
              <SelectItem value="HOITAJA">Hoitaja</SelectItem>
              <SelectItem value="ENSIHOITAJA">Ensihoitaja</SelectItem>
              <SelectItem value="JYL">Johtava ylilääkäri</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-sm font-medium">Esihenkilö</Label>
          <Select value={supervisorId} onValueChange={setSupervisorId}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Valitse esihenkilö..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Ei esihenkilöä</SelectItem>
              {staffUsers.filter(u => u.id !== user.id && (u.role === 'JYL' || u.role === 'ERIKOISLÄÄKÄRI')).map((u) => (
                <SelectItem key={u.id} value={u.id}>
                  {u.name} ({u.jobTitle || u.role})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label className="text-sm font-medium">Sijainti</Label>
          <Input 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Esim. Meilahti, osasto 3"
            className="mt-1"
          />
        </div>
        <div>
          <Label className="text-sm font-medium">Tila</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="available">Tavoitettavissa</SelectItem>
              <SelectItem value="busy">Varattu</SelectItem>
              <SelectItem value="break">Tauolla</SelectItem>
              <SelectItem value="lunch">Lounaalla</SelectItem>
              <SelectItem value="meeting">Kokouksessa</SelectItem>
              <SelectItem value="offduty">Ei töissä</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2 pt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Peruuta
          </Button>
          <Button 
            onClick={() => {
              onSave({
                name: name.trim(),
                role,
                jobTitleId: jobTitleId || undefined,
                supervisorId: supervisorId || undefined,
                location: location.trim() || undefined,
                status,
              });
              onClose();
            }}
            disabled={!name.trim()}
            className="flex-1 bg-gradient-to-r from-[#0066b3] to-[#00a8b3]"
          >
            <Save className="w-4 h-4 mr-2" />
            Tallenna
          </Button>
        </div>
      </div>
    </SimpleModal>
  );
}

export function KayttajatPage() {
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const { jobTitles, addJobTitle, deleteJobTitle } = useJobTitles();
  const { accounts: patientAccounts, createAccount: createPatientAccount, deleteAccount: deletePatientAccount } = usePatientAccounts();
  const { patients } = usePatients();
  const { isJYL } = useAuth();
  
  // Dialog states
  const [showStaffDialog, setShowStaffDialog] = useState(false);
  const [showPatientDialog, setShowPatientDialog] = useState(false);
  const [showJobDialog, setShowJobDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('staff');

  // Staff form
  const [staffName, setStaffName] = useState('');
  const [staffUsername, setStaffUsername] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffRole, setStaffRole] = useState<UserRole>('LÄÄKÄRI');
  const [staffJobTitleId, setStaffJobTitleId] = useState('');
  const [staffSupervisorId, setStaffSupervisorId] = useState('');
  const [staffExpiryDays, setStaffExpiryDays] = useState('30');
  const [staffLocation, setStaffLocation] = useState('');

  // Patient account form
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [patientUsername, setPatientUsername] = useState('');
  const [patientPassword, setPatientPassword] = useState('');
  const [patientExpiryMonths, setPatientExpiryMonths] = useState('12');
  const [patientPermissions, setPatientPermissions] = useState({
    canViewRecords: true,
    canViewPrescriptions: true,
    canViewLabResults: true,
    canViewAppointments: true,
    canSendMessages: true,
    canSubmitFeedback: true,
  });

  // Job title form
  const [jobName, setJobName] = useState('');
  const [jobLevel, setJobLevel] = useState('50');
  const [jobColor, setJobColor] = useState('#0066b3');

  // Reset forms when dialogs close
  useEffect(() => {
    if (!showStaffDialog) {
      setStaffName('');
      setStaffUsername('');
      setStaffPassword('');
      setStaffRole('LÄÄKÄRI');
      setStaffJobTitleId('');
      setStaffSupervisorId('');
      setStaffExpiryDays('30');
      setStaffLocation('');
    }
  }, [showStaffDialog]);

  useEffect(() => {
    if (!showPatientDialog) {
      setSelectedPatientId('');
      setPatientUsername('');
      setPatientPassword('');
      setPatientExpiryMonths('12');
      setPatientPermissions({
        canViewRecords: true,
        canViewPrescriptions: true,
        canViewLabResults: true,
        canViewAppointments: true,
        canSendMessages: true,
        canSubmitFeedback: true,
      });
    }
  }, [showPatientDialog]);

  useEffect(() => {
    if (!showJobDialog) {
      setJobName('');
      setJobLevel('50');
      setJobColor('#0066b3');
    }
  }, [showJobDialog]);

  if (!isJYL) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
          <Users className="w-8 h-8 text-red-600" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Pääsy evätty</h2>
        <p className="text-gray-500 text-center max-w-md mt-2">
          Vain johtavalla ylilääkärillä on oikeus hallita käyttäjiä.
        </p>
      </div>
    );
  }

  const generatePassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
    let result = '';
    for (let i = 0; i < 12; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  const handleCreateStaff = () => {
    if (!staffName.trim() || !staffUsername.trim() || !staffPassword.trim()) {
      toast.error('Täytä kaikki pakolliset kentät');
      return;
    }

    const selectedJob = jobTitles.find(j => j.id === staffJobTitleId);
    
    const days = parseInt(staffExpiryDays) || 30;
    
    // Create user with expiresIn parameter
    const userId = addUser(
      {
        username: staffUsername.trim(),
        name: staffName.trim(),
        role: staffRole as UserRole,
        jobTitleId: staffJobTitleId || undefined,
        jobTitle: selectedJob?.name,
        supervisorId: staffSupervisorId || undefined,
        location: staffLocation.trim() || undefined,
        status: 'available',
      },
      { value: days, unit: 'days' }
    );

    // Store password separately (in a real app, this would be hashed)
    const storedPasswords = JSON.parse(localStorage.getItem('hus_user_passwords') || '{}');
    storedPasswords[userId] = staffPassword.trim();
    localStorage.setItem('hus_user_passwords', JSON.stringify(storedPasswords));

    toast.success('Henkilökuntatunnus luotu onnistuneesti!');
    setShowStaffDialog(false);
  };

  const handleCreatePatientAccount = () => {
    if (!selectedPatientId || !patientUsername.trim() || !patientPassword.trim()) {
      toast.error('Täytä kaikki pakolliset kentät');
      return;
    }

    const months = parseInt(patientExpiryMonths) || 12;
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + months);

    createPatientAccount({
      patientId: selectedPatientId,
      username: patientUsername.trim(),
      password: patientPassword.trim(),
      isActive: true,
      expiresAt,
      ...patientPermissions,
    });

    toast.success('Potilastunnus luotu onnistuneesti!');
    setShowPatientDialog(false);
  };

  const handleCreateJobTitle = () => {
    if (!jobName.trim()) {
      toast.error('Anna tehtävänkuvan nimi');
      return;
    }

    addJobTitle({
      name: jobName.trim(),
      level: parseInt(jobLevel) || 50,
      color: jobColor,
    });
    toast.success('Tehtävänkuva luotu onnistuneesti!');
    setShowJobDialog(false);
  };

  const handleEditUser = (user: any) => {
    setEditingUser(user);
    setShowEditDialog(true);
  };

  const handleSaveEdit = (updates: any) => {
    if (editingUser) {
      updateUser(editingUser.id, updates);
      toast.success('Käyttäjä päivitetty!');
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast.success('Kopioitu leikepöydälle!');
  };

  const getExpiryText = (expiresAt?: Date) => {
    if (!expiresAt) return 'Ei vanhene';
    const now = new Date();
    const diff = new Date(expiresAt).getTime() - now.getTime();
    
    if (diff < 0) return 'Vanhentunut';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));
    
    if (days > 30) return `${Math.floor(days / 30)} kk`;
    if (days > 0) return `${days} pv`;
    if (hours > 0) return `${hours} h`;
    return `${minutes} min`;
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'available': return { label: 'Tavoitettavissa', color: 'bg-green-100 text-green-700' };
      case 'busy': return { label: 'Varattu', color: 'bg-red-100 text-red-700' };
      case 'break': return { label: 'Tauolla', color: 'bg-yellow-100 text-yellow-700' };
      case 'lunch': return { label: 'Lounaalla', color: 'bg-orange-100 text-orange-700' };
      case 'meeting': return { label: 'Kokouksessa', color: 'bg-purple-100 text-purple-700' };
      case 'offduty': return { label: 'Ei töissä', color: 'bg-gray-100 text-gray-700' };
      default: return { label: 'Tavoitettavissa', color: 'bg-green-100 text-green-700' };
    }
  };

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient ? `${patient.firstName} ${patient.lastName}` : 'Tuntematon potilas';
  };

  // Filter staff users (not patients)
  const staffUsers = users.filter(u => !u.isPatient);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Käyttäjähallinta</h2>
          <p className="text-gray-500">Luo ja hallitse henkilökunta- ja potilastunnuksia</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowJobDialog(true)}>
            <Briefcase className="w-4 h-4 mr-2" />
            Tehtävänkuva
          </Button>
          <Button variant="outline" onClick={() => setShowPatientDialog(true)}>
            <UserCircle className="w-4 h-4 mr-2" />
            Potilastunnus
          </Button>
          <Button onClick={() => setShowStaffDialog(true)} className="bg-gradient-to-r from-[#0066b3] to-[#00a8b3]">
            <Plus className="w-4 h-4 mr-2" />
            Henkilökunta
          </Button>
        </div>
      </div>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <p className="text-sm text-blue-800 font-medium">Tietoa käyttäjähallinnasta</p>
              <p className="text-sm text-blue-600 mt-1">
                <strong>Henkilökuntatunnukset:</strong> Väliaikaiset tunnukset työntekijöille.<br/>
                <strong>Potilastunnukset:</strong> Liitetään olemassa olevaan potilasprofiiliin.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="staff" className="flex items-center gap-1">
            <Stethoscope className="w-4 h-4" />
            Henkilökunta ({staffUsers.length})
          </TabsTrigger>
          <TabsTrigger value="patients" className="flex items-center gap-1">
            <UserCircle className="w-4 h-4" />
            Potilaat ({patientAccounts.length})
          </TabsTrigger>
          <TabsTrigger value="jobs" className="flex items-center gap-1">
            <Briefcase className="w-4 h-4" />
            Tehtävänkuvat ({jobTitles.length})
          </TabsTrigger>
        </TabsList>

        {/* Staff Users Tab */}
        <TabsContent value="staff" className="mt-4">
          {staffUsers.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Stethoscope className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500 text-center">Ei henkilökuntatunnuksia</p>
                <p className="text-sm text-gray-400 text-center mt-1">Luo uusi tunnus yllä olevasta napista</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {staffUsers.map((user) => {
                const job = jobTitles.find(j => j.id === user.jobTitleId);
                const supervisor = staffUsers.find(u => u.id === user.supervisorId);
                const statusBadge = getStatusBadge(user.status);
                
                return (
                  <Card key={user.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge 
                              variant="secondary" 
                              style={{ 
                                backgroundColor: job?.color || '#0066b3', 
                                color: 'white' 
                              }}
                            >
                              {job?.name || user.role}
                            </Badge>
                            <Badge className={statusBadge.color}>
                              {user.status === 'break' && <Coffee className="w-3 h-3 mr-1" />}
                              {statusBadge.label}
                            </Badge>
                            <span className="text-xs text-gray-400 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {getExpiryText(user.expiresAt)}
                            </span>
                          </div>
                          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                            <User className="w-4 h-4 text-gray-400" />
                            {user.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <p className="text-sm text-gray-500">Tunnus: <code className="bg-gray-100 px-1 rounded">{user.username}</code></p>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-5 w-5"
                              onClick={() => copyToClipboard(user.username, `user-${user.id}`)}
                            >
                              {copiedId === `user-${user.id}` ? (
                                <Check className="w-3 h-3 text-green-500" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </Button>
                          </div>
                          {user.location && (
                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {user.location}
                            </p>
                          )}
                          {supervisor && (
                            <p className="text-xs text-gray-400 mt-1">
                              Esihenkilö: {supervisor.name}
                            </p>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEditUser(user)}
                            title="Muokkaa"
                          >
                            <Edit3 className="w-4 h-4 text-blue-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              if (confirm('Haluatko varmasti poistaa tämän käyttäjän?')) {
                                deleteUser(user.id);
                                toast.success('Käyttäjä poistettu');
                              }
                            }}
                            className="text-red-500 hover:text-red-700"
                            title="Poista käyttäjä"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* Patient Accounts Tab */}
        <TabsContent value="patients" className="mt-4">
          {patientAccounts.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <UserCircle className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500 text-center">Ei potilastunnuksia</p>
                <p className="text-sm text-gray-400 text-center mt-1">Luo potilaalle kirjautumistunnus</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {patientAccounts.map((account) => (
                <Card key={account.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="bg-green-100 text-green-700">
                            <UserCircle className="w-3 h-3 mr-1" />
                            Potilas
                          </Badge>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {getExpiryText(account.expiresAt)}
                          </span>
                          {!account.isActive && (
                            <Badge variant="secondary" className="bg-red-100 text-red-700">
                              Passiivinen
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900">
                          {getPatientName(account.patientId)}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-sm text-gray-500">Tunnus: <code className="bg-gray-100 px-1 rounded">{account.username}</code></p>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-5 w-5"
                            onClick={() => copyToClipboard(account.username, `pat-${account.id}`)}
                          >
                            {copiedId === `pat-${account.id}` ? (
                              <Check className="w-3 h-3 text-green-500" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </Button>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {account.canViewRecords && <Badge variant="outline" className="text-xs">Tiedot</Badge>}
                          {account.canViewPrescriptions && <Badge variant="outline" className="text-xs">Reseptit</Badge>}
                          {account.canViewLabResults && <Badge variant="outline" className="text-xs">Labra</Badge>}
                          {account.canViewAppointments && <Badge variant="outline" className="text-xs">Ajat</Badge>}
                          {account.canSendMessages && <Badge variant="outline" className="text-xs">Viestit</Badge>}
                          {account.canSubmitFeedback && <Badge variant="outline" className="text-xs">Palaute</Badge>}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          if (confirm('Haluatko varmasti poistaa tämän potilastunnuksen?')) {
                            deletePatientAccount(account.id);
                            toast.success('Potilastunnus poistettu');
                          }
                        }}
                        className="text-red-500 hover:text-red-700"
                        title="Poista tunnus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Job Titles Tab */}
        <TabsContent value="jobs" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {jobTitles.map((job) => (
              <Card key={job.id}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold"
                      style={{ backgroundColor: job.color }}
                    >
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{job.name}</h3>
                      <p className="text-xs text-gray-500">Taso: {job.level}</p>
                    </div>
                    {!['jyl', 'erikoislaakari', 'laakari', 'ensihoitaja', 'hoitaja'].includes(job.id) && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                          if (confirm('Haluatko varmasti poistaa tämän tehtävänkuvan?')) {
                            deleteJobTitle(job.id);
                            toast.success('Tehtävänkuva poistettu');
                          }
                        }}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Staff Modal */}
      <SimpleModal
        isOpen={showStaffDialog}
        onClose={() => setShowStaffDialog(false)}
        title="Luo henkilökuntatunnus"
      >
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Koko nimi *</Label>
            <Input 
              value={staffName}
              onChange={(e) => setStaffName(e.target.value)}
              placeholder="Esim. Tohtori Virtanen"
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Käyttäjätunnus *</Label>
            <Input 
              value={staffUsername}
              onChange={(e) => setStaffUsername(e.target.value)}
              placeholder="Esim. tohtori.virtanen"
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Tehtävänkuva</Label>
            <Select value={staffJobTitleId} onValueChange={setStaffJobTitleId}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Valitse tehtävänkuva..." />
              </SelectTrigger>
              <SelectContent>
                {jobTitles.map((job) => (
                  <SelectItem key={job.id} value={job.id}>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: job.color }} />
                      {job.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">Rooli</Label>
            <Select value={staffRole} onValueChange={(v) => setStaffRole(v as UserRole)}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="LÄÄKÄRI">Lääkäri</SelectItem>
                <SelectItem value="ERIKOISLÄÄKÄRI">Erikoislääkäri</SelectItem>
                <SelectItem value="HOITAJA">Hoitaja</SelectItem>
                <SelectItem value="ENSIHOITAJA">Ensihoitaja</SelectItem>
                <SelectItem value="JYL">Johtava ylilääkäri</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">Esihenkilö</Label>
            <Select value={staffSupervisorId} onValueChange={setStaffSupervisorId}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Valitse esihenkilö..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Ei esihenkilöä</SelectItem>
                {staffUsers.filter(u => u.role === 'JYL' || u.role === 'ERIKOISLÄÄKÄRI').map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.name} ({u.jobTitle || u.role})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-sm font-medium">Sijainti</Label>
            <Input 
              value={staffLocation}
              onChange={(e) => setStaffLocation(e.target.value)}
              placeholder="Esim. Meilahti, osasto 3"
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Salasana *</Label>
            <div className="flex gap-2 mt-1">
              <Input 
                value={staffPassword}
                onChange={(e) => setStaffPassword(e.target.value)}
                placeholder="Salasana"
                type="text"
                className="flex-1"
              />
              <Button 
                variant="outline" 
                onClick={() => setStaffPassword(generatePassword())}
                type="button"
              >
                Arvo
              </Button>
            </div>
          </div>
          <div>
            <Label className="text-sm font-medium">Voimassaolo (päivää)</Label>
            <Input 
              type="number"
              value={staffExpiryDays}
              onChange={(e) => setStaffExpiryDays(e.target.value)}
              min="1"
              className="mt-1"
            />
          </div>
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowStaffDialog(false)} className="flex-1">
              Peruuta
            </Button>
            <Button 
              onClick={handleCreateStaff}
              disabled={!staffName.trim() || !staffUsername.trim() || !staffPassword.trim()}
              className="flex-1 bg-gradient-to-r from-[#0066b3] to-[#00a8b3]"
            >
              <Save className="w-4 h-4 mr-2" />
              Luo tunnus
            </Button>
          </div>
        </div>
      </SimpleModal>

      {/* Create Patient Account Modal */}
      <SimpleModal
        isOpen={showPatientDialog}
        onClose={() => setShowPatientDialog(false)}
        title="Luo potilastunnus"
      >
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Valitse potilas *</Label>
            <Select value={selectedPatientId} onValueChange={setSelectedPatientId}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Valitse potilas rekisteristä..." />
              </SelectTrigger>
              <SelectContent>
                {patients.map((patient) => (
                  <SelectItem key={patient.id} value={patient.id}>
                    {patient.firstName} {patient.lastName} (s. {format(new Date(patient.birthDate), 'dd.MM.yyyy')})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {patients.length === 0 && (
              <p className="text-sm text-amber-600 mt-2">
                Ei potilaita rekisterissä. Lisää potilas ensin Potilasrekisteriin.
              </p>
            )}
          </div>

          <div>
            <Label className="text-sm font-medium">Käyttäjätunnus *</Label>
            <Input 
              value={patientUsername}
              onChange={(e) => setPatientUsername(e.target.value)}
              placeholder="Esim. matti.meikalainen"
              className="mt-1"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Salasana *</Label>
            <div className="flex gap-2 mt-1">
              <Input 
                value={patientPassword}
                onChange={(e) => setPatientPassword(e.target.value)}
                placeholder="Salasana"
                type="text"
                className="flex-1"
              />
              <Button 
                variant="outline" 
                onClick={() => setPatientPassword(generatePassword())}
                type="button"
              >
                Arvo
              </Button>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">Voimassaolo (kuukautta)</Label>
            <Input 
              type="number"
              value={patientExpiryMonths}
              onChange={(e) => setPatientExpiryMonths(e.target.value)}
              min="1"
              className="mt-1"
            />
          </div>

          <div>
            <Label className="text-sm font-medium mb-2 block">Käyttöoikeudet</Label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={patientPermissions.canViewRecords}
                  onCheckedChange={(c) => setPatientPermissions(p => ({ ...p, canViewRecords: !!c }))}
                />
                <span className="text-sm">Näytä potilastiedot</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={patientPermissions.canViewPrescriptions}
                  onCheckedChange={(c) => setPatientPermissions(p => ({ ...p, canViewPrescriptions: !!c }))}
                />
                <span className="text-sm">Näytä reseptit</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={patientPermissions.canViewLabResults}
                  onCheckedChange={(c) => setPatientPermissions(p => ({ ...p, canViewLabResults: !!c }))}
                />
                <span className="text-sm">Näytä laboratoriotulokset</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={patientPermissions.canViewAppointments}
                  onCheckedChange={(c) => setPatientPermissions(p => ({ ...p, canViewAppointments: !!c }))}
                />
                <span className="text-sm">Näytä ajat</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={patientPermissions.canSendMessages}
                  onCheckedChange={(c) => setPatientPermissions(p => ({ ...p, canSendMessages: !!c }))}
                />
                <span className="text-sm">Salli viestien lähetys</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  checked={patientPermissions.canSubmitFeedback}
                  onCheckedChange={(c) => setPatientPermissions(p => ({ ...p, canSubmitFeedback: !!c }))}
                />
                <span className="text-sm">Salli palautteen lähetys</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowPatientDialog(false)} className="flex-1">
              Peruuta
            </Button>
            <Button 
              onClick={handleCreatePatientAccount}
              disabled={!selectedPatientId || !patientUsername.trim() || !patientPassword.trim()}
              className="flex-1 bg-gradient-to-r from-green-600 to-green-500"
            >
              <Save className="w-4 h-4 mr-2" />
              Luo potilastunnus
            </Button>
          </div>
        </div>
      </SimpleModal>

      {/* Create Job Title Modal */}
      <SimpleModal
        isOpen={showJobDialog}
        onClose={() => setShowJobDialog(false)}
        title="Uusi tehtävänkuva"
      >
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Nimi *</Label>
            <Input 
              value={jobName}
              onChange={(e) => setJobName(e.target.value)}
              placeholder="Esim. Sairaanhoitaja"
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Taso (1-100)</Label>
            <Input 
              type="number"
              value={jobLevel}
              onChange={(e) => setJobLevel(e.target.value)}
              min="1"
              max="100"
              className="mt-1"
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Väri</Label>
            <div className="flex gap-2 mt-1">
              <Input 
                type="color"
                value={jobColor}
                onChange={(e) => setJobColor(e.target.value)}
                className="w-16 h-10 p-1"
              />
              <Input 
                value={jobColor}
                onChange={(e) => setJobColor(e.target.value)}
                placeholder="#0066b3"
                className="flex-1"
              />
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowJobDialog(false)} className="flex-1">
              Peruuta
            </Button>
            <Button 
              onClick={handleCreateJobTitle}
              disabled={!jobName.trim()}
              className="flex-1 bg-gradient-to-r from-[#0066b3] to-[#00a8b3]"
            >
              <Save className="w-4 h-4 mr-2" />
              Luo tehtävänkuva
            </Button>
          </div>
        </div>
      </SimpleModal>

      {/* Edit User Modal */}
      <StaffEditModal
        isOpen={showEditDialog}
        onClose={() => setShowEditDialog(false)}
        user={editingUser}
        onSave={handleSaveEdit}
        jobTitles={jobTitles}
        staffUsers={staffUsers}
      />
    </div>
  );
}
