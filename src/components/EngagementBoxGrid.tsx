import { Clock, Users, Activity, Lock, Briefcase, IndianRupee, Calendar, Award, AlertCircle, FileText, Sparkles, ClipboardCheck, PenTool, ChevronRight, ExternalLink } from 'lucide-react';
import { safeRender } from '../lib/utils';

export interface EngagementBox {
  title: string;
  value: string | number;
  subValue?: string | number;
  icon?: string;
  color?: 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'cyan';
  actionUrl?: string;
}

export function EngagementBoxGrid({ boxes }: { boxes: EngagementBox[] | undefined }) {
  if (!boxes || !Array.isArray(boxes) || boxes.length === 0) return null;
  
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 relative z-10">
      {boxes.map((box, idx) => (
        <div 
          key={idx} 
          className={`relative group bg-white rounded-[2rem] p-6 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 active:scale-95 cursor-pointer overflow-hidden ${
            box.color === 'blue' ? 'border-blue-100 hover:border-blue-400 shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30' :
            box.color === 'green' ? 'border-green-100 hover:border-green-400 shadow-green-500/10 bg-gradient-to-br from-white to-green-50/30' :
            box.color === 'red' ? 'border-red-100 hover:border-red-400 shadow-red-500/10 bg-gradient-to-br from-white to-red-50/30' :
            box.color === 'purple' ? 'border-purple-100 hover:border-purple-400 shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/30' :
            box.color === 'orange' ? 'border-orange-100 hover:border-orange-400 shadow-orange-500/10 bg-gradient-to-br from-white to-orange-50/30' :
            box.color === 'cyan' ? 'border-cyan-100 hover:border-cyan-400 shadow-cyan-500/10 bg-gradient-to-br from-white to-cyan-50/30' :
            'border-slate-100 hover:border-slate-400 shadow-slate-500/10 bg-gradient-to-br from-white to-slate-50/30'
          }`}
          onClick={() => box.actionUrl && window.open(box.actionUrl, '_blank')}
        >
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-to)_0%,_transparent_100%)]"></div>
          
          <div className={`absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500 ${
            box.color === 'blue' ? 'text-blue-500' :
            box.color === 'green' ? 'text-green-500' :
            box.color === 'red' ? 'text-red-500' :
            box.color === 'purple' ? 'text-purple-500' :
            box.color === 'orange' ? 'text-orange-500' :
            box.color === 'cyan' ? 'text-cyan-500' :
            'text-slate-500'
          }`}>
             {box.icon === 'clock' && <Clock className="w-14 h-14" />}
             {box.icon === 'users' && <Users className="w-14 h-14" />}
             {box.icon === 'trending-up' && <Activity className="w-14 h-14" />}
             {box.icon === 'lock' && <Lock className="w-14 h-14" />}
             {box.icon === 'briefcase' && <Briefcase className="w-14 h-14" />}
             {box.icon === 'wallet' && <IndianRupee className="w-14 h-14" />}
             {box.icon === 'calendar' && <Calendar className="w-14 h-14" />}
             {box.icon === 'award' && <Award className="w-14 h-14" />}
             {box.icon === 'alert-circle' && <AlertCircle className="w-14 h-14" />}
             {box.icon === 'file-text' && <FileText className="w-14 h-14" />}
             {box.icon === 'star' && <Sparkles className="w-14 h-14" />}
             {box.icon === 'clipboard' && <ClipboardCheck className="w-14 h-14" />}
             {box.icon === 'pie-chart' && <Activity className="w-14 h-14" />}
             {box.icon === 'edit-3' && <PenTool className="w-14 h-14" />}
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                box.color === 'blue' ? 'bg-blue-500' :
                box.color === 'green' ? 'bg-green-500' :
                box.color === 'red' ? 'bg-red-500' :
                box.color === 'purple' ? 'bg-purple-500' :
                box.color === 'orange' ? 'bg-orange-500' :
                box.color === 'cyan' ? 'bg-cyan-500' :
                'bg-slate-500'
              }`}></div>
              <h4 className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-slate-400">{safeRender(box.title)}</h4>
            </div>
            
            <div className={`text-2xl font-black tracking-tight transition-colors ${
              box.color === 'blue' ? 'text-blue-700' :
              box.color === 'green' ? 'text-green-700' :
              box.color === 'red' ? 'text-red-700' :
              box.color === 'purple' ? 'text-purple-700' :
              box.color === 'orange' ? 'text-orange-700' :
              box.color === 'cyan' ? 'text-cyan-700' :
              'text-navy'
            }`}>
              {safeRender(box.value)}
            </div>
            
            {box.subValue && (
              <p className="text-[10px] font-bold text-slate-500 mt-2 flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-3 h-3 text-saffron" /> {safeRender(box.subValue)}
              </p>
            )}
          </div>
          
          {/* Action indicator */}
          {box.actionUrl && (
            <div className="absolute bottom-4 right-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
              <div className="w-6 h-6 rounded-lg bg-navy/5 flex items-center justify-center">
                <ExternalLink className="w-3 h-3 text-navy/40" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}


