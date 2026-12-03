import React from 'react'
import {  Mail, MapPin, Github, Linkedin, Twitter, Dribbble, Heart } from 'lucide-react'
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from '../../Utils/constants'
import { ScrollToSection } from '../../Hooks/useScrollSpy'
import FadeIn from '../Animation/FadeIn'

const Footer = () => {
  const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    dribbble: Dribbble
  }
  
  return (
    <footer id='Footer' className='relative bg-black overflow-hidden border-t border-white/10'>
      <div className="absolute inset-0 overflow-hidden">
        <div className='absolute top-0 left-1/4 w-156 h-96 bg-primary/20 opacity-30 rounded-full blur-3xl' />
        <div className='absolute bottom-0 right-1/4 w-156 h-96 bg-primary/30 opacity-30 rounded-full blur-3xl' />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <FadeIn delay={0}>
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r  from-primary/60 via-primary to-primary/60 bg-clip-text text-transparent mb-4">
                {PERSONAL_INFO.name.split('')[0]}
              </h3>
              <p className="text-white/50 text-sm mb-6 leading-relaxed">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="space-y-3">
                <a 
                href={`mailto:${PERSONAL_INFO.email}`}
                className='group flex items-center gap-3 p-3 bg-white/10 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 transiyion-all duration-300'>
                  <div className="p-2 bg-primary/10 rounded-lg">
                    < Mail className='w-6 h-6 text-primary' />
                  </div>
                  <span className='text-white/60 text-sm group-hover:text-white transition-colors duration-300'>
                    {PERSONAL_INFO.email}
                  </span>
                </a>

                <div className="flex items-center gap-3 p-3 bg-white/10 border border-white/10 rounded-xl hover:bg-white/10 hover:border-primary/30 transiyion-all duration-300">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <MapPin className='w-6 h-6 text-primary' />
                  </div>
                  <span className="text-white/60 text-sm group-hover:text-white transition-colors duration-300">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div>
              <h4 className="text-white font-semibold mb-12 mx-15 text-lg">Quick Link</h4>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                     onClick={() => ScrollToSection(link.id)}
                     className='group flex items-center gap-2 mx-15 text-white/50 hover:text-primary transition-all duration-300'
                    >
                      <div className="w-25 h-5.5 rounded-full bg-white/30 group-hover:bg-primary/30 group-hover:w-27 transition-all duration-300">
                        <span className="text-sm">{link.label}</span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div>
              <h4 className="text-white font-semibold mb-6 text-2xl">Connect With Me</h4>
              <p className="text-white/50 text-sm mb-12 leading-relaxed">
                Let's connect & create somthing amazing together.
              </p>
              <div className="flex flex-wrap  gap-3">
                {Object.entries(SOCIAL_LINKS).map(([platform,url]) => {
                  const Icon = socialIcons[platform];
                  return Icon ? (
                    <a 
                      key={platform}
                      href={url} 
                      target='_blank'
                      rel='noopener noreferrer'
                      className="group relative p-4 bg-white/10 rounded-xl border border-white/20 hover:border-primary/60 hover:scale-110 transiyion-all duration-300"
                      aria-label={`Connect on ${platform}`}
                      >
                        <Icon className="text-white/50 group-hover:text-primary transition-colors duration-300" />
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/20 rounded-xl transition-all duration-300 pointeer-events" />
                      </a>
                  ) :null
                })}
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={300}>
          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-white/50 text-sm">
                {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
              </p>
              <p className="flex items-center gap-2 text-white/50 text-sm">
                Built with <Heart className='w-6 h-6 text-primary fill-primary animate-pulse' /> using React & Tailwind CSS.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  )
}

export default Footer;