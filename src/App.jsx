import React, { useState } from 'react';
import { 
  Phone, 
  Menu, 
  X, 
  Construction, 
  Settings2, 
  ShieldCheck, 
  ChevronRight,
  HardHat,
  Droplets,
  ClipboardCheck,
  Facebook,
  Mail,
  MapPin
} from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-background border-b-4 border-construction-gray shadow-hard-black industrial-texture">
      <div className="max-w-container-max mx-auto px-6 h-20 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xl md:text-2xl font-black text-white tracking-tight leading-none uppercase">
            Maricopa Septic
          </span>
          <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.2em]">
            ROC #332029 | Licensed & Insured
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#services" className="font-bold uppercase tracking-widest text-sm text-on-background hover:text-safety-orange transition-colors">Services</a>
          <a href="#projects" className="font-bold uppercase tracking-widest text-sm text-on-background hover:text-safety-orange transition-colors">Projects</a>
          <a href="#about" className="font-bold uppercase tracking-widest text-sm text-on-background hover:text-safety-orange transition-colors">About</a>
          <button className="btn-primary flex items-center gap-2">
            <Phone size={18} strokeWidth={3} />
            <span className="hidden lg:inline">Call (520) XXX-XXXX</span>
            <span className="lg:hidden">Call</span>
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-on-surface p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b-4 border-construction-gray animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col p-6 space-y-4">
            <a href="#services" onClick={() => setIsOpen(false)} className="font-bold uppercase tracking-widest py-2 border-b-2 border-surface-container text-on-background">Services</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="font-bold uppercase tracking-widest py-2 border-b-2 border-surface-container text-on-background">Projects</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="font-bold uppercase tracking-widest py-2 border-b-2 border-surface-container text-on-background">About</a>
            <button className="btn-primary w-full flex justify-center items-center gap-2 mt-4">
              <Phone size={20} strokeWidth={3} />
              Call Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-20 overflow-hidden border-b-8 border-construction-gray industrial-texture">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAa0KgAdx6cXiOSnErk75sPzqyuekxNWC07NIQBcm3LgP1JuUIvI17-bMcx9PqMP-jYIxvn0V4Knbm294XtR0jfSw9H0HL5zYKWLCF5KDyoMwjY5d7haKRDqsgV2HLNSYYFNwKK6PStjSXhkAfmPEQS4xUeKaTplt1UyLAGfYqFYbbVtHyjePUK3junm1Bts8x3oTI1njwUNFjPEyjd40Eh7YUSAJq6XxI12yAt6gLHaRmw_591GGdTrfKjaQKcHDbuG83BOEzuUrx3" 
          alt="Septic Installation"
          className="w-full h-full object-cover brightness-[0.25] grayscale-0 lg:grayscale contrast-125 transition-all duration-700 hover:grayscale-0"
        />
        <div className="absolute inset-0 technical-grid opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-container-max mx-auto px-6 py-20">
        <div className="max-w-3xl">
          <div className="inline-block bg-safety-orange text-white px-4 py-1 mb-8 text-xs font-black uppercase tracking-[0.3em]">
            Pinal County Excellence
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-[0.95] drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
            LICENSED <br/>SEPTIC SYSTEM <br/><span className="text-safety-orange">INSTALLATION.</span>
          </h1>
          <p className="text-xl md:text-2xl text-on-surface mb-10 border-l-8 border-safety-orange pl-8 py-4 bg-background/60 backdrop-blur-md max-w-2xl font-light leading-relaxed border-y-2 border-r-2 border-surface-variant">
            Miguel & Cynthia: Pinal County’s trusted, family-owned experts for new home systems and complex engineered repairs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="btn-primary text-lg px-10 py-5">
              Get Free Estimate
            </button>
            <button className="btn-secondary text-lg px-10 py-5 flex items-center justify-center gap-3">
              <Phone size={24} strokeWidth={3} />
              (520) XXX-XXXX
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator for mobile */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2">
        <div className="w-1 h-12 bg-white/30 rounded-full relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-safety-orange"></div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Full System Install",
      desc: "Expert placement of new septic tanks and leach fields for new residential home construction.",
      icon: <Construction size={40} className="text-safety-orange" />,
      tag: "NEW CONSTRUCTION"
    },
    {
      title: "Leach Field Repair",
      desc: "Specialized engineered solutions for failing leach fields, including rejuvenation and structural upgrades.",
      icon: <Settings2 size={40} className="text-safety-orange" />,
      tag: "ENGINEERED REPAIR"
    },
    {
      title: "ADEQ Inspections",
      desc: "Comprehensive ADEQ-compliant inspections and certifications for real estate transfers.",
      icon: <ShieldCheck size={40} className="text-safety-orange" />,
      tag: "REAL ESTATE READY"
    }
  ];

  return (
    <section id="services" className="py-stack-lg bg-surface-container-low concrete-texture">
      <div className="max-w-container-max mx-auto px-6">
        <div className="mb-16 border-l-8 border-safety-orange pl-8">
          <h2 className="text-4xl md:text-5xl font-black text-on-surface">CORE SERVICES</h2>
          <p className="text-on-surface-variant font-bold uppercase tracking-widest mt-2">Precision Engineering & Compliance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div key={i} className="card-industrial group flex flex-col h-full bg-surface-container-high industrial-texture">
              <div className="w-16 h-16 bg-background flex items-center justify-center mb-8 border-2 border-construction-gray group-hover:bg-safety-orange transition-colors duration-300">
                <div className="group-hover:text-white transition-colors">
                  {React.cloneElement(s.icon, { className: 'group-hover:text-white transition-colors' })}
                </div>
              </div>
              <h3 className="text-2xl font-black mb-4 text-on-surface group-hover:text-safety-orange transition-colors">{s.title}</h3>
              <p className="text-on-surface-variant mb-8 leading-relaxed flex-grow">{s.desc}</p>
              <div className="text-[10px] font-black uppercase tracking-widest text-safety-orange bg-background px-3 py-2 border border-surface-variant inline-block self-start">
                {s.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa8f9DdDnUrvMcHFeNefvWsqlSf20qc4V2RCHMEZ3nePzwXYhsTg6F9SLmif1jbeo3IK_0mQx6s60QwxJFXZ8MX-CWbYwImt0t475_sRetbRU2xYhgRtj7SkGyHXg8rKXqRkE2pnLZrotLrbek0oksU5P4_SA7In-mJois8-m-1psIP6hjLgvJOSLj_bbjJyXfMmUoHm0-TWWEMbLL2QV4eL0oKXbCp8fUTMNeMWEvXOGaK1w5Pn-t5MLvvuKKkh9z7-QUkHn2ZWec",
      title: "Full Leach Field",
      location: "Stanfield, AZ",
      category: "Installation"
    },
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjOqf-dsdq59BqsgqML-IATVoaFfLbdt89SGRq1MD2Du-_-6D_w1bnaCnnFLUAzJIRHK9y8R-baOtgKTWFkpeReILfXxyIMiu4O4hgWxYPST9poqb267jJOjlblPe5henJEH_I7luV12uTmT63PD5Pt0xnemm_B8kwKBorC1yaEjBt1QI8qhyVDWg1YTIt23_tnxsSqp6fisA0DThmDkaic2YV9jZEdWu4EoeJkamVz7mH0JMFeYB7YVCRg4m5VdaCQolNg_8NrsLY",
      title: "1500 Gallon Tank",
      location: "Hidden Valley, AZ",
      category: "New Const."
    },
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDER-_5Mce-IfA0-fAIBOjupRe7vl4KpJQZx31PBsJtlb944LmyGHFj9GpeHtbVJhYH-QDrkCqm48LoU5WzBbLCnQ59eWBOxEYiTaWvHDL6V6qr0SiA1BseWRNmk1zS8k2AlgPnsh2fVYKFKQsHiwZkcAcTd29GAUHYYrMA62CdgZjdCrCe8AAG-aqmYcGvJiGazsyMAxCUYulBc3ddI5jvVhpY3dw3m7agXob1ogmhLFm9EI_q09lDf7dZWvRHQN_viaTFUOUj0jLw",
      title: "Engineered Repair",
      location: "Maricopa Meadows",
      category: "Rejuvenation"
    }
  ];

  return (
    <section id="projects" className="py-stack-lg bg-background border-y-4 border-construction-gray industrial-texture">
      <div className="max-w-container-max mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="border-l-8 border-primary pl-8">
            <h2 className="text-4xl md:text-5xl font-black text-on-surface">RECENT PROJECTS</h2>
            <p className="text-on-surface-variant font-bold uppercase tracking-widest mt-2">Active Job Sites In Pinal County</p>
          </div>
          <div className="bg-surface-container-high px-4 py-2 border-2 border-construction-gray text-on-surface font-bold text-xs uppercase tracking-tighter">
            Last Updated: Oct 2024
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group relative aspect-square bg-surface-container overflow-hidden border-2 border-construction-gray shadow-none hover:shadow-hard-blue transition-all duration-500">
              <img 
                src={p.img} 
                alt={p.title} 
                className="w-full h-full object-cover grayscale-0 lg:grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-x-0 bottom-0 bg-background/95 text-on-background p-6 border-t-4 border-safety-orange transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-safety-orange mb-1">{p.category}</p>
                <h4 className="text-xl font-black uppercase tracking-tight">{p.title}</h4>
                <p className="text-sm font-bold text-on-background/70 italic">{p.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-stack-lg bg-surface-container-lowest border-y-8 border-construction-gray concrete-texture">
      <div className="max-w-container-max mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/5] overflow-hidden border-8 border-construction-gray shadow-hard-black group">
              <img 
                src="/backhoe.png"
                alt="Professional Grade Backhoe Excavator"
                className="w-full h-full object-cover grayscale-0 lg:grayscale contrast-125 brightness-90 group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-safety-orange text-white px-8 py-4 font-black uppercase tracking-widest text-sm shadow-hard-black border-2 border-construction-gray">
              Industrial Power
            </div>
          </div>

          <div className="lg:w-1/2">
            <h2 className="text-5xl md:text-6xl font-black text-on-surface mb-8 leading-none border-l-8 border-safety-orange pl-8">
              A FAMILY BUSINESS <span className="text-safety-orange">YOU CAN TRUST.</span>
            </h2>
            <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed font-medium">
              <p>
                At Maricopa Septic Install LLC, we believe that the foundation of a healthy home begins below the surface. Miguel & Cynthia lead our team with a direct, hands-on approach to every project.
              </p>
              <p>
                We are local residents of Pinal County, dedicated to serving our neighbors with the highest level of mechanical precision. Every system we install is built to last a lifetime.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-12">
              {[
                { icon: <ShieldCheck size={20} />, label: "ROC #332029" },
                { icon: <HardHat size={20} />, label: "Bonded & Insured" },
                { icon: <MapPin size={20} />, label: "Pinal County" },
                { icon: <Droplets size={20} />, label: "Honest Quotes" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-surface-container-high p-4 border-2 border-construction-gray font-black uppercase text-[11px] tracking-widest">
                  <span className="text-safety-orange">{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section className="py-stack-lg bg-background text-on-background relative overflow-hidden industrial-texture">
      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-20 technical-grid"></div>
      
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black uppercase tracking-tighter text-white drop-shadow-md">START YOUR ESTIMATE</h2>
          <div className="w-32 h-3 bg-safety-orange mx-auto mt-6"></div>
          <p className="text-on-surface-variant font-bold uppercase tracking-[0.2em] text-sm mt-8">Property Assessment & Consultation</p>
        </div>

        <form className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="label-caps">Full Name</label>
              <input type="text" placeholder="JOHN DOE" className="input-industrial uppercase font-bold" />
            </div>
            <div className="space-y-2">
              <label className="label-caps">Phone Number</label>
              <input type="tel" placeholder="(520) 000-0000" className="input-industrial uppercase font-bold" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="label-caps">Email Address</label>
              <input type="email" placeholder="NAME@EXAMPLE.COM" className="input-industrial uppercase font-bold" />
            </div>
            <div className="space-y-2">
              <label className="label-caps">Type of Service</label>
              <select className="input-industrial font-bold uppercase">
                <option className="bg-surface-container-high">New Install</option>
                <option className="bg-surface-container-high">Repair</option>
                <option className="bg-surface-container-high">Inspection</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="label-caps">Message / Details</label>
            <textarea rows="4" placeholder="DESCRIBE YOUR PROJECT REQUIREMENTS..." className="input-industrial uppercase font-bold"></textarea>
          </div>

          <button type="submit" className="w-full btn-primary !text-2xl !py-8 flex items-center justify-center gap-4 group shadow-xl">
            SEND ESTIMATE REQUEST
            <ChevronRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background text-on-background py-20 px-6 border-t-8 border-construction-gray industrial-texture">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        <div>
          <span className="text-2xl font-black uppercase tracking-tighter mb-8 block text-white">MARICOPA SEPTIC</span>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant leading-loose mb-10">
            © 2024 MARICOPA SEPTIC INSTALL LLC.<br/>
            ROC #332029. LICENSED, BONDED, & INSURED.<br/>
            PINAL COUNTY, ARIZONA.
          </p>
          <div className="flex gap-4">
            <div className="w-12 h-12 border-2 border-surface-variant flex items-center justify-center hover:border-safety-orange transition-colors cursor-pointer group bg-background">
              <Facebook size={24} className="group-hover:text-safety-orange transition-colors text-on-surface" />
            </div>
            <div className="w-12 h-12 border-2 border-surface-variant flex items-center justify-center hover:border-safety-orange transition-colors cursor-pointer group bg-background">
              <Mail size={24} className="group-hover:text-safety-orange transition-colors text-on-surface" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-widest text-safety-orange mb-8 inline-block border-b-2 border-safety-orange pb-2">Quick Links</h4>
          <ul className="space-y-4">
            {['Services', 'Projects', 'About Us', 'Privacy Policy'].map(link => (
              <li key={link}>
                <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-xs font-black uppercase tracking-widest text-on-surface-variant hover:text-white transition-colors flex items-center gap-2 group">
                  <ChevronRight size={14} className="text-safety-orange opacity-0 group-hover:opacity-100 transition-opacity" />
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface-container-high p-8 border-2 border-construction-gray shadow-hard-black industrial-texture">
          <h4 className="text-sm font-black uppercase tracking-widest text-white mb-6">Contact Office</h4>
          <div className="space-y-4">
            <a href="tel:5200000000" className="flex items-center gap-4 text-xl font-black text-safety-orange hover:brightness-110 transition-all">
              <Phone size={24} /> (520) XXX-XXXX
            </a>
            <p className="flex items-center gap-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest">
              <Mail size={18} /> MIGUEL@MARICOPASEPTIC.COM
            </p>
            <p className="flex items-center gap-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest leading-relaxed">
              <MapPin size={18} /> SERVING MARICOPA, HIDDEN VALLEY & PINAL COUNTY
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="min-h-screen selection:bg-safety-orange selection:text-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;
