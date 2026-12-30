import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 'doom',
    screenshot: '/Doom.jpg',
    imageAlt: 'Doom, a Tamil voice assistant, shown on three phones',
    title: 'Doom',
    tagline: 'Tamil Voice Assistant for Android',
    desc: 'A personal assistant that wakes on “Hey Doom”, speaks Tamil, reads and replies to messages, handles calls and sets reminders by voice.',
    tags: ['Android', 'Kotlin', 'Voice AI', 'Gemini'],
    page: '/doom/',
  },
  {
    id: 'aari',
    screenshot: '/aari.jpg',
    imageAlt: 'Screenshot of the Aari Work website and admin portal',
    title: 'Aari Work Studio',
    tagline: 'Landing Page & Admin Portal',
    desc: 'Custom embroidery showcase with a landing page for customers and an admin panel to manage designs and inquiries.',
    tags: ['React', 'Admin Panel', 'Landing Page', 'Responsive'],
    liveUrl: 'https://aari-work-web.vercel.app/',
  },
  {
    id: 'sugar-admin',
    screenshot: '/Sugar-Admin.jpg',
    imageAlt: 'Screenshot of the Sugar sales and inventory admin panel',
    title: 'Sugar Admin Panel',
    tagline: 'Sales & Inventory Management',
    desc: 'Admin dashboard built to manage sugar stock, daily sales, orders, and business operations in one place.',
    tags: ['React', 'Dashboard', 'Inventory', 'Admin UI'],
    liveUrl: 'https://sugar-adminpannel.vercel.app/',
  },
  {
    id: 'isai',
    screenshot: '/Isai.jpg',
    imageAlt: 'Screenshot of the Isai ad-free music web app',
    title: 'Isai',
    tagline: 'Ad-Free Personal Music Web App',
    desc: 'Personal music streaming web app built for distraction-free listening with zero ads and a clean player.',
    tags: ['React', 'Audio Player', 'Ad-Free', 'Web App'],
    liveUrl: 'https://play-infinity.vercel.app/',
  },
];

// A page of this site opens in the same tab, a live site in a new one.
const linkTo = ({ page, liveUrl }) => (
  page ? { href: page } : { href: liveUrl, target: '_blank', rel: 'noopener noreferrer' }
);

export default function Projects() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const motion = gsap.matchMedia();
    motion.add({
      motion: '(prefers-reduced-motion: no-preference)',
      pointerFine: '(hover: hover) and (pointer: fine) and (min-width: 761px)',
    }, ({ conditions }) => {
      if (!conditions.motion) return undefined;

      const cards = section.querySelectorAll('.project-card');
      const pointerFine = conditions.pointerFine;
      const cleanupHandlers = [];

      cards.forEach((card, index) => {
        const isOdd = index % 2 === 0;
        const preview = card.querySelector('.project-preview');
        const copy = card.querySelector('.project-copy');
        const imageFrame = card.querySelector('.project-preview-image-frame');
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });

        if (pointerFine) {
          timeline
            .fromTo(
              copy,
              { x: isOdd ? -60 : 60, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 1.35, ease: 'power2.out' },
            )
            .fromTo(
              preview,
              { x: isOdd ? 60 : -60, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 1.35, ease: 'power2.out' },
              '<0.15',
            );
        } else {
          // Touch screens (stacked layout): image slides in right-to-left like the laptop view,
          // text fades up after it. Transform + opacity only, GPU-composited.
          timeline
            .fromTo(
              preview,
              { x: 64, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', force3D: true },
            )
            .fromTo(
              copy,
              { y: 20, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power2.out', force3D: true },
              '<0.2',
            );
        }

        if (pointerFine) {
          const setTiltX = gsap.quickTo(imageFrame, 'rotationX', { duration: 0.32, ease: 'power3.out' });
          const setTiltY = gsap.quickTo(imageFrame, 'rotationY', { duration: 0.32, ease: 'power3.out' });
          const setX = gsap.quickTo(imageFrame, 'x', { duration: 0.3, ease: 'power3.out' });
          const setY = gsap.quickTo(imageFrame, 'y', { duration: 0.3, ease: 'power3.out' });
          const handlePointerMove = (event) => {
            const bounds = preview.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            setX(x * -16);
            setY(y * -16);
            setTiltX(y * -1.5);
            setTiltY(x * 1.5);
          };
          const resetPointer = () => {
            setX(0);
            setY(0);
            setTiltX(0);
            setTiltY(0);
          };

          preview.addEventListener('pointermove', handlePointerMove, { passive: true });
          preview.addEventListener('pointerleave', resetPointer);
          cleanupHandlers.push(() => {
            preview.removeEventListener('pointermove', handlePointerMove);
            preview.removeEventListener('pointerleave', resetPointer);
            setTiltX.tween.kill();
            setTiltY.tween.kill();
            setX.tween.kill();
            setY.tween.kill();
          });
        }
      });

      return () => cleanupHandlers.forEach((cleanup) => cleanup());
    });

    return () => motion.revert();
  }, []);

  return (
    <section id="projects" className="section projects-section" ref={sectionRef} data-motion-section>
      <span className="motion-thread" aria-hidden="true" />
      <div className="container">
        <div className="projects-intro reveal">
          <div className="projects-intro-copy">
            <span className="section-tag">Selected work</span>
            <h2 className="section-heading">Things I’ve built.</h2>
          </div>
          <p className="section-sub">
            Websites, web apps and a voice assistant. Open any one to see it.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id} style={{ '--stack-index': index }}>
              <div className="project-card-inner">
                <a
                  className="project-preview"
                  {...linkTo(project)}
                  aria-label={`View ${project.title} project`}
                >
                  <span className="project-preview-image-frame" aria-hidden="true">
                    <img
                      className="project-preview-image"
                      src={project.screenshot}
                      alt={project.imageAlt}
                      width="1024"
                      height="1024"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="project-preview-action">{project.page ? 'See the project' : 'Open live site'}</span>
                </a>

                <div className="project-copy">
                  <div className="project-heading">
                    <p className="project-category">{project.tagline}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.desc}</p>
                  </div>

                  <div className="project-footer">
                    <ul className="project-tags" aria-label={`${project.title} technologies`}>
                      {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>

                    <a className="project-cta" {...linkTo(project)}>
                      View project
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                        <path d="M4.5 10h10.75M10.5 5.25 15.25 10l-4.75 4.75" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
