import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { useIntelligence } from '../hooks/useIntelligence';
import { db } from '../lib/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Sparkles, ShieldCheck, Database, FileText, Send, AlertCircle, CheckCircle, HelpCircle, ArrowRight, Save, Edit, RefreshCw, Trash2 } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Job } from '../types';

export default function Admin() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const { processIntelligence, isProcessing, progress } = useIntelligence();

  // Input States
  const [textInput, setTextInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{ data: string; mimeType: string } | null>(null);
  const [selectedModel, setSelectedModel] = useState('gemini-2.5-flash');

  // Data States
  const [extractedData, setExtractedData] = useState<any>(null);
  const [editableJob, setEditableJob] = useState<Partial<Job> | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // CRUD & Management States
  const [activeTab, setActiveTab] = useState<'ingest' | 'manage'>('ingest');
  const [existingJobs, setExistingJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(false);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  // File Upload Handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedFile({
          data: (reader.result as string).split(',')[1],
          mimeType: file.type
        });
      };
      reader.readAsDataURL(file);
    }
  };

  // Process Intelligence
  const handleProcess = async () => {
    setError(null);
    setSaveSuccess(false);
    try {
      const result = await processIntelligence(
        textInput,
        urlInput,
        uploadedFile || undefined,
        selectedModel
      );
      
      if (result) {
        setExtractedData(result);
        const mapped = mapToJob(result);
        setEditableJob(mapped);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to process intelligence.');
    }
  };

  // Map AI Output to Job Interface
  const mapToJob = (aiData: any): Partial<Job> => {
    // Standardize vacancy breakup to markdown table if it's an array
    let vacancyTable = '';
    if (Array.isArray(aiData.vacancyMatrix)) {
      vacancyTable = `| Post Name | Total Seats | Category |\n|---|---|---|\n` +
        aiData.vacancyMatrix.map((v: any) => `| ${v.postName || 'N/A'} | ${v.seats || 0} | ${v.category || 'General'} |`).join('\n');
    }

    return {
      type: 'Job',
      title: aiData.title || '',
      slug: (aiData.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      department: aiData.department || '',
      organization: aiData.org || '',
      notificationNo: aiData.advtNo || '',
      employmentType: 'Permanent',
      serviceBucket: 'Central Government',
      status: 'New',
      metaDescription: aiData.metaDescription || '',
      tags: aiData.seoKeywords || [],
      jobTier: {
        type: aiData.scope === 'National' ? 'Central' : 'State',
        scope: aiData.scope || 'National'
      },
      vacancyMatrix: {
        totalPosts: aiData.totalSeats || 0,
        summaryTable: vacancyTable || aiData.vacancyMatrix || '',
      },
      eligibility: {
        domicileRequired: aiData.domicileRequired && aiData.domicileRequired !== 'None',
        domicileDetails: aiData.domicileRequired,
        localLanguageRequired: aiData.localLanguage && aiData.localLanguage !== 'None',
        localLanguageDetails: aiData.localLanguage,
        education: [{ degree: aiData.eligibility?.education || '' }],
        ageLimit: {
          min: aiData.eligibility?.minAge || 18,
          max: aiData.eligibility?.maxAge || 35,
          asOn: new Date().toISOString().split('T')[0]
        },
        ageRelaxation: aiData.eligibility?.ageRelaxation || ''
      },
      moduleDates: {
        notificationDate: new Date().toISOString().split('T')[0],
        applicationStart: aiData.importantDates?.applyStart || '',
        applicationEnd: aiData.importantDates?.applyLastDate || '',
        examDate: aiData.importantDates?.examDate || ''
      },
      financials: {
        payScale: 'As per norms',
        paymentMethod: aiData.offlineDetails?.isOffline ? 'Offline' : 'Online'
      },
      applicationFeeTable: aiData.applicationFee ? `| Category | Fee |\n|---|---|\n| General | ${aiData.applicationFee.general || 'N/A'} |\n| SC/ST | ${aiData.applicationFee.scSt || 'N/A'} |\n| OBC | ${aiData.applicationFee.obc || 'N/A'} |` : '',
      selectionProcess: {
        selectionType: aiData.selectionEngine?.type || 'Exam',
        mode: Array.isArray(aiData.selectionProcess) ? aiData.selectionProcess.join(', ') : 'Online',
        meritCalculation: aiData.selectionEngine?.meritCalculation || ''
      },
      applyDetails: {
        isOffline: aiData.offlineDetails?.isOffline || false,
        mode: aiData.offlineDetails?.isOffline ? 'Offline' : 'Online',
        recipientName: aiData.offlineDetails?.recipient || '',
        offlineAddress: aiData.offlineDetails?.mailingAddress || '',
        demandDraftDetails: aiData.offlineDetails?.demandDraftDetails || '',
        applyUrl: aiData.officialLinks?.apply || ''
      },
      resources: {
        notificationUrl: aiData.officialLinks?.notification || '',
        officialWebsite: aiData.officialLinks?.officialSite || ''
      },
      editorialContent: aiData.editorialContent || '',
      quickSummary: aiData.quickSummary || '',
      seoKeywords: aiData.seoKeywords || [],
      lsiKeywords: aiData.lsiKeywords || [],
      seoTitle: aiData.seoTitle || '',
      seoH1: aiData.seoH1 || '',
      schemaMarkup: aiData.schemaMarkup || {},
      deadline: aiData.importantDates?.applyLastDate ? new Date(aiData.importantDates.applyLastDate).getTime() : Date.now() + 30*24*60*60*1000,
      createdAt: Date.now(),
      jobLifecycle: {
        status: 'New',
        postingDate: Date.now()
      }
    };
  };

  const fetchJobs = async () => {
    setIsLoadingJobs(true);
    setError(null);
    try {
      const querySnapshot = await getDocs(collection(db, 'jobs'));
      const jobsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as unknown as Job));
      setExistingJobs(jobsData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch jobs.');
    } finally {
      setIsLoadingJobs(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    setIsSaving(true);
    setError(null);
    try {
      await deleteDoc(doc(db, 'jobs', id));
      setSaveSuccess(true);
      fetchJobs();
      if (editingJobId === id) {
        setEditableJob(null);
        setEditingJobId(null);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete job.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: any) => {
    setError(null);
    try {
      const jobRef = doc(db, 'jobs', id);
      await updateDoc(jobRef, { status: newStatus, 'jobLifecycle.status': newStatus });
      fetchJobs();
    } catch (err: any) {
      setError(err.message || 'Failed to update job status.');
    }
  };

  // Save to Firestore
  const handleSave = async () => {
    if (!editableJob) return;
    setIsSaving(true);
    setError(null);
    try {
      // Ensure brand compliance in text before saving
      const compliantJob = {
        ...editableJob,
        seoTitle: editableJob.seoTitle?.includes('EXAMSBABA.COM') ? editableJob.seoTitle : `${editableJob.seoTitle} | EXAMSBABA.COM`,
        editorialContent: editableJob.editorialContent?.replace(/SarkariSelection\.com/gi, 'EXAMSBABA.COM')
      };

      if (editingJobId) {
        const jobRef = doc(db, 'jobs', editingJobId);
        await updateDoc(jobRef, compliantJob as any);
        setSaveSuccess(true);
        if (activeTab === 'manage') {
          fetchJobs();
        }
      } else {
        await addDoc(collection(db, 'jobs'), compliantJob);
        setSaveSuccess(true);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save job to database.');
    } finally {
      setIsSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
        <RefreshCw className="w-12 h-12 animate-spin text-blue-500" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4">
        <div className="bg-slate-800 p-8 rounded-2xl shadow-xl max-w-md text-center border border-red-500/20">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Access Denied</h1>
          <p className="text-slate-400 mb-6">You do not have administrative privileges to access this workspace.</p>
          <p className="text-xs text-slate-500">Logged in as: {user?.email || 'Anonymous'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Admin Intelligence Workspace | EXAMSBABA.COM</title>
      </Helmet>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <ShieldCheck className="w-8 h-8 text-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-blue-400 bg-clip-text text-transparent">
                Intelligence Control Center
              </h1>
              <p className="text-sm text-slate-400 mt-1">EXAMSBABA.COM Universal Master Template Framework</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-slate-300 font-mono">{user?.email}</span>
          </div>
        </div>

        {/* Workspace Selector Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => {
              setActiveTab('ingest');
              setEditingJobId(null);
              setEditableJob(null);
            }}
            className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
              activeTab === 'ingest'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:bg-slate-700'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            Baba AI Ingestion
          </button>
          <button
            onClick={() => {
              setActiveTab('manage');
              fetchJobs();
            }}
            className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
              activeTab === 'manage'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-900/60 text-slate-400 border border-slate-800 hover:bg-slate-700'
            }`}
          >
            <Database className="w-5 h-5" />
            Manage Production Listings
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input & Manage Panel */}
          <div className="lg:col-span-1 space-y-6">
            {activeTab === 'ingest' ? (
              <>
                <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-2xl">
                  <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-200">
                    <FileText className="w-5 h-5 text-blue-400" />
                    Ingest Source Data
                  </h2>

                  <div className="space-y-4">
                    {/* Text Input */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Notification Text
                      </label>
                      <textarea
                        rows={8}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        placeholder="Paste full notification text here..."
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                      />
                    </div>

                    {/* URL Input */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Source URL
                      </label>
                      <input
                        type="text"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                        placeholder="https://example.com/notification.pdf"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                      />
                    </div>

                    {/* File Upload */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        Upload Document (PDF/Image)
                      </label>
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        onChange={handleFileChange}
                        className="w-full text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-800 file:text-slate-200 hover:file:bg-slate-700 file:cursor-pointer bg-slate-950 p-2 rounded-xl border border-slate-800"
                      />
                    </div>

                    {/* Model Selection */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                        AI Selection Engine
                      </label>
                      <select
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                      >
                        <option value="gemini-3-flash">Gemini 3 Flash (Fast & Precise)</option>
                        <option value="gemini-2.5-flash">Gemini 2.5 Flash (Balanced)</option>
                        <option value="openrouter">Gemma 2-9B (Text Specialist)</option>
                      </select>
                    </div>

                    {/* Process Button */}
                    <button
                      onClick={handleProcess}
                      disabled={isProcessing || (!textInput && !urlInput && !uploadedFile)}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      {isProcessing ? (
                        <RefreshCw className="w-5 h-5 animate-spin" />
                      ) : (
                        <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      )}
                      {isProcessing ? 'Processing...' : 'Run Intelligence'}
                    </button>
                  </div>
                </div>

                {/* AI Progress Tracker */}
                {isProcessing && (
                  <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-800">
                    <h3 className="text-sm font-semibold mb-4 text-slate-300">Baba AI Processing Stages</h3>
                    <div className="space-y-3">
                      {Object.entries(progress).map(([stage, val]) => (
                        <div key={stage} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="capitalize text-slate-400">{stage} Engine</span>
                            <span className="text-blue-400 font-mono font-semibold">{val}%</span>
                          </div>
                          <div className="w-full bg-slate-950 h-1 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-blue-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${val}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-2xl">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-slate-200">
                  <Database className="w-5 h-5 text-blue-400" />
                  Active Job Board
                </h2>
                {isLoadingJobs ? (
                  <div className="flex justify-center items-center py-12">
                    <RefreshCw className="w-8 h-8 animate-spin text-blue-500" />
                  </div>
                ) : existingJobs.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 text-sm">
                    No jobs found in database.
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[65vh] overflow-y-auto pr-2 custom-scrollbar">
                    {existingJobs.map((job) => (
                      <div key={job.id} className={`p-4 rounded-xl border transition-all ${editingJobId === job.id ? 'bg-slate-800/80 border-blue-500/50 shadow-md shadow-blue-500/10' : 'bg-slate-950 border-slate-800 hover:border-slate-700'}`}>
                        <div className="flex flex-col space-y-2">
                          <h3 className="font-bold text-slate-200 text-sm line-clamp-1">{job.title}</h3>
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 truncate max-w-[120px]">{job.organization}</span>
                            <select
                              className={`bg-slate-900 border text-xs px-2 py-1 rounded-md font-semibold focus:outline-none ${
                                job.status === 'New' ? 'text-green-400 border-green-500/20' :
                                job.status === 'Active' ? 'text-blue-400 border-blue-500/20' :
                                job.status === 'Closed' ? 'text-red-400 border-red-500/20' :
                                'text-purple-400 border-purple-500/20'
                              }`}
                              value={job.status}
                              onChange={(e) => handleStatusChange(job.id, e.target.value)}
                            >
                              <option value="New">New</option>
                              <option value="Active">Active</option>
                              <option value="Admit Card">Admit Card</option>
                              <option value="Result">Result</option>
                              <option value="Closed">Closed</option>
                              <option value="Coming Soon">Coming Soon</option>
                              <option value="Delayed">Delayed</option>
                            </select>
                          </div>
                          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800/50 mt-1">
                            <button
                              onClick={() => {
                                setEditingJobId(job.id);
                                setEditableJob(job);
                              }}
                              className="p-2 bg-slate-900 hover:bg-slate-800 text-blue-400 hover:text-blue-300 rounded-lg border border-slate-800 transition-colors"
                              title="Edit Job"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(job.id)}
                              className="p-2 bg-slate-900 hover:bg-slate-800 text-red-400 hover:text-red-300 rounded-lg border border-slate-800 transition-colors"
                              title="Delete Job"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Results & Edit Panel */}
          <div className="lg:col-span-2 space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {saveSuccess && (
              <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-xl flex items-center gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">Job successfully pushed to EXAMSBABA.COM database!</span>
              </div>
            )}

            {editableJob ? (
              <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <h2 className="text-lg font-semibold flex items-center gap-2 text-slate-200">
                    <Database className="w-5 h-5 text-indigo-400" />
                    {editingJobId ? 'Update Production Job Parameters' : 'Review & Edit Extracted Schema'}
                  </h2>
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-green-600 hover:bg-green-500 text-white text-sm font-semibold py-2 px-4 rounded-xl shadow-lg flex items-center gap-2 transition-all disabled:opacity-50"
                  >
                    {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {isSaving ? 'Saving...' : (editingJobId ? 'Update Listing' : 'Push to Production')}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Basic Info */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Job Title
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.title}
                      onChange={(e) => setEditableJob({ ...editableJob, title: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Organization
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.organization}
                      onChange={(e) => setEditableJob({ ...editableJob, organization: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Department
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.department}
                      onChange={(e) => setEditableJob({ ...editableJob, department: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Advertisement No.
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.notificationNo}
                      onChange={(e) => setEditableJob({ ...editableJob, notificationNo: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Total Vacancies
                    </label>
                    <input
                      type="number"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.vacancyMatrix?.totalPosts}
                      onChange={(e) => setEditableJob({
                        ...editableJob,
                        vacancyMatrix: { ...editableJob.vacancyMatrix!, totalPosts: parseInt(e.target.value) || 0 }
                      })}
                    />
                  </div>

                  {/* Dates */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Apply Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.moduleDates?.applicationStart}
                      onChange={(e) => setEditableJob({
                        ...editableJob,
                        moduleDates: { ...editableJob.moduleDates!, applicationStart: e.target.value }
                      })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Apply Last Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.moduleDates?.applicationEnd}
                      onChange={(e) => setEditableJob({
                        ...editableJob,
                        moduleDates: { ...editableJob.moduleDates!, applicationEnd: e.target.value },
                        deadline: new Date(e.target.value).getTime()
                      })}
                    />
                  </div>

                  {/* Links */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Apply URL
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.applyDetails?.applyUrl}
                      onChange={(e) => setEditableJob({
                        ...editableJob,
                        applyDetails: { ...editableJob.applyDetails!, applyUrl: e.target.value }
                      })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Notification PDF URL
                    </label>
                    <input
                      type="text"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.resources?.notificationUrl}
                      onChange={(e) => setEditableJob({
                        ...editableJob,
                        resources: { ...editableJob.resources!, notificationUrl: e.target.value }
                      })}
                    />
                  </div>

                  {/* SEO & Meta */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      SEO Meta Description (Max 160 Chars)
                    </label>
                    <input
                      type="text"
                      maxLength={160}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      value={editableJob.metaDescription}
                      onChange={(e) => setEditableJob({ ...editableJob, metaDescription: e.target.value })}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Editorial Content (Markdown Supported)
                    </label>
                    <textarea
                      rows={6}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none resize-none font-mono"
                      value={editableJob.editorialContent}
                      onChange={(e) => setEditableJob({ ...editableJob, editorialContent: e.target.value })}
                    />
                  </div>

                  {/* Vacancy Matrix Markdown */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Vacancy Breakdown (Markdown Table)
                    </label>
                    <textarea
                      rows={4}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:border-blue-500 focus:outline-none resize-none font-mono"
                      value={editableJob.vacancyMatrix?.summaryTable}
                      onChange={(e) => setEditableJob({
                        ...editableJob,
                        vacancyMatrix: { ...editableJob.vacancyMatrix!, summaryTable: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/40 border border-slate-800/50 rounded-2xl p-12 text-center backdrop-blur-xl">
                <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-400">Awaiting Data Ingestion</h3>
                <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2">
                  Provide text, a URL, or upload a document on the left, then run the Selection Engine to see results here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
