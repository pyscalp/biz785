import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle for the section.
 * @param {string} [props.className] - Additional CSS classes for the container.
 */
function SectionHeading({ title, subtitle, className = '' }) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div
      className={`text-center mb-12 ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={variants}
    >
      {subtitle && (
        <p className="text-primary font-semibold text-lg mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-4xl font-bold text-neutral-dark leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}

export default SectionHeading;