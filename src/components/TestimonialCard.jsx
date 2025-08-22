import Card from './Card';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

/**
 * @param {object} props
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} [props.className] - Additional CSS classes.
 */
function TestimonialCard({ quote, author, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`h-full`}
    >
      <Card className={`flex flex-col items-center text-center h-full ${className}`}>
        <Quote size={48} className="text-primary mb-4" />
        <p className="text-neutral-dark text-lg italic mb-4 flex-grow">"{quote}"</p>
        <p className="font-semibold text-primary-dark">- {author}</p>
      </Card>
    </motion.div>
  );
}

export default TestimonialCard;