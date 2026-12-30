import React from 'react';

const customStyles = {
  bioPanel: {
    backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 20%)'
  },
  barcode: {
    height: '40px',
    width: '100%',
    backgroundImage: `repeating-linear-gradient(
      90deg,
      #111111 0px,
      #111111 2px,
      transparent 2px,
      transparent 4px,
      #111111 4px,
      #111111 5px,
      transparent 5px,
      transparent 9px
    )`
  },
  cardDivider: {
    height: '2px',
    backgroundImage: 'linear-gradient(to right, #111111 33%, rgba(255,255,255,0) 0%)',
    backgroundPosition: 'bottom',
    backgroundSize: '8px 1px',
    backgroundRepeat: 'repeat-x'
  }
};

const BioPanel = () => {
  return (
    <aside
      className="bg-[#FF4D00] rounded-[24px] p-8 h-auto md:h-full flex flex-col justify-between gap-6 text-[#111111] overflow-hidden"
      style={customStyles.bioPanel}
    >
      <div>
        <div className="flex justify-between items-center border-b border-[#111111] pb-4 mb-8">
          <span className="font-medium text-sm">EST. 2021</span>
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[rgba(0,0,0,0.2)]"></div>
            <div className="w-3 h-3 rounded-full bg-white"></div>
          </div>
        </div>

        <div className="mb-8">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl leading-none mb-4 tracking-[-1px]">
            Teja S
          </h1>
          <span className="text-sm uppercase tracking-wider opacity-80 block">Senior Software Engineer</span>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t-2 border-dotted border-[#111111] pt-8">
          <div>
            <span className="block text-[11px] uppercase mb-1 opacity-70">Experience</span>
            <strong className="text-2xl font-normal">~6 years</strong>
          </div>
          <div className="col-span-2">
            <span className="block text-[11px] uppercase mb-1 opacity-70">Stack</span>
            <strong className="block text-lg font-normal leading-snug">
              <span className="block">React · Next.js</span>
              <span className="block">TypeScript · Python</span>
            </strong>
          </div>
          <div className="col-span-2">
            <span className="block text-[11px] uppercase mb-1 opacity-70">Location</span>
            <strong className="text-2xl font-normal">Remote, India</strong>
          </div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="text-[11px] font-bold uppercase flex items-center gap-1.5 mb-2">
          <span className="w-2 h-2 bg-[#111111] rounded-full"></span>
          CONTACT CARD
        </div>
        <div style={customStyles.barcode}></div>
        <div className="flex flex-col justify-between mt-1 text-[10px] font-mono mb-4">
          <a href="tel:+919686897181">+919686897181</a>
          <a href="mailto:tejaspvg@gmail.com">tejaspvg@gmail.com</a>
        </div>

        <a
          href="/Teja_Resume.pdf"
          download
          className="group flex items-center justify-center gap-2 bg-[#111111] text-[#E8E6E1] py-3 px-6 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#333] transition-colors mb-8 w-full"
        >
          <span>Download Resume</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-1 transition-transform">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
        </a>

        <div className="flex justify-center gap-4">
          <a href="https://github.com/Teja-s-au6" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="opacity-70 hover:opacity-100 transition-opacity">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/teja-s-945998245/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="opacity-70 hover:opacity-100 transition-opacity">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
        </div>
      </div>
    </aside>
  );
};

const NavBar = () => {
  const navItems = [
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-[#E8E6E1] rounded-full py-3 px-4 md:px-6 flex flex-wrap justify-center md:inline-flex w-auto gap-3 md:gap-8 self-start border border-[rgba(255,255,255,0.1)] sticky top-4 md:top-0 z-50 shadow-md mx-auto md:mx-0">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollToSection(item.id)}
          className="text-[13px] font-semibold text-[#111111] opacity-60 hover:opacity-100 transition-opacity uppercase tracking-wide cursor-pointer"
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
};

const SkillCard = ({ title, description, delay }) => {
  return (
    <div
      className="p-8 rounded-xl bg-[rgba(255,77,0,0.1)] animate-fadeInUp"
      style={{
        opacity: 0,
        transform: 'translateY(20px)',
        animation: `fadeInUp 0.6s ease forwards ${delay}s`
      }}
    >
      <h3 className="font-['Playfair_Display'] text-lg mb-4">{title}</h3>
      <p className="text-[13px] opacity-80 leading-relaxed">{description}</p>
    </div>
  );
};

const JobRow = ({ year, role, description, highlights = [], company, location, delay }) => {
  return (
    <div
      className="flex flex-col md:grid md:grid-cols-[96px_1fr_auto] md:items-baseline py-4 border-b border-[rgba(0,0,0,0.1)] last:border-b-0 gap-2 md:gap-0"
      style={{
        opacity: 0,
        transform: 'translateX(-20px)',
        animation: `slideInLeft 0.6s ease forwards ${delay}s`
      }}
    >
      <div className="font-semibold text-sm leading-snug">
        {year.split(' – ').map((part, idx, parts) => (
          <span key={idx} className="block">
            {idx < parts.length - 1 ? `${part} –` : part}
          </span>
        ))}
      </div>
      <div>
        <h3 className="font-['Playfair_Display'] text-xl font-semibold">{role}</h3>
        {description && <p className="text-[13px] opacity-70 mt-1">{description}</p>}
        {highlights.length > 0 && (
          <ul className="mt-2 list-disc pl-4 space-y-1.5 text-[13px] opacity-70 leading-relaxed">
            {highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="text-sm font-medium text-left md:text-right md:pl-4">
        {company}
        {location && <span className="block text-xs font-normal opacity-60">{location}</span>}
      </div>
    </div>
  );
};

const ProjectCard = ({ label, title, techs, description, link, image }) => {
  return (
    <article className="bg-[#E8E6E1] rounded-[24px] overflow-hidden flex flex-col relative transition-transform duration-300 hover:-translate-y-1 h-full">
      <div className="h-60 bg-[#dcdad5] relative overflow-hidden group">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="w-full h-full bg-[#ccc] flex items-center justify-center text-[#555]">
            Project Image
          </div>
        )}
        <div className="absolute top-5 right-5 w-8 h-8 bg-[#FF4D00] rounded-full z-10"></div>
      </div>

      <div
        className="mx-4 relative"
        style={customStyles.cardDivider}
      >
        <div className="absolute w-4 h-4 bg-[#111111] rounded-full -top-2 -left-6"></div>
        <div className="absolute w-4 h-4 bg-[#111111] rounded-full -top-2 -right-6"></div>
      </div>

      <div className="p-8 px-4 pb-4 flex flex-col flex-grow">
        <div className="flex justify-between items-center text-xs font-semibold text-[#111111] mb-2">
          <span className="opacity-60">{label}</span>
        </div>

        <h2 className="font-['Playfair_Display'] text-[32px] leading-tight mb-4 text-[#111111]">
          {title}
        </h2>

        {description && (
          <p className="text-[13px] opacity-70 mb-6 leading-relaxed">
            {description}
          </p>
        )}

        <div className="mt-auto flex justify-between items-end">
          <div className="flex flex-wrap gap-1.5">
            {techs.map((tech, idx) => (
              <span
                key={idx}
                className="text-[10px] uppercase border border-[rgba(0,0,0,0.2)] py-1 px-2 rounded-xl"
              >
                {tech}
              </span>
            ))}
          </div>
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`View ${title} on GitHub`} className="ml-2 w-8 h-8 flex items-center justify-center rounded-full border border-[#111111] hover:bg-[#111111] hover:text-white transition-colors">
              ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const SectionHeader = ({ children, style, id }) => {
  return (
    <div id={id} className="text-[#E8E6E1] font-['Playfair_Display'] text-2xl my-8 mb-4 flex items-center gap-4 scroll-mt-24" style={style}>
      {children}
      <div className="flex-grow h-px bg-[rgba(255,255,255,0.2)]"></div>
    </div>
  );
};

const ContactPanel = () => {
  return (
    <div id="contact" className="bg-[#E8E6E1] rounded-[24px] p-8 md:p-16 text-center flex flex-col items-center justify-center min-h-[300px] mt-16 scroll-mt-24">
      <div className="w-16 h-16 bg-[#FF4D00] rounded-full mb-8"></div>
      <h2 className="font-['Playfair_Display'] text-[42px] mb-4">Let's build together.</h2>
      <p className="mb-6 opacity-70 max-w-md leading-relaxed">
        Open to remote senior frontend and AI engineering roles.
      </p>
      <a href="mailto:tejaspvg@gmail.com" className="bg-transparent border border-[#111111] py-3 px-8 rounded-full text-sm uppercase tracking-wider cursor-pointer transition-all duration-200 hover:bg-[#111111] hover:text-white inline-block text-center">
        Get in touch
      </a>
    </div>
  );
};

const Portfolio = () => {

  const summary = 'Senior Software Engineer with nearly 6 years in React, Next.js and TypeScript, from full UI rebuilds to e-commerce apps and CRM integrations. Built a Shopify widget that brought in 37% of monthly new customers. Owns features end to end, including the Python backend, and mentors junior developers.';

  const skills = [
    { title: 'Languages', description: 'TypeScript, JavaScript, Python, HTML, CSS, SCSS', delay: 0 },
    { title: 'Frontend', description: 'React, Next.js, Redux Toolkit, Tailwind CSS, Material UI, Storybook, React Hook Form', delay: 0.1 },
    { title: 'Backend', description: 'Python, Node.js, Express, MongoDB, PostgreSQL', delay: 0.2 },
    { title: 'Integrations', description: 'Shopify (Checkout UI Extensions, Polaris, App Bridge, Admin API), Zoho CRM, Gorgias, REST APIs, GraphQL (Apollo)', delay: 0.3 },
    { title: 'Tools', description: 'Vite, Jest, Docker, AWS, Vercel, Git, ESLint, Claude Code', delay: 0.4 }
  ];

  const jobs = [
    {
      year: 'Aug 2024 – Nov 2026',
      role: 'Senior Software Engineer',
      company: 'Flowcart',
      location: 'Remote (Nairobi, Kenya)',
      highlights: [
        'Led the frontend revamp of the core product in React, JavaScript and Tailwind CSS, migrating all projects from Create React App to Vite and replacing Font Awesome with Lucide React, cutting build size by 40%.',
        'Solely built the storefront WhatsApp opt-in widget and Checkout UI Extension for the company’s Shopify app, bringing in 37% of monthly new customers and increasing monthly revenue by 30%.',
        'Cut the widget’s bundle size by over 70% by removing unused CSS and JavaScript, after a merchant raised page-speed concerns.',
        'Solely built the Zoho CRM and Gorgias integrations end to end, frontend and Python backend, extending the product into CRM and customer support tools.',
        'Expanded into backend development using Claude Code, delivering both integrations and smaller product features independently while backend developers stayed on other projects.'
      ],
      delay: 0
    },
    {
      year: 'Aug 2023 – Aug 2024',
      role: 'Senior Software Engineer',
      company: 'Yapsody',
      location: 'Remote (Mumbai, India)',
      highlights: [
        'Built the Event Discovery platform from the ground up in Next.js, React and TypeScript, including search, filters and event pages for ticket buyers.',
        'Kept the platform stable at 10k monthly visitors, peaking at 15k during busy ticket-sale periods, working with the SRE team.',
        'Led 2 junior developers, planning their daily work and reviewing all pull requests.'
      ],
      delay: 0.1
    },
    {
      year: 'Jul 2022 – Jul 2023',
      role: 'Frontend Developer',
      company: 'Riyalto',
      location: 'Remote (Gurugram, India)',
      highlights: [
        'Rebuilt the frontend of a B2B jewelry sourcing and manufacturing platform in React, TypeScript and Apollo GraphQL on an open-source base, including complex forms for custom jewelry specifications.',
        'Managed 1 junior developer and 2 interns; interviewed candidates and helped hire 3 team members.'
      ],
      delay: 0.2
    },
    {
      year: 'Jan 2021 – Jul 2022',
      role: 'Frontend Developer',
      company: 'SignalX',
      location: 'Remote (Hyderabad, India)',
      highlights: [
        'Sole frontend developer on the company’s SaaS product, owning feature development and bug fixes in React and Material UI. Started as Junior Frontend Developer (Jan 2021) and was promoted in Mar 2022.',
        'Built a peer-group benchmarking dashboard for PwC with interactive charts comparing companies across financial metrics.',
        'Built a vendor analysis tool for Alvarez & Marsal with geospatial maps and financial comparison views.',
        'Mentored 1 junior developer and 1 intern; named Employee of the Month (Aug 2021).'
      ],
      delay: 0.3
    }
  ];

  const projects = [
    {
      label: 'Early project · 2020',
      title: 'Home Seek',
      techs: ['MERN', 'Redux', 'Google/FB Auth', 'JWT'],
      description: 'A rental platform for bachelors and families, built with MongoDB, Express, React and Node.js. Includes Redux state management, Google, Facebook and JWT login, Razorpay payments and Google Maps location search.',
      link: 'https://github.com/Teja-s-au6/homeseek',
      image: '/homeseek.png'
    }
  ];

  return (
    <>
      <style>
        {`
          @keyframes fadeInUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes slideInLeft {
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
      <div className="bg-[#111111] text-[#111111] font-['Inter'] antialiased overflow-x-hidden">
        <div className="max-w-[1440px] mx-auto p-4 md:p-8 bg-[#111111] min-h-screen md:h-screen grid grid-cols-1 md:grid-cols-[320px_1fr] gap-4 md:gap-8 md:overflow-hidden">
          <BioPanel />

          <main className="flex flex-col gap-6 md:h-full h-auto md:overflow-y-auto overflow-visible pr-0 md:pr-2 pb-8 no-scrollbar scroll-smooth">
            <NavBar />

            <SectionHeader id="about">Summary</SectionHeader>

            <div className="bg-[#E8E6E1] rounded-[24px] p-6 md:p-8">
              <p className="text-sm leading-relaxed opacity-80">{summary}</p>
            </div>

            <SectionHeader id="experience" style={{ marginTop: '36px' }}>Career History</SectionHeader>

            <div className="bg-[#E8E6E1] rounded-[24px] p-6 md:p-8">
              {jobs.map((job, idx) => (
                <JobRow key={idx} {...job} />
              ))}
            </div>

            <SectionHeader id="skills" style={{ marginTop: '60px' }}>Skills & Expertise</SectionHeader>

            <div className="bg-[#E8E6E1] rounded-[24px] p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {skills.map((skill, idx) => (
                <SkillCard key={idx} {...skill} />
              ))}
            </div>

            <SectionHeader id="projects" style={{ marginTop: '60px' }}>Projects</SectionHeader>

            <div className="grid grid-cols-1 sm:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6 md:gap-8">
              {projects.map((project, idx) => (
                <ProjectCard key={idx} {...project} />
              ))}
            </div>

            <SectionHeader id="education" style={{ marginTop: '60px' }}>Education</SectionHeader>

            <div className="bg-[#E8E6E1] rounded-[24px] p-6 md:p-8">
              <JobRow
                year="2019"
                role="Bachelor of Engineering (Civil Engineering)"
                company="Dr. Ambedkar Institute of Technology"
                location="Bengaluru"
                delay={0}
              />
            </div>

            <ContactPanel />
          </main>
        </div>
      </div>
    </>
  );
};

export default Portfolio;