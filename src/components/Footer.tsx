import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram, FiMail, FiArrowUpRight, FiArrowUp } from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';
import '../styles/Footer.css';

const EASE = [0.22, 1, 0.36, 1] as const;

// Entrance variants for the link columns: a rise for blocks and a spring pop
// for the round social tiles.
const column: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 320, damping: 18 } },
};

/**
 * The closing line. Two big lines that rise in one after the other as the
 * footer scrolls into view: a muted "Still scrolling?" and then the answer
 * in full white, with the last word set in an italic serif so it lands
 * differently from everything else on the page. The email link under it is
 * the actual call to action.
 */
const ClosingLine = ({ email }: { email: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: '0.6em' },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <div className="footer-cta" ref={ref}>
      <h2 className="footer-closing">
        {/* Each line is clipped to its own box so the text rises out of nothing. */}
        <span className="footer-closing-line">
          <motion.span className="footer-closing-ask" {...rise(0)}>
            Still scrolling?
          </motion.span>
        </span>
        <span className="footer-closing-line">
          <motion.span className="footer-closing-answer" {...rise(0.18)}>
            We should <em>talk</em>.
          </motion.span>
        </span>
      </h2>
      <motion.a
        className="footer-cta-link"
        href={`mailto:${email}`}
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: reduce ? 0 : 0.5, ease: EASE }}
      >
        {email}
        <FiArrowUpRight />
      </motion.a>
    </div>
  );
};

// Every id here must match a <section id> rendered in App.tsx.
const quickLinks = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

const Footer = () => {
  const { personalInfo } = usePortfolio();
  const year = new Date().getFullYear();

  // Same three profiles as the hero, plus email. Empty links are dropped so
  // the footer never shows an icon that goes nowhere.
  const socials = [
    { icon: FiGithub, href: personalInfo.social.github, label: 'GitHub' },
    { icon: FiLinkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
    { icon: FiInstagram, href: personalInfo.social.instagram, label: 'Instagram' },
    { icon: FiMail, href: personalInfo.email ? `mailto:${personalInfo.email}` : '', label: 'Email' },
  ].filter((s): s is typeof s & { href: string } => Boolean(s.href));

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Last chance to convert before the page ends. */}
        <ClosingLine email={personalInfo.email} />

        {/* The three columns rise in turn as the footer scrolls in, then the
            links and social tiles land one after another inside them. */}
        <motion.div
          className="footer-content"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div className="footer-brand" variants={column}>
            <a href="#hero" className="footer-logo" aria-label="Back to top">
              {personalInfo.name}
            </a>
            <p className="footer-tagline">
              {personalInfo.title} building fintech and business apps for Android and iOS.
            </p>
            {personalInfo.availability && (
              <span className="footer-status">
                <span className={`footer-status-dot ${personalInfo.isAvailable ? 'on' : ''}`} />
                {personalInfo.availability}
              </span>
            )}
          </motion.div>

          <motion.nav className="footer-section" aria-label="Footer" variants={column}>
            <h4>Quick Links</h4>
            <motion.ul
              className="footer-nav"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } } }}
            >
              {quickLinks.map((item) => (
                <motion.li key={item.id} variants={column}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.nav>

          <motion.div className="footer-section" variants={column}>
            <h4>Connect</h4>
            <motion.div
              className="footer-social"
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } } }}
            >
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  variants={pop}
                >
                  <Icon />
                </motion.a>
              ))}
            </motion.div>
            <p className="footer-location">{personalInfo.location}</p>
          </motion.div>
        </motion.div>

        <div className="footer-bottom">
          <p>
            &copy; {year} {personalInfo.name}. All rights reserved.
          </p>
          <a href="#hero" className="footer-top">
            Back to top <FiArrowUp />
          </a>
        </div>
      </div>

      {/* The name, set enormous and barely lighter than the page, running off
          the bottom edge: the page ends on the signature. Decorative only. */}
      <div className="footer-mark" aria-hidden="true">
        <span className="footer-mark-text">{personalInfo.name}</span>
      </div>
    </footer>
  );
};

export default Footer;
