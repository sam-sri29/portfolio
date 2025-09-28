// import React, { useState, useEffect } from 'react';
// import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

// const Portfolio = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');
//   const [visibleSections, setVisibleSections] = useState(new Set());

//   useEffect(() => {
//     setIsVisible(true);
    
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'skills', 'education', 'contact'];
//       const currentSection = sections.find(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           return rect.top <= 100 && rect.bottom >= 100;
//         }
//         return false;
//       });
//       if (currentSection) setActiveSection(currentSection);

//       // Check for visible sections for animations
//       sections.forEach(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           if (rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0) {
//             setVisibleSections(prev => new Set([...prev, section]));
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const skills = [
//     { name: 'Java', category: 'backend', icon: '☕', color: 'from-amber-400 to-orange-500' },
//     { name: 'C++', category: 'backend', icon: '⚡', color: 'from-blue-400 to-indigo-500' },
//     { name: 'HTML', category: 'frontend', icon: '🌐', color: 'from-orange-400 to-red-500' },
//     { name: 'CSS', category: 'frontend', icon: '🎨', color: 'from-blue-400 to-cyan-500' },
//     { name: 'JavaScript', category: 'frontend', icon: '📜', color: 'from-yellow-400 to-yellow-500' },
//     { name: 'React', category: 'frontend', icon: '⚛️', color: 'from-cyan-400 to-blue-500' },
//     { name: 'Node.js', category: 'backend', icon: '🟢', color: 'from-green-400 to-green-600' },
//     { name: 'Express', category: 'backend', icon: '🚀', color: 'from-gray-400 to-gray-600' },
//     { name: 'MongoDB', category: 'database', icon: '🍃', color: 'from-green-400 to-emerald-500' },
//     { name: 'SQL', category: 'database', icon: '🗄️', color: 'from-blue-400 to-blue-600' },
//     { name: 'PostgreSQL', category: 'database', icon: '🐘', color: 'from-indigo-400 to-blue-600' },
//     { name: 'Flutter', category: 'mobile', icon: '💙', color: 'from-sky-400 to-blue-500' },
//     { name: 'Firebase', category: 'cloud', icon: '🔥', color: 'from-orange-400 to-red-500', }
//   ];

//   const skillCategories = {
//     frontend: { name: 'Frontend', color: 'from-emerald-400 to-teal-500' },
//     backend: { name: 'Backend', color: 'from-violet-400 to-purple-500' },
//     database: { name: 'Database', color: 'from-orange-400 to-red-500' },
//     mobile: { name: 'Mobile', color: 'from-pink-400 to-rose-500' },
//     cloud: { name: 'Cloud', color: 'from-cyan-400 to-blue-500' }
//   };

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     element?.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
//       {/* Navigation */}
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50">
//         <div className="max-w-6xl mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
//               Sameer Srivastava
//             </div>
//             <div className="hidden md:flex space-x-8">
//               {['Home', 'About', 'Skills', 'Education', 'Contact'].map((item) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className={`px-3 py-2 rounded-lg transition-all duration-300 ${
//                     activeSection === item.toLowerCase()
//                       ? 'text-emerald-400 bg-emerald-400/10 shadow-lg shadow-emerald-400/20'
//                       : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
//                   }`}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen flex items-center justify-center relative">
//         <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-slate-950 to-teal-900/30"></div>
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
//         <div className="relative z-10 text-center px-6">
//           <div className={`transform transition-all duration-1000 ${
//             isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
//               Sameer Srivastava
//             </h1>
//             <p className="text-xl md:text-2xl text-slate-300 mb-8">
//               Full Stack Developer & Software Engineer
//             </p>
//             <div className="flex justify-center space-x-6 mb-12">
//               <a href="mailto:sameersrivastava7646@gmail.com" 
//                  className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-emerald-500/25">
//                 <Mail size={24} />
//               </a>
//               <a href="https://github.com/sam-sri29" target="_blank" rel="noopener noreferrer"
//                  className="p-3 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-slate-500/25">
//                 <Github size={24} />
//               </a>
//               <a href="https://www.linkedin.com/in/samsri29" target="_blank" rel="noopener noreferrer"
//                  className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-purple-500/25">
//                 <Linkedin size={24} />
//               </a>
//             </div>
//           </div>
//         </div>
//         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <ChevronDown size={32} className="text-slate-400" />
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 px-6">
//         <div className="max-w-4xl mx-auto">
//           <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('about') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             About Me
//           </h2>
//           <div className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 transform transition-all duration-1000 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/30 hover:bg-slate-800/60 ${
//             visibleSections.has('about') ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-20 opacity-0 rotate-3'
//           }`} 
//           style={{ transitionDelay: '200ms' }}>
//             <p className="text-lg text-slate-300 leading-relaxed text-center">
//               I'm a passionate full-stack developer with expertise in modern web technologies and mobile development. 
//               With a strong foundation in both frontend and backend technologies, I love creating efficient, 
//               scalable solutions that solve real-world problems. My journey in software development has equipped me 
//               with a diverse skill set spanning from traditional programming languages to cutting-edge frameworks.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="py-20 px-6 bg-slate-900/50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('skills') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             Tech Stack
//           </h2>
          
//           {Object.entries(skillCategories).map(([category, info], categoryIndex) => (
//             <div key={category} className={`mb-8 transform transition-all duration-1000 ${
//               visibleSections.has('skills') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
//             }`} style={{ transitionDelay: `${categoryIndex * 200}ms` }}>
//               <h3 className={`text-2xl font-semibold mb-4 bg-gradient-to-r ${info.color} bg-clip-text text-transparent`}>
//                 {info.name}
//               </h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
//                 {skills
//                   .filter(skill => skill.category === category)
//                   .map((skill, index) => (
//                     <div
//                       key={skill.name}
//                       className={`bg-slate-800/40 backdrop-blur-sm rounded-lg p-4 border border-slate-700/50 hover:border-slate-600/70 transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 hover:rotate-1 group cursor-pointer hover:shadow-2xl hover:shadow-emerald-500/5 ${
//                         visibleSections.has('skills') 
//                           ? 'translate-y-0 opacity-100 scale-100' 
//                           : 'translate-y-10 opacity-0 scale-75'
//                       }`}
//                       style={{ 
//                         transitionDelay: `${(categoryIndex * 200) + (index * 100)}ms`,
//                         animation: visibleSections.has('skills') ? `float ${2 + (index * 0.2)}s ease-in-out infinite` : 'none'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(20, 184, 166, 0.1))';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.background = '';
//                       }}
//                     >
//                       <div className="flex flex-col items-center">
//                         <div className={`w-12 h-12 mb-3 flex items-center justify-center rounded-lg bg-gradient-to-r ${skill.color} text-white text-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
//                           {skill.icon}
//                         </div>
//                         <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors duration-300">
//                           {skill.name}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           ))}
//         </div>
//         <style jsx>{`
//           @keyframes float {
//             0%, 100% { transform: translateY(0px) rotate(0deg); }
//             50% { transform: translateY(-10px) rotate(1deg); }
//           }
//         `}</style>
//       </section>

//       {/* Education Section */}
//       <section id="education" className="py-20 px-6">
//         <div className="max-w-4xl mx-auto">
//           <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('education') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             Education
//           </h2>
//           <div className="space-y-6">
//             {[
//               {
//                 title: "Bachelor of Computer Applications (BCA)",
//                 school: "CIMAGE",
//                 period: "Current",
//                 grade: null
//               },
//               {
//                 title: "Intermediate (12th)",
//                 school: "St Joseph's High School, CBSE",
//                 period: "Completed",
//                 grade: "77%"
//               },
//               {
//                 title: "Matriculation (10th)",
//                 school: "St Joseph's High School, CBSE",
//                 period: "Completed",
//                 grade: "73.6%"
//               }
//             ].map((edu, index) => (
//               <div 
//                 key={index}
//                 className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 transform transition-all duration-1000 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/10 hover:border-emerald-500/30 hover:bg-slate-800/60 cursor-pointer group ${
//                   visibleSections.has('education') 
//                     ? 'translate-x-0 opacity-100 rotate-0' 
//                     : index % 2 === 0 
//                       ? 'translate-x-20 opacity-0 rotate-2' 
//                       : '-translate-x-20 opacity-0 -rotate-2'
//                 }`}
//                 style={{ 
//                   transitionDelay: `${index * 200}ms`,
//                   animation: visibleSections.has('education') ? `cardFloat ${3 + (index * 0.5)}s ease-in-out infinite` : 'none'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.transform = 'scale(1.05) rotateY(5deg)';
//                   e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(16, 185, 129, 0.15)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = '';
//                   e.currentTarget.style.boxShadow = '';
//                 }}
//               >
//                 <div className="flex flex-col md:flex-row md:justify-between md:items-start">
//                   <div className="relative">
//                     <div className="absolute -left-2 top-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-teal-400 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500"></div>
//                     <h3 className="text-xl font-semibold text-emerald-400 mb-2 group-hover:text-emerald-300 transition-colors duration-300">
//                       {edu.title}
//                     </h3>
//                     <p className="text-slate-300 mb-2 group-hover:text-white transition-colors duration-300">
//                       {edu.school}
//                     </p>
//                     {edu.grade && (
//                       <p className="text-teal-400 font-medium group-hover:text-teal-300 transition-colors duration-300">
//                         {edu.grade}
//                       </p>
//                     )}
//                   </div>
//                   <div className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300">
//                     {edu.period}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//         <style jsx>{`
//           @keyframes cardFloat {
//             0%, 100% { transform: translateY(0px) rotateX(0deg); }
//             50% { transform: translateY(-8px) rotateX(2deg); }
//           }
//         `}</style>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-20 px-6 bg-slate-900/50">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className={`text-4xl font-bold mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('contact') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             Get In Touch
//           </h2>
//           <div className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 transform transition-all duration-1000 hover:shadow-2xl hover:shadow-emerald-500/10 ${
//             visibleSections.has('contact') ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
//           }`} style={{ transitionDelay: '200ms' }}>
//             <p className="text-lg text-slate-300 mb-8">
//               I'm always interested in new opportunities and collaborations. 
//               Feel free to reach out if you'd like to work together!
//             </p>
//             <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
//               {[
//                 {
//                   href: "mailto:sameersrivastava7646@gmail.com",
//                   icon: Mail,
//                   text: "Email Me",
//                   className: "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
//                 },
//                 {
//                   href: "https://github.com/sam-sri29",
//                   icon: Github,
//                   text: "GitHub",
//                   className: "bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500"
//                 },
//                 {
//                   href: "https://www.linkedin.com/in/samsri29",
//                   icon: Linkedin,
//                   text: "LinkedIn",
//                   className: "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
//                 }
//               ].map((contact, index) => {
//                 const IconComponent = contact.icon;
//                 return (
//                   <a 
//                     key={index}
//                     href={contact.href}
//                     target={contact.href.startsWith('http') ? '_blank' : undefined}
//                     rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
//                     className={`flex items-center space-x-3 ${contact.className} px-6 py-3 rounded-lg transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:rotate-1 group shadow-lg hover:shadow-2xl ${
//                       visibleSections.has('contact') 
//                         ? 'translate-x-0 opacity-100' 
//                         : 'translate-x-10 opacity-0'
//                     }`}
//                     style={{ 
//                       transitionDelay: `${400 + (index * 150)}ms`
//                     }}
//                   >
//                     <IconComponent size={20} className="group-hover:rotate-12 group-hover:scale-125 transition-all duration-300" />
//                     <span className="group-hover:text-white transition-colors duration-300">{contact.text}</span>
//                   </a>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-8 px-6 border-t border-slate-800/50">
//         <div className="max-w-6xl mx-auto text-center">
//           <p className="text-slate-400">
//             © 2025 Sameer Srivastava. Built with React and passion.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Portfolio;



// import React, { useState, useEffect } from 'react';
// import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

// const Portfolio = () => {
//   const [isVisible, setIsVisible] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');
//   const [visibleSections, setVisibleSections] = useState(new Set());

//   useEffect(() => {
//     setIsVisible(true);
    
//     const handleScroll = () => {
//       const sections = ['home', 'about', 'skills', 'education', 'contact'];
//       const currentSection = sections.find(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           return rect.top <= 100 && rect.bottom >= 100;
//         }
//         return false;
//       });
//       if (currentSection) setActiveSection(currentSection);

//       // Check for visible sections for animations
//       sections.forEach(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           if (rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0) {
//             setVisibleSections(prev => new Set([...prev, section]));
//           }
//         }
//       });
//     };

//     window.addEventListener('scroll', handleScroll);
//     handleScroll();
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const skills = [
//     { name: 'Java', category: 'backend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-amber-400 to-orange-500' },
//     { name: 'C++', category: 'backend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-blue-400 to-indigo-500' },
//     { name: 'HTML', category: 'frontend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-orange-400 to-red-500' },
//     { name: 'CSS', category: 'frontend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-blue-400 to-cyan-500' },
//     { name: 'JavaScript', category: 'frontend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-yellow-400 to-yellow-500' },
//     { name: 'React', category: 'frontend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-cyan-400 to-blue-500' },
//     { name: 'Node.js', category: 'backend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-green-400 to-green-600' },
//     { name: 'Express', category: 'backend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-gray-400 to-gray-600' },
//     { name: 'MongoDB', category: 'database', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-green-400 to-emerald-500' },
//     { name: 'SQL', category: 'database', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-blue-400 to-blue-600' },
//     { name: 'PostgreSQL', category: 'database', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-indigo-400 to-blue-600' },
//     { name: 'Flutter', category: 'mobile', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-sky-400 to-blue-500' },
//     { name: 'Firebase', category: 'cloud', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-orange-400 to-red-500' }
//   ];

//   const skillCategories = {
//     frontend: { name: 'Frontend', color: 'from-emerald-400 to-teal-500' },
//     backend: { name: 'Backend', color: 'from-violet-400 to-purple-500' },
//     database: { name: 'Database', color: 'from-orange-400 to-red-500' },
//     mobile: { name: 'Mobile', color: 'from-pink-400 to-rose-500' },
//     cloud: { name: 'Cloud', color: 'from-cyan-400 to-blue-500' }
//   };

//   const scrollToSection = (sectionId) => {
//     const element = document.getElementById(sectionId);
//     element?.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
//       {/* Navigation */}
//       <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50">
//         <div className="max-w-6xl mx-auto px-6 py-4">
//           <div className="flex justify-between items-center">
//             <div className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
//               Sameer Srivastava
//             </div>
//             <div className="hidden md:flex space-x-8">
//               {['Home', 'About', 'Skills', 'Education', 'Contact'].map((item) => (
//                 <button
//                   key={item}
//                   onClick={() => scrollToSection(item.toLowerCase())}
//                   className={`px-3 py-2 rounded-lg transition-all duration-300 ${
//                     activeSection === item.toLowerCase()
//                       ? 'text-emerald-400 bg-emerald-400/10 shadow-lg shadow-emerald-400/20'
//                       : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
//                   }`}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Hero Section */}
//       <section id="home" className="min-h-screen flex items-center justify-center relative">
//         <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-slate-950 to-teal-900/30"></div>
//         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
//         <div className="relative z-10 text-center px-6">
//           <div className={`transform transition-all duration-1000 ${
//             isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
//               Sameer Srivastava
//             </h1>
//             <p className="text-xl md:text-2xl text-slate-300 mb-8">
//               Full Stack Developer & Software Engineer
//             </p>
//             <div className="flex justify-center space-x-6 mb-12">
//               <a href="mailto:sameersrivastava7646@gmail.com" 
//                  className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-emerald-500/25">
//                 <Mail size={24} />
//               </a>
//               <a href="https://github.com/sam-sri29" target="_blank" rel="noopener noreferrer"
//                  className="p-3 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-slate-500/25">
//                 <Github size={24} />
//               </a>
//               <a href="https://www.linkedin.com/in/samsri29" target="_blank" rel="noopener noreferrer"
//                  className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-purple-500/25">
//                 <Linkedin size={24} />
//               </a>
//             </div>
//           </div>
//         </div>
//         <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
//           <ChevronDown size={32} className="text-slate-400" />
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 px-6">
//         <div className="max-w-4xl mx-auto">
//           <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('about') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             About Me
//           </h2>
//           <div className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 transform transition-all duration-1000 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/30 hover:bg-slate-800/60 ${
//             visibleSections.has('about') ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-20 opacity-0 rotate-3'
//           }`} 
//           style={{ transitionDelay: '200ms' }}>
//             <p className="text-lg text-slate-300 leading-relaxed text-center">
//               I'm a passionate full-stack developer with expertise in modern web technologies and mobile development. 
//               With a strong foundation in both frontend and backend technologies, I love creating efficient, 
//               scalable solutions that solve real-world problems. My journey in software development has equipped me 
//               with a diverse skill set spanning from traditional programming languages to cutting-edge frameworks.
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* Skills Section */}
//       <section id="skills" className="py-20 px-6 bg-slate-900/50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('skills') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             Tech Stack
//           </h2>
          
//           {Object.entries(skillCategories).map(([category, info], categoryIndex) => (
//             <div key={category} className={`mb-8 transform transition-all duration-1000 ${
//               visibleSections.has('skills') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
//             }`} style={{ transitionDelay: `${categoryIndex * 200}ms` }}>
//               <h3 className={`text-2xl font-semibold mb-4 bg-gradient-to-r ${info.color} bg-clip-text text-transparent`}>
//                 {info.name}
//               </h3>
//               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
//                 {skills
//                   .filter(skill => skill.category === category)
//                   .map((skill, index) => (
//                     <div
//                       key={skill.name}
//                       className={`bg-slate-800/40 backdrop-blur-sm rounded-lg p-4 border border-slate-700/50 hover:border-slate-600/70 transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 hover:rotate-1 group cursor-pointer hover:shadow-2xl hover:shadow-emerald-500/5 ${
//                         visibleSections.has('skills') 
//                           ? 'translate-y-0 opacity-100 scale-100' 
//                           : 'translate-y-10 opacity-0 scale-75'
//                       }`}
//                       style={{ 
//                         transitionDelay: `${(categoryIndex * 200) + (index * 100)}ms`,
//                         animation: visibleSections.has('skills') ? `float ${2 + (index * 0.2)}s ease-in-out infinite` : 'none'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(20, 184, 166, 0.1))';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.background = '';
//                       }}
//                     >
//                       <div className="flex flex-col items-center">
//                         <div className={`w-12 h-12 mb-3 flex items-center justify-center rounded-lg bg-gradient-to-r ${skill.color} p-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
//                           <img 
//                             src={skill.img} 
//                             alt={skill.name} 
//                             className="w-full h-full object-contain filter brightness-0 invert"
//                           />
//                         </div>
//                         <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors duration-300">
//                           {skill.name}
//                         </span>
//                       </div>
//                     </div>
//                   ))}
//               </div>
//             </div>
//           ))}
//         </div>
//         <style jsx>{`
//           @keyframes float {
//             0%, 100% { transform: translateY(0px) rotate(0deg); }
//             50% { transform: translateY(-10px) rotate(1deg); }
//           }
//         `}</style>
//       </section>

//       {/* Education Section */}
//       <section id="education" className="py-20 px-6">
//         <div className="max-w-4xl mx-auto">
//           <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('education') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             Education
//           </h2>
//           <div className="space-y-6">
//             {[
//               {
//                 title: "Bachelor of Computer Applications (BCA)",
//                 school: "CIMAGE",
//                 period: "Current",
//                 grade: null
//               },
//               {
//                 title: "Intermediate (12th)",
//                 school: "St Joseph's High School, CBSE",
//                 period: "Completed",
//                 grade: "77%"
//               },
//               {
//                 title: "Matriculation (10th)",
//                 school: "St Joseph's High School, CBSE",
//                 period: "Completed",
//                 grade: "73.6%"
//               }
//             ].map((edu, index) => (
//               <div 
//                 key={index}
//                 className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 transform transition-all duration-1000 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/10 hover:border-emerald-500/30 hover:bg-slate-800/60 cursor-pointer group ${
//                   visibleSections.has('education') 
//                     ? 'translate-x-0 opacity-100 rotate-0' 
//                     : index % 2 === 0 
//                       ? 'translate-x-20 opacity-0 rotate-2' 
//                       : '-translate-x-20 opacity-0 -rotate-2'
//                 }`}
//                 style={{ 
//                   transitionDelay: `${index * 200}ms`,
//                   animation: visibleSections.has('education') ? `cardFloat ${3 + (index * 0.5)}s ease-in-out infinite` : 'none'
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.transform = 'scale(1.05) rotateY(5deg)';
//                   e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(16, 185, 129, 0.15)';
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.transform = '';
//                   e.currentTarget.style.boxShadow = '';
//                 }}
//               >
//                 <div className="flex flex-col md:flex-row md:justify-between md:items-start">
//                   <div className="relative">
//                     <div className="absolute -left-2 top-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-teal-400 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500"></div>
//                     <h3 className="text-xl font-semibold text-emerald-400 mb-2 group-hover:text-emerald-300 transition-colors duration-300">
//                       {edu.title}
//                     </h3>
//                     <p className="text-slate-300 mb-2 group-hover:text-white transition-colors duration-300">
//                       {edu.school}
//                     </p>
//                     {edu.grade && (
//                       <p className="text-teal-400 font-medium group-hover:text-teal-300 transition-colors duration-300">
//                         {edu.grade}
//                       </p>
//                     )}
//                   </div>
//                   <div className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300">
//                     {edu.period}
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//         <style jsx>{`
//           @keyframes cardFloat {
//             0%, 100% { transform: translateY(0px) rotateX(0deg); }
//             50% { transform: translateY(-8px) rotateX(2deg); }
//           }
//         `}</style>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-20 px-6 bg-slate-900/50">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className={`text-4xl font-bold mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
//             visibleSections.has('contact') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
//           }`}>
//             Get In Touch
//           </h2>
//           <div className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 transform transition-all duration-1000 hover:shadow-2xl hover:shadow-emerald-500/10 ${
//             visibleSections.has('contact') ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
//           }`} style={{ transitionDelay: '200ms' }}>
//             <p className="text-lg text-slate-300 mb-8">
//               I'm always interested in new opportunities and collaborations. 
//               Feel free to reach out if you'd like to work together!
//             </p>
//             <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
//               {[
//                 {
//                   href: "mailto:sameersrivastava7646@gmail.com",
//                   icon: Mail,
//                   text: "Email Me",
//                   className: "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
//                 },
//                 {
//                   href: "https://github.com/sam-sri29",
//                   icon: Github,
//                   text: "GitHub",
//                   className: "bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500"
//                 },
//                 {
//                   href: "https://www.linkedin.com/in/samsri29",
//                   icon: Linkedin,
//                   text: "LinkedIn",
//                   className: "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
//                 }
//               ].map((contact, index) => {
//                 const IconComponent = contact.icon;
//                 return (
//                   <a 
//                     key={index}
//                     href={contact.href}
//                     target={contact.href.startsWith('http') ? '_blank' : undefined}
//                     rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
//                     className={`flex items-center space-x-3 ${contact.className} px-6 py-3 rounded-lg transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:rotate-1 group shadow-lg hover:shadow-2xl ${
//                       visibleSections.has('contact') 
//                         ? 'translate-x-0 opacity-100' 
//                         : 'translate-x-10 opacity-0'
//                     }`}
//                     style={{ 
//                       transitionDelay: `${400 + (index * 150)}ms`
//                     }}
//                   >
//                     <IconComponent size={20} className="group-hover:rotate-12 group-hover:scale-125 transition-all duration-300" />
//                     <span className="group-hover:text-white transition-colors duration-300">{contact.text}</span>
//                   </a>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-8 px-6 border-t border-slate-800/50">
//         <div className="max-w-6xl mx-auto text-center">
//           <p className="text-slate-400">
//             © 2025 Sameer Srivastava. Built with React and passion.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Portfolio;


import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    setIsVisible(true);
    
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'education', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) setActiveSection(currentSection);

      // Check for visible sections for animations
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0) {
            setVisibleSections(prev => new Set([...prev, section]));
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = [
    { name: 'Java', category: 'backend', img: 'https://static.vecteezy.com/system/resources/previews/048/332/150/non_2x/java-programming-language-java-logo-free-png.png', color: 'from-amber-400 to-orange-500' },
    { name: 'HTML', category: 'frontend', img: 'https://cdn-icons-png.flaticon.com/512/3128/3128323.png', color: 'from-orange-400 to-red-500' },
    { name: 'CSS', category: 'frontend', img: 'https://ultimatecourses.com/assets/category/css-fcba6b473cb1125595dc28163be24eb673907258b5f6f6c82967a0587a9df20c.svg', color: 'from-blue-400 to-cyan-500' },
    { name: 'JavaScript', category: 'frontend', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo-CMWAPR7oga60DiVf-jbT0npChSJyxp6VQ&s', color: 'from-yellow-400 to-yellow-500' },
    { name: 'React', category: 'frontend', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s', color: 'from-cyan-400 to-blue-500' },
    { name: 'Node.js', category: 'backend', img: 'https://s3.eu-west-1.amazonaws.com/images.tutorialedge.net/images/node.png', color: 'from-green-400 to-green-600' },
    { name: 'Express', category: 'backend', img: 'https://ajeetchaulagain.com/static/7cb4af597964b0911fe71cb2f8148d64/87351/express-js.png', color: 'from-gray-400 to-gray-600' },
    { name: 'MongoDB', category: 'database', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2ZYtHv2OLXmthRPbkmENZRXuqBVDwlsrZ1A&s', color: 'from-green-400 to-emerald-500' },
    { name: 'SQL', category: 'database', img: 'https://www.techmonitor.ai/wp-content/uploads/sites/29/2016/06/SQL.png', color: 'from-blue-400 to-blue-600' },
    { name: 'PostgreSQL', category: 'database', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Postgresql_elephant.svg/1163px-Postgresql_elephant.svg.png', color: 'from-indigo-400 to-blue-600' },
    { name: 'Flutter', category: 'mobile', img: 'https://docs.flutter.dev/assets/images/flutter-logo-sharing.png', color: 'from-sky-400 to-blue-500' },
    { name: 'Firebase', category: 'cloud', img: 'https://firebase.google.com/downloads/brand-guidelines/PNG/logo-logomark.png', color: 'from-orange-400 to-red-500' }
  ];

  const skillCategories = {
    frontend: { name: 'Frontend', color: 'from-emerald-400 to-teal-500' },
    backend: { name: 'Backend', color: 'from-violet-400 to-purple-500' },
    database: { name: 'Database', color: 'from-orange-400 to-red-500' },
    mobile: { name: 'Mobile', color: 'from-pink-400 to-rose-500' },
    cloud: { name: 'Cloud', color: 'from-cyan-400 to-blue-500' }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Sameer Srivastava
            </div>
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Skills', 'Education', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-3 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === item.toLowerCase()
                      ? 'text-emerald-400 bg-emerald-400/10 shadow-lg shadow-emerald-400/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-slate-950 to-teal-900/30"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
        <div className="relative z-10 text-center px-6">
          <div className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Sameer Srivastava
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8">
              Full Stack Developer & Software Engineer
            </p>
            <div className="flex justify-center space-x-6 mb-12">
              <a href="mailto:sameersrivastava7646@gmail.com" 
                 className="p-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-emerald-500/25">
                <Mail size={24} />
              </a>
              <a href="https://github.com/sam-sri29" target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-slate-500/25">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/samsri29" target="_blank" rel="noopener noreferrer"
                 className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg shadow-purple-500/25">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-slate-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
            visibleSections.has('about') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            About Me
          </h2>
          <div className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 transform transition-all duration-1000 hover:scale-105 hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/30 hover:bg-slate-800/60 ${
            visibleSections.has('about') ? 'translate-y-0 opacity-100 rotate-0' : 'translate-y-20 opacity-0 rotate-3'
          }`} 
          style={{ transitionDelay: '200ms' }}>
            <p className="text-lg text-slate-300 leading-relaxed text-center">
              I'm a passionate full-stack developer with expertise in modern web technologies and mobile development. 
              With a strong foundation in both frontend and backend technologies, I love creating efficient, 
              scalable solutions that solve real-world problems. My journey in software development has equipped me 
              with a diverse skill set spanning from traditional programming languages to cutting-edge frameworks.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
            visibleSections.has('skills') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Tech Stack
          </h2>
          
          {Object.entries(skillCategories).map(([category, info], categoryIndex) => (
            <div key={category} className={`mb-8 transform transition-all duration-1000 ${
              visibleSections.has('skills') ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
            }`} style={{ transitionDelay: `${categoryIndex * 200}ms` }}>
              <h3 className={`text-2xl font-semibold mb-4 bg-gradient-to-r ${info.color} bg-clip-text text-transparent`}>
                {info.name}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {skills
                  .filter(skill => skill.category === category)
                  .map((skill, index) => (
                    <div
                      key={skill.name}
                      className={`bg-slate-800/40 backdrop-blur-sm rounded-lg p-4 border border-slate-700/50 hover:border-slate-600/70 transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 hover:rotate-1 group cursor-pointer hover:shadow-2xl hover:shadow-emerald-500/5 ${
                        visibleSections.has('skills') 
                          ? 'translate-y-0 opacity-100 scale-100' 
                          : 'translate-y-10 opacity-0 scale-75'
                      }`}
                      style={{ 
                        transitionDelay: `${(categoryIndex * 200) + (index * 100)}ms`,
                        animation: visibleSections.has('skills') ? `float ${2 + (index * 0.2)}s ease-in-out infinite` : 'none'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(20, 184, 166, 0.1))';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '';
                      }}
                    >
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 mb-3 flex items-center justify-center rounded-lg bg-gradient-to-r ${skill.color} p-2 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 shadow-lg`}>
                          <img 
                            src={skill.img} 
                            alt={skill.name} 
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors duration-300">
                          {skill.name}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(1deg); }
          }
        `}</style>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className={`text-4xl font-bold text-center mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
            visibleSections.has('education') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Education
          </h2>
          <div className="space-y-6">
            {[
              {
                title: "Bachelor of Computer Applications (BCA)",
                school: "CIMAGE | 2022-2025",
                period: "Completed",
                grade: null
              },
              {
                title: "Intermediate (12th)",
                school: "St Joseph's High School | CBSE | 2021-2022",
                period: "Completed",
                grade: "77%"
              },
              {
                title: "Matriculation (10th)",
                school: "St Joseph's High School | CBSE | 2020-2021",
                period: "Completed",
                grade: "73.6%"
              }
            ].map((edu, index) => (
              <div 
                key={index}
                className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 transform transition-all duration-1000 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/10 hover:border-emerald-500/30 hover:bg-slate-800/60 cursor-pointer group ${
                  visibleSections.has('education') 
                    ? 'translate-x-0 opacity-100 rotate-0' 
                    : index % 2 === 0 
                      ? 'translate-x-20 opacity-0 rotate-2' 
                      : '-translate-x-20 opacity-0 -rotate-2'
                }`}
                style={{ 
                  transitionDelay: `${index * 200}ms`,
                  animation: visibleSections.has('education') ? `cardFloat ${3 + (index * 0.5)}s ease-in-out infinite` : 'none'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05) rotateY(5deg)';
                  e.currentTarget.style.boxShadow = '0 25px 50px -12px rgba(16, 185, 129, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = '';
                  e.currentTarget.style.boxShadow = '';
                }}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                  <div className="relative">
                    <div className="absolute -left-2 top-0 w-1 h-full bg-gradient-to-b from-emerald-400 to-teal-400 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-500"></div>
                    <h3 className="text-xl font-semibold text-emerald-400 mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                      {edu.title}
                    </h3>
                    <p className="text-slate-300 mb-2 group-hover:text-white transition-colors duration-300">
                      {edu.school}
                    </p>
                    {edu.grade && (
                      <p className="text-teal-400 font-medium group-hover:text-teal-300 transition-colors duration-300">
                        {edu.grade}
                      </p>
                    )}
                  </div>
                  <div className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-300">
                    {edu.period}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <style jsx>{`
          @keyframes cardFloat {
            0%, 100% { transform: translateY(0px) rotateX(0deg); }
            50% { transform: translateY(-8px) rotateX(2deg); }
          }
        `}</style>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className={`text-4xl font-bold mb-12 bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent transform transition-all duration-1000 ${
            visibleSections.has('contact') ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            Get In Touch
          </h2>
          <div className={`bg-slate-800/40 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50 transform transition-all duration-1000 hover:shadow-2xl hover:shadow-emerald-500/10 ${
            visibleSections.has('contact') ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'
          }`} style={{ transitionDelay: '200ms' }}>
            <p className="text-lg text-slate-300 mb-8">
              I'm always interested in new opportunities and collaborations. 
              Feel free to reach out if you'd like to work together!
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8">
              {[
                {
                  href: "mailto:sameersrivastava7646@gmail.com",
                  icon: Mail,
                  text: "Email Me",
                  className: "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600"
                },
                {
                  href: "https://github.com/sam-sri29",
                  icon: Github,
                  text: "GitHub",
                  className: "bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500"
                },
                {
                  href: "https://www.linkedin.com/in/samsri29",
                  icon: Linkedin,
                  text: "LinkedIn",
                  className: "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                }
              ].map((contact, index) => {
                const IconComponent = contact.icon;
                return (
                  <a 
                    key={index}
                    href={contact.href}
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`flex items-center space-x-3 ${contact.className} px-6 py-3 rounded-lg transition-all duration-500 transform hover:scale-110 hover:-translate-y-1 hover:rotate-1 group shadow-lg hover:shadow-2xl ${
                      visibleSections.has('contact') 
                        ? 'translate-x-0 opacity-100' 
                        : 'translate-x-10 opacity-0'
                    }`}
                    style={{ 
                      transitionDelay: `${400 + (index * 150)}ms`
                    }}
                  >
                    <IconComponent size={20} className="group-hover:rotate-12 group-hover:scale-125 transition-all duration-300" />
                    <span className="group-hover:text-white transition-colors duration-300">{contact.text}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">
            © 2025 Sameer Srivastava. Built with React and passion.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;