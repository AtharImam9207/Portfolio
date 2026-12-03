import React, { useState } from 'react'
import {  Mail, MapPin, Github, Linkedin, Twitter, Send, MessageSquare } from 'lucide-react'
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../Utils/constants'
import FadeIn from '../Animation/FadeIn'

const Contact = () => {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message:''});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value });
  };

  const handleSubmit  = (e) => {
    e.preventDefault();

    if(!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all Fields' });
      return;
    }

    const emailRegex  = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setStatus ({ type: 'error', message: 'Please enter a valid email' });
      return;
    }

    setStatus ({ type: 'success', message: 'Message sent Successfully! I\'ll get back to your soon.' });
    setFormData ({ name: '', email: '', message: ''});
  };
   const socialIcons = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter
   };

  return (
    <section id='contact' className="relative py-20 bg-black overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-156 h-96 bg-primary/20 opacity-30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-156 h-96 bg-primary/30 opacity-30 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 -translate-x-1/2 -translate-y-1/2 bg-primary/30 opacity-30 rounded-full blur-3xl" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-4 bg-primary/10 border border-primary/20 rounded-full mb-4">
              <MessageSquare className="w-6 h-6 text-primary" />
              <span className="text-sm font-medium text-primary">Get In Touch</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 font-normal text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Have a project in mind? Let's discuss how we can bring your ideas to the life.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn delay={100}>
            <div className="bg-white/5 border-white/10 rounded-2xl p-8">
              <form onSubmit={handleSubmit} className='space-y-6'>
                <div>
                  <label htmlFor="name" className='block text-sm font-medium text-white/60 mb-2'>
                    Name
                  </label>
                  <input 
                  className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300'
                   id='name'
                   name='name'
                   value={formData.name}
                   onChange={handleChange}
                   placeholder='Your Name'
                   type="text" />
                </div>

                <div>
                  <label htmlFor="email" className='block text-sm font-medium text-white/70 mb-2'>
                    Email
                  </label>
                  <input 
                   id='email'
                   name='email'
                   value={formData.email}
                   onChange={handleChange}
                   className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300'
                   placeholder='Your email@examle.com'
                   type="email" />
                </div>

                <div>
                  <label htmlFor="message" className='block text-sm font-medium text-white/70 mb-2'>
                    Message
                  </label>
                  <textarea 
                  className='w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 resize-none'
                   id='message'
                   name='message'
                   value={formData.message}
                   onChange={handleChange}
                   placeholder='Tell me about your project...'
                   rows={5} />
                </div>

                <button 
                 type='submit'
                 className='w-full px-6 py-3 bg-gradient-to-r from-primary/30 text-white font-medium rounded-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 flex items-center justify-center gap-4 group'>
                  <span>Send Message</span>
                  <Send className='w-6 h-6 group-hover:translate-x-1 transition-transform duration-300' />
                 </button>

                 {status.message && (
                  <div className={`p-4 rounded-xl ${status.type === 'success'
                    ? 'bg-green-500/10 border-green-500/20 text-green-400'
                    :'bg-red-500/10 border border-red-500/20 text-red-400'
                    }`}
                   >
                    {status.message}
                   </div>
                 )}
              </form>
            </div>
          </FadeIn>

          {/* Contact Info */}
          <FadeIn delay={200}>
            <div className="space-y-8">
              <div>
                <h3 className="text-4xl font-semibold text-white mb-4">
                  Let's Connect
                </h3>
                <p className="text-white/50 leading-relaxed">
                  I'm always open to discussing new projects, creative ideas, or opportunities to be part of the year vision. Feel free to reach out!.
                </p>
              </div>

              <div className="space-y-8">
                <div className="group relative bg-white/10 border border-white/15 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-primary/30 to-primary/5  border border-primary/30 rounded-xl  ">
                      <Mail className='w-6 h-6 text-primary' />
                    </div>
                    <div className='flex-1'>
                      <p className="text-sm text-white/50 mb-1">Email</p>
                      <a 
                       href={`mailto:${PERSONAL_INFO.email}`}
                       className='text-white hover:text-[#A8FF8D] transition-colors font-medium '
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/10 group-hover:from-primary/5 group-hover:to-primary/20  rounded-2xl transition-all duration-300 pointer-events-none" />
                </div>

                <div className="group relative bg-white/10 border border-white/15 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-primary/30 to-primary/5  border border-primary/30 rounded-xl">
                      <MapPin className='w-6 h-6 text-primary ' />
                    </div>
                    <div className="flex-1 ">
                      <p className=" text-sm text-white/50 mb-1">Location</p>
                      <p className="text-white font-medium">{PERSONAL_INFO.location}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/10 group-hover:from-primary/5 group-hover:to-primary/20  rounded-2xl transition-all duration-300 pointer-events-none" />
                </div>
              </div>
              <div>
                <p className="text-sm text-white/50 mb-4">Connect with me</p>
                <div className="flex gap-4">
                  {Object.entries(SOCIAL_LINKS).slice(0, 3).map(([platform, url]) => {
                    const Icon = socialIcons[platform];
                    return Icon ? (
                      <a 
                       key={platform}
                       href={url}
                       target='_blank'
                       rel='noopener noreferrer'
                       className='p-4 bg-white/5 rounded-xl  border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300 group'
                      >
                        <Icon className='w-6 h-6 text-white/50 group-hover:text-primary transition-colors duration-300' />
                      </a>
                    ) :null
                  })}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

export default Contact;