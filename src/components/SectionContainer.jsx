import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function SectionContainer({ id, children }) {
  return (
    <section id={id} style={{
      minHeight: '100vh',
      padding: '5.5rem 4rem 4rem',
      position: 'relative',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        {children}
      </div>
    </section>
  );
}

export function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
