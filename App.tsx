import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useParams, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Globe, ArrowRight, CheckCircle2, ChevronRight, FileText, Phone, MapPin, Mail } from 'lucide-react';
import { Language, SiteContent, ServiceCategory, ServiceDetail } from './types';
import { CONTENT, SERVICES_DATA } from './data';

// --- Components ---

const Navbar = ({ lang, setLang, toggleMenu, isMenuOpen }: { lang: Language, setLang: (l: Language) => void, toggleMenu: () => void, isMenuOpen: boolean }) => {
  const content = CONTENT.nav;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-olive-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">Lexdata Services</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-olive-600 transition-colors">{content.home[lang]}</Link>
            <Link to="/about" className="text-sm font-medium text-gray-600 hover:text-olive-600 transition-colors">{content.about[lang]}</Link>
            <div className="relative group">
               <button className="text-sm font-medium text-gray-600 hover:text-olive-600 transition-colors flex items-center gap-1">
                 {content.services[lang]} <ChevronRight className="w-4 h-4 rotate-90" />
               </button>
               <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-lg p-2 hidden group-hover:block border border-gray-100 mt-2">
                  {SERVICES_DATA.map(cat => (
                    <Link key={cat.id} to={`/area/${cat.id}`} className="block px-4 py-2 text-sm text-gray-700 hover:bg-olive-50 hover:text-olive-700 rounded-md">
                      {cat.title[lang]}
                    </Link>
                  ))}
               </div>
            </div>
            
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 hover:border-olive-600 hover:text-olive-600 transition-all text-xs font-semibold uppercase"
            >
              <Globe className="w-3 h-3" />
              {lang}
            </button>
            <a 
              href="#contact"
              className="bg-gray-900 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-olive-600 transition-colors"
            >
              {content.contact[lang]}
            </a>
          </div>

          <button onClick={toggleMenu} className="md:hidden text-gray-600 hover:text-olive-600">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/" onClick={toggleMenu} className="block text-base font-medium text-gray-900">{content.home[lang]}</Link>
              <Link to="/about" onClick={toggleMenu} className="block text-base font-medium text-gray-600">{content.about[lang]}</Link>
              <div className="pl-4 border-l-2 border-gray-100 space-y-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{content.services[lang]}</p>
                {SERVICES_DATA.map(cat => (
                  <Link key={cat.id} to={`/area/${cat.id}`} onClick={toggleMenu} className="block text-sm text-gray-600 py-1">
                    {cat.title[lang]}
                  </Link>
                ))}
              </div>
              <button 
                onClick={() => { setLang(lang === 'es' ? 'en' : 'es'); toggleMenu(); }}
                className="w-full text-left text-base font-medium text-olive-600 uppercase"
              >
                Switch to {lang === 'es' ? 'English' : 'Español'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ lang }: { lang: Language }) => {
  const content = CONTENT.hero;
  
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-200 z-0">
         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#5c7233 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
      </div>
      
      {/* Abstract Shapes */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-olive-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-gray-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-olive-50 border border-olive-200 text-olive-700 text-xs font-bold tracking-widest uppercase mb-6">
            Lexdata Services
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-6 max-w-4xl mx-auto leading-tight">
            {content.title[lang]}
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            {content.subtitle[lang]}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link 
               to="/area/bienes-raices"
               className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-lg text-white bg-olive-600 hover:bg-olive-700 md:text-lg transition-all shadow-lg hover:shadow-xl"
             >
               {content.cta[lang]} <ArrowRight className="ml-2 w-5 h-5" />
             </Link>
             <a 
               href="#contact"
               className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 md:text-lg transition-all"
             >
               Whatsapp
             </a>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

const AboutSection = ({ lang }: { lang: Language }) => {
  const content = CONTENT.about;
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{content.title[lang]}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              {content.mainText[lang]}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-12">
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                <h3 className="text-lg font-bold text-olive-700 mb-3">{content.missionTitle[lang]}</h3>
                <p className="text-sm text-gray-600">{content.missionText[lang]}</p>
              </div>
              <div className="bg-olive-50 p-6 rounded-xl border border-olive-100">
                <h3 className="text-lg font-bold text-olive-700 mb-3">{content.visionTitle[lang]}</h3>
                <p className="text-sm text-gray-600">{content.visionText[lang]}</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl"
          >
             <img src="https://picsum.photos/800/1000?random=10" alt="Legal Office" className="absolute inset-0 w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
               <div className="text-white">
                 <p className="font-semibold text-lg">Global Reach, Local Expertise</p>
                 <p className="text-sm opacity-80">Serving clients in Ecuador and abroad.</p>
               </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesGrid = ({ lang }: { lang: Language }) => {
  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{CONTENT.nav.services[lang]}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {lang === 'es' ? 'Explora nuestras áreas de práctica especializadas.' : 'Explore our specialized practice areas.'}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((cat, idx) => (
            <Link key={cat.id} to={`/area/${cat.id}`} className="group">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-olive-300 transition-all hover:shadow-lg h-full flex flex-col"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={cat.image} alt={cat.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-olive-700 transition-colors">{cat.title[lang]}</h3>
                  <p className="text-gray-600 text-sm mb-4 flex-1">{cat.description[lang]}</p>
                  <div className="flex items-center text-olive-600 text-sm font-medium">
                    {lang === 'es' ? 'Ver Servicios' : 'View Services'} <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactCTA = ({ lang }: { lang: Language }) => {
  const content = CONTENT.cta;
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl font-bold mb-6">{content.title[lang]}</h2>
        <p className="text-xl text-gray-300 mb-10">{content.text[lang]}</p>
        <div className="flex justify-center">
            <a 
              href="https://wa.me/593999999999" // Replace with real number
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-olive-600 hover:bg-olive-500 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg"
            >
              <Phone className="w-5 h-5 mr-3" />
              {content.button[lang]}
            </a>
        </div>
        <div className="mt-12 flex flex-col md:flex-row justify-center gap-8 text-gray-400 text-sm">
           <div className="flex items-center justify-center gap-2"><MapPin className="w-4 h-4" /> Quito, Ecuador</div>
           <div className="flex items-center justify-center gap-2"><Mail className="w-4 h-4" /> info@lexdataservices.com</div>
        </div>
      </div>
    </section>
  );
};

const Footer = ({ lang }: { lang: Language }) => (
  <footer className="bg-white border-t border-gray-200 py-12">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
      <div className="mb-4 md:mb-0">
         <span className="font-bold text-gray-900 text-lg">Lexdata Services</span>
         <p className="text-gray-500 text-sm mt-1">© {new Date().getFullYear()} All rights reserved.</p>
      </div>
      <div className="flex gap-6">
        {/* Social placeholders */}
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">IG</div>
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">LI</div>
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">FB</div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({ lang }: { lang: Language }) => {
  useEffect(() => { window.scrollTo(0,0); }, []);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Hero lang={lang} />
      <AboutSection lang={lang} />
      <ServicesGrid lang={lang} />
      <ContactCTA lang={lang} />
    </motion.div>
  );
};

const CategoryPage = ({ lang }: { lang: Language }) => {
  const { areaId } = useParams();
  const category = SERVICES_DATA.find(c => c.id === areaId);
  useEffect(() => { window.scrollTo(0,0); }, [areaId]);

  if (!category) return <div className="pt-32 text-center">Category not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-20 min-h-screen bg-gray-50"
    >
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
           <Link to="/" className="text-olive-600 font-medium text-sm mb-4 inline-block hover:underline">&larr; {CONTENT.nav.home[lang]}</Link>
           <h1 className="text-4xl font-bold text-gray-900 mb-4">{category.title[lang]}</h1>
           <p className="text-xl text-gray-600 max-w-3xl">{category.description[lang]}</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
         <div className="grid gap-6">
            {category.services.map((service) => (
               <Link key={service.id} to={`/area/${category.id}/service/${service.id}`}>
                 <div className="bg-white p-6 rounded-lg border border-gray-200 hover:border-olive-400 hover:shadow-md transition-all flex justify-between items-center group">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 group-hover:text-olive-700">{service.name[lang]}</h3>
                      <p className="text-gray-500 mt-1">{service.description[lang]}</p>
                    </div>
                    <div className="bg-gray-50 p-2 rounded-full group-hover:bg-olive-50 transition-colors">
                      <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-olive-600" />
                    </div>
                 </div>
               </Link>
            ))}
         </div>
      </div>
      <ContactCTA lang={lang} />
    </motion.div>
  );
};

const ServiceDetailPage = ({ lang }: { lang: Language }) => {
  const { areaId, serviceId } = useParams();
  const category = SERVICES_DATA.find(c => c.id === areaId);
  const service = category?.services.find(s => s.id === serviceId);
  useEffect(() => { window.scrollTo(0,0); }, [serviceId]);

  if (!category || !service) return <div className="pt-32 text-center">Service not found</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="pt-20 min-h-screen bg-white"
    >
       {/* Header */}
       <div className="bg-gray-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
                <Link to="/" className="hover:text-white transition-colors">{CONTENT.nav.home[lang]}</Link>
                <ChevronRight className="w-3 h-3" />
                <Link to={`/area/${category.id}`} className="hover:text-white transition-colors">{category.title[lang]}</Link>
                <ChevronRight className="w-3 h-3" />
                <span className="text-white">{service.name[lang]}</span>
             </div>
             <h1 className="text-3xl md:text-5xl font-bold mb-4">{service.name[lang]}</h1>
             <p className="text-xl text-gray-300 max-w-3xl">{service.description[lang]}</p>
          </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
             
             {/* Left Content */}
             <div className="lg:col-span-2 space-y-12">
                
                {/* Requirements */}
                <div>
                   <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                     <FileText className="w-6 h-6 text-olive-600" />
                     {lang === 'es' ? 'Requisitos' : 'Requirements'}
                   </h3>
                   <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
                      <ul className="space-y-4">
                        {service.requirements.map((req, idx) => (
                           <li key={idx} className="flex items-start gap-3">
                              <CheckCircle2 className="w-5 h-5 text-olive-600 mt-0.5 shrink-0" />
                              <span className="text-gray-700">{req[lang]}</span>
                           </li>
                        ))}
                      </ul>
                   </div>
                </div>

                {/* Procedure */}
                <div>
                   <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                     <div className="w-6 h-6 rounded-full border-2 border-olive-600 flex items-center justify-center text-xs font-bold text-olive-600">i</div>
                     {lang === 'es' ? 'Procedimiento' : 'Procedure'}
                   </h3>
                   <div className="relative border-l-2 border-gray-200 ml-3 space-y-8 pl-8 py-2">
                      {service.procedure.map((step, idx) => (
                         <div key={idx} className="relative">
                            <span className="absolute -left-[41px] top-0 bg-white border-2 border-gray-200 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-gray-500">
                              {idx + 1}
                            </span>
                            <h4 className="text-lg font-semibold text-gray-900 mb-1">{step[lang]}</h4>
                            <p className="text-gray-500 text-sm">{lang === 'es' ? 'Paso gestionado por Lexdata.' : 'Step managed by Lexdata.'}</p>
                         </div>
                      ))}
                   </div>
                </div>

             </div>

             {/* Right Sidebar - Sticky Contact */}
             <div className="relative">
                <div className="sticky top-24 bg-white rounded-xl shadow-xl border border-gray-100 p-8">
                   <h3 className="text-xl font-bold text-gray-900 mb-4">{CONTENT.cta.title[lang]}</h3>
                   <p className="text-gray-600 mb-6 text-sm">
                      {lang === 'es' 
                        ? 'Inicia este trámite hoy mismo con la ayuda de nuestros expertos.' 
                        : 'Start this procedure today with the help of our experts.'}
                   </p>
                   <a 
                     href="https://wa.me/593999999999" 
                     className="w-full flex items-center justify-center bg-olive-600 hover:bg-olive-700 text-white font-bold py-3 px-4 rounded-lg transition-colors mb-4"
                   >
                     <Phone className="w-4 h-4 mr-2" />
                     WhatsApp
                   </a>
                   <div className="text-center text-xs text-gray-400">
                      Lexdata Services
                   </div>
                </div>
             </div>

          </div>
       </div>
    </motion.div>
  );
}

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar 
          lang={lang} 
          setLang={setLang} 
          toggleMenu={() => setIsMenuOpen(!isMenuOpen)} 
          isMenuOpen={isMenuOpen} 
        />
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage lang={lang} />} />
              <Route path="/about" element={<div className="pt-20"><AboutSection lang={lang} /><ContactCTA lang={lang}/></div>} />
              <Route path="/area/:areaId" element={<CategoryPage lang={lang} />} />
              <Route path="/area/:areaId/service/:serviceId" element={<ServiceDetailPage lang={lang} />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer lang={lang} />
      </div>
    </HashRouter>
  );
}