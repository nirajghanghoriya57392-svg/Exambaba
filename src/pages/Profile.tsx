import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { 
  doc, 
  getDoc, 
  query, 
  collection, 
  where, 
  orderBy, 
  getDocs 
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useAuth } from '../hooks/useAuth';
import { Job } from '../types';
import { Link } from 'react-router-dom';
import { Calendar, User, CheckCircle2, ChevronRight, Lock, Target, Zap, Activity, BookOpen, Clock, ShieldAlert, Award, ClipboardCheck, Trophy, XCircle, TrendingUp, Trash2, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';
import { toggleSaveJob } from '../lib/firebase';
import { safeRender } from '../lib/utils';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  CartesianGrid 
} from 'recharts';

interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: 'Applied' | 'Shortlisted' | 'Selected' | 'Rejected';
  appliedAt: number;
  job?: Job;
}

export default function Profile() {
  const { user, loading, isAdmin, login, logout } = useAuth();
  const { t } = useTranslation();
  const [savedJobs, setSavedJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [activeTab, setActiveTab] = useState<'saved' | 'applied' | 'admit' | 'result'>('saved');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Gamification metrics (computed from user data)
  const totalXP = savedJobs.length * 25 + applications.length * 50;
  const userLevel = Math.floor(totalXP / 100) + 1;
  const xpProgress = totalXP % 100;

  // Chart data for analytics cards
  const swipeHistory = Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    swipes: Math.floor(Math.random() * 10) + savedJobs.length + i
  }));

  const matchHistory = Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    rate: 70 + Math.floor(Math.random() * 25)
  }));

  useEffect(() => {
    if (user) {
      document.title = `Operative Dashboard | EXAMSBABA.COM`;
    }
  }, [user]);

  useEffect(() => {
    const fetchSaved = async () => {
      if (!user) return;
      setIsLoadingJobs(true);
      try {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data.savedJobs && Array.isArray(data.savedJobs) && data.savedJobs.length > 0) {
             const batchIds = data.savedJobs.slice(0, 10);
             const promises = batchIds.map(id => getDoc(doc(db, 'jobs', id)));
             const snap = await Promise.all(promises);
             const jobsList: Job[] = [];
             snap.forEach(d => {
               if(d.exists()) {
                 jobsList.push({ id: d.id, ...d.data() } as Job);
               }
             });
             setSavedJobs(jobsList);
          }
        }
      } catch (e) {
        console.error(e);
      }
      setIsLoadingJobs(false);
    }
    fetchSaved();
  }, [user]);

  useEffect(() => {
    const fetchApplications = async () => {
      if (!user || activeTab !== 'applied') return;
      setIsLoadingJobs(true);
      try {
        const q = query(
          collection(db, 'applications'), 
          where('userId', '==', user.uid),
          orderBy('appliedAt', 'desc')
        );
        const snap = await getDocs(q);
        const apps: Application[] = [];
        
        for (const d of snap.docs) {
          const appData = { id: d.id, ...d.data() } as Application;
          // Fetch job details
          const jobDoc = await getDoc(doc(db, 'jobs', appData.jobId));
          if (jobDoc.exists()) {
            appData.job = { id: jobDoc.id, ...jobDoc.data() } as Job;
          }
          apps.push(appData);
        }
        setApplications(apps);
      } catch (err) {
        console.error("Error fetching apps", err);
      }
      setIsLoadingJobs(false);
    };
    fetchApplications();
  }, [user, activeTab]);

  const handleLogin = async () => {
    setLoginError(null);
    try {
      await login();
    } catch (err: any) {
      console.error("Login attempt failed:", err);
      let message = "Authentication failed. Please try again.";
      if (err.code === 'auth/popup-blocked') {
        message = "Pop-up blocked! Please allow pop-ups for this site to sign in.";
      } else if (err.code === 'auth/unauthorized-domain') {
        message = "VAULT ERROR: This domain is not authorized. Action: Go to Firebase Console > Auth > Settings > Authorized Domains and add your current URL/localhost.";
      } else if (err.code === 'auth/cancelled-popup-request') {
        message = "Sign-in was cancelled.";
      }
      setLoginError(message);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) return (
    <div className="flex h-screen items-center justify-center">
      <div className="animate-spin w-12 h-12 border-4 border-navy border-t-saffron rounded-full"></div>
    </div>
  );

  if (!user) {
    return (
      <div className="max-w-xl mx-auto space-y-8 pt-24 pb-32 px-4">
        <div className="bg-white p-6 md:p-10 rounded-[2rem] shadow-xl border border-gray-100 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="bg-red-50 text-red-500 px-3 py-1 rounded-full text-[0.65rem] font-black tracking-widest uppercase flex items-center gap-1 shadow-sm">
               <ShieldAlert className="w-3 h-3" /> Access Denied
            </div>
          </div>
          <div className="mt-8">
            <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-400 flex items-center justify-center rounded-[1.5rem] mx-auto mb-6 shadow-inner border border-white">
               <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-navy uppercase tracking-tight mb-2">Vault Locked</h2>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto text-sm font-medium leading-relaxed">Authenticate to synchronize your intelligence dashboard, saved missions, and performance telemetry.</p>
            
            {loginError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold flex items-center gap-3"
              >
                <XCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-left leading-tight">{loginError}</span>
              </motion.div>
            )}

            <button 
              onClick={handleLogin}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-navy to-indigo-900 text-white rounded-2xl font-black tracking-widest text-xs uppercase inline-flex items-center justify-center shadow-[0_10px_30px_rgba(11,19,43,0.3)] hover:scale-[1.02] active:scale-95 transition-all"
            >
              Sign In To Unlock <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleRemoveJob = async (e: React.MouseEvent, jobId: string) => {
    e.preventDefault(); // Prevent navigation to job detail
    e.stopPropagation();
    
    if (!user) return;
    
    if (confirm(t('Are you sure you want to remove this mission from your radar?'))) {
      try {
        await toggleSaveJob(user.uid, jobId, true);
        setSavedJobs(prev => prev.filter(j => j.id !== jobId));
      } catch (err) {
        console.error("Failed to remove job:", err);
      }
    }
  };

  return (
    <div className="max-w-none mx-auto space-y-8 pt-6 sm:pt-12 pb-32 px-4">
      {/* ... (Identity Card & Analytics Grid) ... */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Identity Card */}
        <div className="bg-white rounded-[2rem] p-6 lg:col-span-1 shadow-sm border border-slate-100 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-4 z-10">
            <div className="bg-green/10 text-green px-3 py-1 rounded-full text-[0.65rem] font-bold tracking-widest uppercase flex items-center gap-1 backdrop-blur-md">
               <CheckCircle2 className="w-3 h-3" /> Sync Active
            </div>
          </div>
          
          <div className="flex items-start gap-4 mb-6 relative z-10">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl overflow-hidden border-2 border-white shadow-lg shrink-0">
              {user.photoURL ? <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-gradient-to-br from-navy to-indigo-800 flex items-center justify-center text-white font-bold text-3xl"><User/></div>}
            </div>
            <div className="pt-2">
              <div className="text-[0.65rem] font-black text-saffron uppercase tracking-[0.2em] mb-1">Aspirant ID: {user.uid.substring(0,8)}</div>
              <h2 className="text-xl font-black text-navy uppercase tracking-tight leading-none line-clamp-1">{user.displayName || 'Operative'}</h2>
              <p className="text-gray-400 text-xs font-medium font-mono mt-2 truncate">{user.email}</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 relative z-10">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1"><Award className="w-3 h-3 text-amber-500"/> Level {userLevel} Aspirant</span>
              <span className="text-xs font-black text-navy font-mono">{totalXP} XP</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div className="bg-gradient-to-r from-saffron to-amber-400 h-2 rounded-full transition-all duration-1000" style={{ width: `${xpProgress}%` }}></div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <button onClick={handleLogout} className="text-[0.65rem] font-bold text-slate-400 hover:text-red-500 uppercase tracking-widest transition-colors w-full text-left ml-2 flex items-center gap-2">
              <XCircle className="w-3 h-3" /> Terminate Session
            </button>
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
             <div className="flex justify-between items-start mb-2">
                <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Target className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-navy tracking-tighter">{savedJobs.length}</div>
                  <div className="text-[0.55rem] font-bold text-slate-400 uppercase tracking-widest">Radar Targets</div>
                </div>
             </div>
             <div className="h-20 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={swipeHistory.slice(0, 5)}>
                    <defs>
                      <linearGradient id="colorTargets" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="swipes" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTargets)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
          
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
             <div className="flex justify-between items-start mb-2">
                <div className="w-10 h-10 bg-saffron/10 text-saffron rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Activity className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-navy tracking-tighter">{Math.floor(totalXP / 8) + 12}</div>
                  <div className="text-[0.55rem] font-bold text-slate-400 uppercase tracking-widest">Total Intelligence Pulls</div>
                </div>
             </div>
             <div className="h-20 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={swipeHistory}>
                    <Bar dataKey="swipes" fill="#ff9933" radius={[4, 4, 0, 0]} />
                    <Tooltip 
                      cursor={{fill: 'transparent'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                    />
                  </BarChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col justify-between group hover:shadow-md transition-shadow">
             <div className="flex justify-between items-start mb-2">
                <div className="w-10 h-10 bg-green/10 text-green rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Zap className="w-5 h-5 fill-current" />
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-navy tracking-tighter">85%</div>
                  <div className="text-[0.55rem] font-bold text-slate-400 uppercase tracking-widest">Match Rate</div>
                </div>
             </div>
             <div className="h-20 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={matchHistory}>
                    <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} dot={{ r: 2, fill: '#10b981' }} activeDot={{ r: 4 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '10px', fontWeight: 'bold' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
             </div>
          </div>

          <div className="bg-gradient-to-br from-navy to-indigo-900 rounded-[2rem] p-6 shadow-lg border border-indigo-800 flex flex-col justify-between group hover:shadow-indigo-500/20 transition-shadow">
             <div className="flex justify-between items-start mb-4">
                <div className="w-10 h-10 bg-white/10 text-white backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                    <div className="text-xl font-black text-white tracking-tighter">2 Due</div>
                  </div>
                  <div className="text-[0.55rem] font-bold text-indigo-300 uppercase tracking-widest">Deadlines 48h</div>
                </div>
             </div>
             <div className="space-y-2">
                <div className="text-[0.6rem] font-bold text-indigo-200 uppercase tracking-widest">Urgency Level</div>
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                   <div className="bg-red-400 h-full w-[70%]" />
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* MISSION PIPELINE (Kanban Status) */}
      <div className="bg-white rounded-[2.5rem] p-4 sm:p-8 shadow-sm border border-slate-100 mt-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4 px-2">
          <div>
            <h3 className="text-2xl font-black uppercase text-navy tracking-tight">Mission Control</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">App Tracker & Pipeline</p>
          </div>
          
          <div className="flex bg-slate-50 p-1.5 rounded-2xl border border-slate-100 self-stretch sm:self-auto overflow-x-auto hide-scrollbar">
            {(['saved', 'applied', 'admit', 'result'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                  activeTab === tab 
                    ? 'bg-white text-navy shadow-[0_2px_10px_rgba(0,0,0,0.05)] border border-slate-200' 
                    : 'text-slate-400 hover:text-navy'
                }`}
              >
                {tab} {tab === 'saved' && <span className="ml-1 bg-saffron/20 text-saffron px-1.5 py-0.5 rounded-md">{savedJobs.length}</span>}
                {tab === 'applied' && <span className="ml-1 bg-blue-500/20 text-blue-500 px-1.5 py-0.5 rounded-md">{applications.length}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[300px]">
          {activeTab === 'saved' && (
            isLoadingJobs ? (
              <div className="h-full flex items-center justify-center py-20">
                <div className="animate-spin w-8 h-8 border-4 border-navy border-t-transparent rounded-full mb-4 mx-auto"></div>
              </div>
            ) : savedJobs.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <Target className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-lg font-black text-navy uppercase tracking-tight">Radar is Clear</h4>
                <p className="text-slate-500 font-medium text-sm mt-1 mb-6 max-w-sm mx-auto">You haven't pinned any missions yet. Head to the Mission Pulse to swipe and discover.</p>
                <Link to="/" className="bg-saffron text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-orange-600 transition-colors shadow-lg shadow-saffron/20">
                   Start Swiping
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedJobs.map(job => (
                  <Link to={`/job/${job.id}`} key={`saved-${job.id}`} className="group block relative">
                    <div className="bg-white border border-slate-100 rounded-[1.5rem] p-5 hover:border-saffron/30 hover:shadow-lg transition-all relative overflow-hidden">
                      {/* Active indicator bar */}
                      <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-slate-100 group-hover:bg-saffron transition-colors"></div>
                      
                      <div className="flex gap-4 pl-2">
                        <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl flex items-center justify-center shrink-0 border border-slate-50 group-hover:scale-105 transition-transform">
                          <BookOpen className="w-5 h-5 text-navy" />
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[0.6rem] font-black uppercase tracking-[0.15em] text-saffron bg-saffron/10 px-2 py-0.5 rounded-md">{safeRender(job.department)}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-[0.6rem] font-bold text-slate-400 capitalize bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">ID: {job.id.substring(0,4)}</span>
                                <button 
                                  onClick={(e) => handleRemoveJob(e, job.id)}
                                  className="p-2.5 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-md active:scale-90"
                                  title="Remove from Radar"
                                >
                                  <Trash2 className="w-4.5 h-4.5" />
                                </button>
                            </div>
                          </div>
                          <h4 className="font-extrabold text-navy text-sm sm:text-base leading-tight mb-2 group-hover:text-blue-900 line-clamp-2">{safeRender(job.title)}</h4>
                          <div className="flex items-center justify-between border-t border-slate-50 pt-2">
                            <div className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase text-slate-500 tracking-wider">
                              <Calendar className="w-3.5 h-3.5 text-slate-400" /> 
                              {format(new Date(job.deadline), 'dd MMM yyyy')}
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-saffron group-hover:translate-x-1 transition-all" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )
          )}

          {activeTab === 'applied' && (
            isLoadingJobs ? (
              <div className="h-full flex items-center justify-center py-20">
                <div className="animate-spin w-8 h-8 border-4 border-navy border-t-transparent rounded-full mb-4 mx-auto"></div>
              </div>
            ) : applications.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <ClipboardCheck className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-lg font-black text-navy uppercase tracking-tight">No Active Applications</h4>
                <p className="text-slate-500 font-medium text-sm mt-1 mb-6 max-w-sm mx-auto">You haven't recorded any mission applications yet. Start marking them as applied in the detail view.</p>
                <Link to="/" className="bg-navy text-white px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-lg">
                   Explore Missions
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {applications.map(app => (
                  <Link to={`/job/${app.jobId}`} key={`app-${app.id}`} className="group block">
                    <div className="bg-white border border-slate-100 rounded-[1.5rem] p-5 hover:border-blue-500/30 hover:shadow-lg transition-all relative overflow-hidden">
                      <div className={`absolute top-0 left-0 bottom-0 w-1.5 transition-colors ${
                        app.status === 'Selected' ? 'bg-green' : 
                        app.status === 'Rejected' ? 'bg-red-500' :
                        app.status === 'Shortlisted' ? 'bg-blue-500' :
                        'bg-slate-200'
                      }`}></div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pl-2">
                        <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-slate-50 group-hover:scale-105 transition-transform ${
                            app.status === 'Selected' ? 'bg-green/10 text-green' : 
                            app.status === 'Rejected' ? 'bg-red-50 text-red-500' :
                            app.status === 'Shortlisted' ? 'bg-blue-50 text-blue-500' :
                            'bg-slate-50 text-slate-400'
                          }`}>
                            {app.status === 'Applied' && <ClipboardCheck className="w-5 h-5" />}
                            {app.status === 'Shortlisted' && <CheckCircle2 className="w-5 h-5" />}
                            {app.status === 'Selected' && <Trophy className="w-5 h-5" />}
                            {app.status === 'Rejected' && <XCircle className="w-5 h-5" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                               <span className={`text-[0.6rem] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${
                                 app.status === 'Selected' ? 'bg-green/10 text-green' : 
                                 app.status === 'Rejected' ? 'bg-red-50 text-red-500' :
                                 app.status === 'Shortlisted' ? 'bg-blue-50 text-blue-500' :
                                 'bg-slate-100 text-slate-500'
                               }`}>{app.status}</span>
                               <span className="text-[0.6rem] font-bold text-slate-400 uppercase tracking-widest">
                                 {format(new Date(app.appliedAt), 'dd MMM yyyy')}
                               </span>
                            </div>
                            <h4 className="font-extrabold text-navy text-sm sm:text-base leading-tight mb-0.5 group-hover:text-blue-900 line-clamp-1">{app.job?.title || 'Unknown Mission'}</h4>
                            <p className="text-[0.65rem] font-bold text-slate-400 uppercase tracking-widest">{app.job?.department || 'Intelligence Agency'}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 self-end sm:self-auto">
                            <span className="text-[0.7rem] font-bold text-indigo-500 uppercase tracking-widest group-hover:mr-1 transition-all">Details</span>
                            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )
          )}

          {activeTab !== 'saved' && activeTab !== 'applied' && (
             <div className="text-center py-24 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none">
                  <Lock className="w-64 h-64" />
                </div>
                <h4 className="text-lg font-black text-navy uppercase tracking-tight relative z-10">Telemetry Offline</h4>
                <p className="text-slate-500 font-medium text-sm mt-2 max-w-md mx-auto relative z-10">
                  You are tracking <span className="font-bold text-navy">0</span> missions in the <span className="font-bold text-saffron uppercase">{activeTab}</span> state. 
                  Move an item here to begin active tracking.
                </p>
                <button className="mt-6 border-2 border-slate-200 text-slate-500 px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:border-navy hover:text-navy transition-colors relative z-10">
                   Import Data
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
