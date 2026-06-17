import React from 'react';

/**
 * PREMIUM RESPONSIVE TABLE COMPONENT FOR MARKDOWN
 * 
 * This object defines custom renderers for React Markdown to ensure all 
 * AI-generated tables are screen-responsive, beautifully styled, 
 * and free of layout clutter on mobile devices.
 */
export const markdownComponents = {
  // Main table container with horizontal scrolling
  table: ({ children }: any) => (
    <div className="w-full overflow-x-auto my-8 rounded-[2rem] border border-slate-200 shadow-2xl bg-white/60 backdrop-blur-md relative group/table">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B2A]/5 via-transparent to-[#0D1B2A]/5 opacity-0 group-hover/table:opacity-100 transition-opacity pointer-events-none"></div>
      <table className="min-w-full md:min-w-[700px] w-full border-collapse table-auto">
        {children}
      </table>
    </div>
  ),
  
  // Table header with EXAMSBABA navy branding
  thead: ({ children }: any) => (
    <thead className="bg-[#0D1B2A] text-white text-[0.65rem] uppercase tracking-[0.2em] font-black">
      {children}
    </thead>
  ),
  
  // Header cells
  th: ({ children }: any) => (
    <th className="px-4 py-5 text-left border-b border-white/10 whitespace-normal break-words min-w-[120px]">
      {children}
    </th>
  ),
  
  // Body cells with high contrast and readable typography
  td: ({ children }: any) => (
    <td className="px-4 py-5 text-[0.8rem] font-bold text-[#0D1B2A] border-b border-slate-50 whitespace-normal break-words">
      {children}
    </td>
  ),

  // Row styling for zebra striping and hover
  tr: ({ children }: any) => (
    <tr className="hover:bg-[#0D1B2A]/5 transition-colors odd:bg-white/40 even:bg-white/10">
      {children}
    </tr>
  ),
  
  // Standardize strong text to match brand weight
  strong: ({ children }: any) => <span className="font-black text-[#0D1B2A]">{children}</span>,
  
  // Premium Headings for SEO and hierarchy
  h2: ({ children }: any) => (
    <h2 className="text-xl md:text-2xl font-black text-[#0D1B2A] uppercase tracking-tight mt-10 mb-6 flex items-center gap-3">
      <div className="w-2 h-8 bg-saffron rounded-full"></div>
      {children}
    </h2>
  ),
  h3: ({ children }: any) => (
    <h3 className="text-lg font-black text-[#0D1B2A] uppercase tracking-wide mt-8 mb-4">
      {children}
    </h3>
  ),
  
  // High-readability body text
  p: ({ children }: any) => (
    <p className="text-sm md:text-base text-slate-600 font-medium leading-relaxed mb-6">
      {children}
    </p>
  ),
  
  // List styling for consistency
  li: ({ children }: any) => (
    <li className="mb-3 last:mb-0 text-slate-600 font-medium leading-relaxed list-disc ml-5">
      {children}
    </li>
  ),
};
