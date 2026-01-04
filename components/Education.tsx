
import React from 'react';
import { EDUCATION } from '../constants';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 px-6 max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-20">
        {/* Education */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] w-12 bg-[#00ff41]"></div>
            <h2 className="mono text-2xl font-bold neon-text-green uppercase tracking-widest">Education</h2>
          </div>
          
          <div className="space-y-8">
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="relative pl-8 border-l border-white/10 hover:border-[#00ff41] transition-colors">
                <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] bg-[#00ff41] rounded-full"></div>
                <div className="mono text-xs text-cyan-400 mb-1">{edu.period}</div>
                <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                <p className="text-gray-400">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] w-12 bg-[#00ff41]"></div>
            <h2 className="mono text-2xl font-bold neon-text-green uppercase tracking-widest">Communication</h2>
          </div>
          
          <div className="space-y-6">
            <div className="p-6 border border-white/5 bg-white/5 rounded-xl hover:bg-[#00ff41]/5 transition-colors group">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold mb-1">Hindi</h3>
                  <p className="text-gray-500 text-sm">Native Proficiency</p>
                </div>
                <div className="mono text-[#00ff41]">MASTERED</div>
              </div>
              <div className="mt-4 flex gap-1">
                {[1,2,3,4,5].map(i => <div key={i} className="h-1 flex-1 bg-[#00ff41]"></div>)}
              </div>
            </div>

            <div className="p-6 border border-white/5 bg-white/5 rounded-xl hover:bg-[#00f3ff]/5 transition-colors group">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-bold mb-1">English</h3>
                  <p className="text-gray-500 text-sm">Professional Working Proficiency</p>
                </div>
                <div className="mono text-[#00f3ff]">INTERMEDIATE</div>
              </div>
              <div className="mt-4 flex gap-1">
                {[1,2,3].map(i => <div key={i} className="h-1 flex-1 bg-[#00f3ff]"></div>)}
                {[1,2].map(i => <div key={i} className="h-1 flex-1 bg-white/10"></div>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
