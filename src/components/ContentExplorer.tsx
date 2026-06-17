import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Job } from '../types';
import { UnifiedPremiumCard } from './UnifiedPremiumCard';
import { SkeletonCard } from './SkeletonCard';
import { Search, Users, MoveRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES, STATES, EDUCATION_LEVELS } from '../constants';
import { useTranslation } from 'react-i18next';

import { DEMO_JOBS } from '../demoData';
import { Helmet } from 'react-helmet-async';
import BabaIntelligence from './BabaIntelligence';


interface Props {
  type: 'vacancy' | 'result' | 'admit' | 'board-result';
  title: string;
}

import { FilterBar } from './FilterBar';

export const ContentExplorer = ({ type, title }: Props) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    location: '',
    education: ''
  });

  useEffect(() => {
    let jobType: string = 'Job';
    if (type === 'result') jobType = 'Result';
    if (type === 'admit') jobType = 'AdmitCard';
    if (type === 'board-result') jobType = 'BoardResult';

    const q = query(collection(db, 'jobs'), where('type', '==', jobType), where('status', '==', 'published'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let fetched: Job[] = [];
      snapshot.forEach(doc => { fetched.push({ id: doc.id, ...doc.data() } as Job); });
      
      // If no live data, inject demo data of the correct type
      if (fetched.length === 0) {
        fetched = DEMO_JOBS.filter(j => j.type === jobType);
      }

      setJobs(fetched.sort((a,b) => b.createdAt - a.createdAt));
      setLoading(false);
    }, (error) => {
      console.error(error);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [type]);

  const filteredJobs = jobs.filter(job => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = !term || (
      job.title.toLowerCase().includes(term) || 
      job.department.toLowerCase().includes(term) ||
      (job.eligibility?.academic && job.eligibility.academic.toLowerCase().includes(term))
    );

    const matchesCategory = !filters.category || job.serviceBucket === filters.category;
    const matchesLocation = !filters.location || (job.jobTier?.stateUT && job.jobTier.stateUT === filters.location);
    const matchesEducation = !filters.education || (
      (job.eligibility?.academic && job.eligibility.academic.toLowerCase().includes(filters.education.toLowerCase())) ||
      (job.eligibility?.education?.some(e => e.degree === filters.education)) ||
      (job.eligibility?.qualification?.includes(filters.education))
    );

    return matchesSearch && matchesCategory && matchesLocation && matchesEducation;
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20 px-4 flex justify-center">
      <Helmet>
        <title>{`${title} | EXAMSBABA.COM`}</title>
        <meta name="description" content={`Explore the latest ${title.toLowerCase()} updates on EXAMSBABA.COM. Stay informed with 100% verified administrative intelligence and recruitment updates.`} />
        <link rel="canonical" href={`https://examsbaba.com/all-${type}s`} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "name": title,
            "description": `Comprehensive list of ${title.toLowerCase()} from EXAMSBABA.COM`,
            "url": `https://examsbaba.com/all-${type}s`,
            "mainEntity": {
              "@type": "ItemList",
              "itemListElement": filteredJobs.slice(0, 10).map((job, index) => ({
                "@type": "ListItem",
                "position": index + 1,
                "url": `https://examsbaba.com/job/${job.slug || job.id}`,
                "name": job.title
              }))
            }
          })}
        </script>
      </Helmet>
      <div className="w-full max-w-none space-y-8">
        {/* Header Area */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <button onClick={() => navigate(-1)} className="flex items-center text-navy/50 font-black text-[0.65rem] uppercase tracking-[0.2em] mb-2 hover:text-navy transition-colors">
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
            </button>
            <h1 className="text-4xl font-black text-navy uppercase tracking-tighter">{title}</h1>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Found {filteredJobs.length} Live Mission Units</p>
          </div>
          <button 
            onClick={() => navigate(`/mission-pulse?type=${type}`)}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-full font-black text-[0.65rem] uppercase tracking-widest shadow-xl hover:scale-105 active:scale-95 transition-all group"
          >
            <Search className="w-4 h-4 text-saffron group-hover:rotate-12 transition-transform" /> 
            Mission Sweep
          </button>
        </div>

        {/* Improved Advanced Filter Bar */}
        <FilterBar 
          filters={filters} 
          setFilters={setFilters} 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />

        {/* Results Grid */}
        {loading ? (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    {[1, 2, 3, 4].map((i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
) : (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                    <UnifiedPremiumCard 
                        key={job.id} 
                        job={job} 
                        type={type} 
                        onAction={() => navigate(`/job/${job.slug || job.id}`)} 
                    />
                ))
            ) : (
               <div className="text-center py-32 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100">
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">No matching mission files detected in archives</p>
               </div>
            )}
          </div>
        )}
      </div>

      {/* BABA INTELLIGENCE: FLOATING AGENT */}
      <BabaIntelligence 
        context={{
          type: type === 'admit' ? 'admit-card' : type === 'result' ? 'result' : type === 'board-result' ? 'board' : 'job',
          title: title,
          category: type === 'vacancy' ? 'Administrative' : 'Educational'
        }}
      />
    </div>
  );
};

