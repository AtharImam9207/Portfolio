import {useEffect, useState} from 'react';
import { ChevronDown, Download, Sparkle, Star,Code2 } from 'lucide-react';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,SiNodedotjs, SiMongodb } from 'react-icons/si';
import { ABOUT_STATS, PERSONAL_INFO, STATS } from '../../Utils/constants';
import FadeIn from '../Animation/FadeIn';
import RadialGradientBackground from '../Background/RadialGradientBackground'

const About = () => {

  //Skill
  const skills = [
     {name: 'React.js', icon: SiReact, color: '#61DAFB'},
     {name: 'Next.js', icon: SiNextdotjs, color: '#0000'},
     {name: 'TypeScript', icon: SiTypescript, color: '#3178C6'},
     {name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0686D4'},
     {name: 'Node.js', icon: SiNodedotjs, color: '#339993'},
     {name: 'MongoDB', icon: SiMongodb, color: '#47A24B'},
  ]
  return (
    
    <section id='' className="relative py-20 bg-black overflow-hidden">
      <RadialGradientBackground variant='about' />
      

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Content */}
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-8">
              <FadeIn delay={60}>
                <div className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-primary/30 bg-primary/10 rounded-full ">
                  <Code2 className="w-6 h-6 text-primary" />
                  <span className="text-sm text-primary font-medium">
                    Full-Stack Developer
                  </span>
                  <Sparkle className="w-6 h-6 text-primary" />
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <h2 className="text-4xl lg:text-5xl font-narmal text-whiite leading-tight">
                  Crafting Digital Experience That Matter
                </h2>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="flex flex-col gap-4">
                  {Array.isArray(PERSONAL_INFO.bio) ? (
                    PERSONAL_INFO.bio.map((paragraph, index) => (
                      <p key={index} className='text-base text-white/70 leading-relaxed'>{paragraph}</p>
                    ))
                     ) : (
                     <p>{PERSONAL_INFO.bio}</p>
                     )}
    
  
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={300}>
              <div className="grid grid-cols-3 gap-8">
                {ABOUT_STATS?.map((stat, index) =>(
                  <div key={index} className="relative">
                    <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary via-primary/50 to-primary/15 rounded-full"></div>
                    <div className="text-3xl font-normal text-white mb-2 font-mono">
                      {stat.value}
                    </div>
                    <p className='text-sm text-white/60 leading-snug'>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={400}>
              <button
              onClick={() => window.open(PERSONAL_INFO.resume, '_blank')}
              className='inline-flex items-center gap-3 bg-white hover:bg-white/50 text-black rounded-full px-8 py-3 text-base font-medium trnsition-all duration-300 w-fit group'
              >
                <Download className='w-5 h-5 group-hover:transition-transform duration-300' />
                Download Resume
              </button>
            </FadeIn>
          </div>

          {/* Right Column - Info Grid */}
          <FadeIn delay={200}>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-20 group-hover:opacity-50 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl">
                      <Code2 className='w-6 h-6 text-primary' />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Experties
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed">
                        Speciaalized in building sccalable web application with modern technologies and test practies.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-3  hover:border-primary/30 transitiona-all duration-300 h-full">
                  <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                    <Sparkle className='w-5 h-5  text-primary' />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">Clean Code</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Written maintainable, well-documented code that scales.
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-3  hover:border-primary/30 transitiona-all duration-300 h-full">
                  <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
                    <Download className='w-5 h-5  text-primary' />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">Performance</h3>
                  <p className="text-sm text-white/70 leading-relaxed">
                    Optimizing for speed and efficiency in the every project.
                  </p>
                </div>
              </div>

              <div className="col-span-2 relative gruop">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5  border border-white/10 rounded-2xl p-3  hover:border-primary/30 transitiona-all duration-300 h-full"></div>
                <div className="relative bg-white/5 border border-white/10 rounded-2xl p-3  hover:border-primary/30 transitiona-all duration-300 h-full">
                  <div className="grid grid-cols-3 gap-6 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">100%</div>
                      <div className="text-sm text-white/60">Client Satisfactin</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                      <div className="text-sm text-white/60">Support Available</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">Fast</div>
                      <div className="text-sm text-white/60">Delivery Time</div>
                    </div> 
                  </div>       
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Skills Grid Section */}
        <FadeIn delay={500}>
          <div className="flex flex-col items-center gap-8">
            <div className="text-center">
              <h3 className='text-2xl font-normal text-white mb-2'>
                Tech Stack & Expertise
              </h3>
              <p className="text-sm text-white/60  leading-relaxed">
                Technologies I work With build amazing pruducts.
              </p>
            </div>

            <div className="grid grid-cols-2   w-full gap-4 sm:grid-cols-3 md:grid-cols-6 max-w-4xl">
              {skills.map((skill, index) => (
                <div
                key={index}
                className='group relative bg-primary/10 hover:bg-white/10 border border-white/20 hover:border-primary/30 rounded-lg p-4 flex flex-col items-center gap-3 transition-all duration-300 hover:scale-105'
                >
                  <skill.icon className='text-3xl text-primary' />
                  <div className="text-sm text-white/80 font-medium text-center">
                    {skill.name}
                  </div>
                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/10 rounded-lg opacity-0 group-hover:from-primary/10 group-hover:from-primary/10 rounded-2xl   transition-all duration-300"></div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>            
    </section>
  )
}

export default About;