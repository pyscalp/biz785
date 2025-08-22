import Card from './Card';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.title - The title of the service.
 * @param {string} props.description - A brief description of the service.
 * @param {string} props.icon - The name of the Lucide icon to display.
 * @param {string} [props.className] - Additional CSS classes.
 */
function ServiceCard({ title, description, icon, className = '' }) {
  const Icon = LucideIcons[icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`h-full`} // Ensure card takes full height in grid
    >
      <Card className={`flex flex-col items-center text-center h-full ${className}`}>
        {Icon && <Icon size={48} className="text-primary mb-4" />}
        <h3 className="text-xl font-bold text-neutral-dark mb-2">{title}</h3>
        <p className="text-neutral-medium flex-grow">{description}</p>
      </Card>
    </motion.div>
  );
}

export default ServiceCard;