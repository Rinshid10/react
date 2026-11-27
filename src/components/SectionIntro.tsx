import { useRef } from 'react';
import type { ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import '../styles/SectionIntro.css';

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The section opener, in the footer's voice: a muted question on the first
 * line, the answer in full weight on the second, with one word of the answer
 * set in an italic serif (`<em>`). The lines rise into view one after the
 * other the first time the section scrolls in.
 *
 * `ask` is the question, `answer` the reply (pass JSX so the italic word can
 * be marked with <em>), `note` the sentence underneath. Anything passed as
 * children renders after the note, inside the header, for sections that add
 * their own flourish.
 */
interface SectionIntroProps {
  tag?: string;
  ask: string;
  answer: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
}

const SectionIntro = ({ tag, ask, answer, note, children }: SectionIntroProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-12% 0px' });
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: '0.6em' },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <div className="section-header intro" ref={ref}>
      {tag && (
        <motion.span
          className="section-tag"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {tag}
        </motion.span>
      )}
      <h2 className="intro-title">
        <span className="intro-line">
          <motion.span className="intro-ask" {...rise(0.05)}>
            {ask}
          </motion.span>
        </span>
        <span className="intro-line">
          <motion.span className="intro-answer" {...rise(0.22)}>
            {answer}
          </motion.span>
        </span>
      </h2>
      {note && (
        <motion.p
          className="section-subtitle"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: reduce ? 0 : 0.5, ease: EASE }}
        >
          {note}
        </motion.p>
      )}
      {children}
    </div>
  );
};

export default SectionIntro;
