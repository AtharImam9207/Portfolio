import {useEffect, useState} from 'react'
import { skills } from '../../Data/skills';
import * as Icons from 'lucide-react';
import FadeIn from '../Animation/FadeIn';

const Skills = () => {
  

  //Categories Skills
  const skillCategories = {
    'Frontend Development': [
      skills.find(s => s.name === 'React.js'),
      skills.find(s => s.name === 'JavaScript'),
      skills.find(s => s.name === 'TypeScript'),
      skills.find(s => s.name === 'Vue.js'),
      skills.find(s => s.name === 'Next.js'),
      skills.find(s => s.name === 'Tailwind CSS'),
      skills.find(s => s.name === 'Redux'),
    ].filter(Boolean),
    'Backend Development': [
      skills.find(s => s.name === 'Node.js'),
      skills.find(s => s.name === 'Rest APIs'),
      skills.find(s => s.name === 'Express.js'),
      skills.find(s => s.name === 'MongoDB'),
    ].filter(Boolean),
    'Tools & Others': [
      skills.find(s => s.name === 'Git & GitHub'),
      skills.find(s => s.name === 'Responsive Design'),
      skills.find(s => s.name === 'Vite'),
      skills.find(s => s.name === 'Figma'),
    ].filter(Boolean),
  };

  //Get Proficiency Percentage
  const getProficiencyLevel = (level) => {
    const levels = {
      'Expert': 95,
      'Advanced': 75,
      'Intermediate': 50,
      'Beginner': 25,
    };
    return levels[level] || 50;
  };

  //Get Level Color
  const getLevelColor = (level) => {
    const colors = {
      'Expert': 'text-[#8DFF69] bg-[#8DFF69]/20 border-[#8DFF69]/30',
      'Advanced': 'text-[#8DFF69] bg-[#8DFF69]/20 border-[#8DFF69]/30',
      'Intermediate': 'bg-cyan-400 text-cyan-600 border-cyan-500/30',
      'Beginner': 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30',
    };
    return colors[level] || 'bg-gray-400 text-gray-500 border-gray-500/30';
    }
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Animation Background Gradients */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={100}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-primary/30 bg-primary/10 rounded-full mx-auto mb-4">
              <Icons.Sparkles className="w-6 h-6 text-primary" />
              <span className="text-sm font-medium text-primary">My Experties</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-normsl text-white">
              Skills & Technologies
            </h2>
            <p className="text-lg tex-white/60 max-w-2xl mx-auto mt-4">
              A comperhensive overview of my technical skills and proficiencies level, showcasing my expertise in various technologies and tools that I have mastered over the years.
            </p>
          </div>
        </FadeIn>

        {/* Skills Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {Object.entries(skillCategories).map(([category, categorySkills], categoryIndex) => (
            <FadeIn key={category} delay={categoryIndex * 100}>
              <div className="relative p-6 bg-white/5 rounded-lg border border-white/20 hover:bg-white/10 transition-colors duration-300 group">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
                  <div className="w-1 h-8 bg-gradient-to-b from-primary to-secondary rounded-full"></div>
                  <h3 className="text-xl font-semibold text-white">{category}</h3>
                </div>

                {/* Skills List */}
                <div className="space-y-5">
                  {categorySkills.map((skill) => {
                    const IconComponent = Icons[skill.icon] || Icons.Code2;
                    const proficiency = getProficiencyLevel(skill.level);

                    return (
                    <div key={skill.id} className="space-y-2">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/20 rounded-md">
                            <IconComponent className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-white/80">
                              {skill.name}
                            </div>
                            <div className="text-xs text-white/60">
                              {skill.experience}
                            </div>
                          </div>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full border ${getLevelColor(skill.level)
                        }`}>
                        {skill.level}
                        </span>
                      </div>
                      
                      <div className="relative h-1 rounded-full bg-white/10 overflow-hidden">
                        <div
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary/10 to-primary/80 rounded-full transition-all duration-500"
                        style={{ width: `${proficiency}%` }}
                        ></div>
                      </div>
                    </div>
                );
              })}
            </div>
            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
          </div>
        </FadeIn>
        ))}
       </div>
      </div>
    </section>
  )
}

export default Skills;



