import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * @param {object} props
 * @param {string} [props.className] - Additional CSS classes.
 */
function HeroSection({ className = '' }) {
  const headlineVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        staggerChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const descriptionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.7, ease: 'easeOut' } },
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.7, ease: 'easeOut' } },
  };

  const headlineText = "Membangun Jembatan, Menghubungkan Hati.";
  const words = headlineText.split(" ");

  return (
    <section
      className={`relative h-screen flex items-center justify-center text-center text-white overflow-hidden ${className}`}
      style={{
        background: 'linear-gradient(135deg, #EC4899 0%, #6366F1 100%)', // primary to secondary gradient
      }}
    >
      <div className="absolute inset-0 opacity-20 bg-pattern-dots"></div> {/* Optional: add a subtle pattern */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-4xl">
        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          variants={headlineVariants}
          initial="hidden"
          animate="visible"
        >
          {words.map((word, i) => (
            <motion.span key={i} className="inline-block mr-2" variants={wordVariants}>
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl lg:text-2xl mb-10 font-light max-w-2xl mx-auto"
          variants={descriptionVariants}
          initial="hidden"
          animate="visible"
        >
          Kami membantu Anda menciptakan koneksi yang bermakna dan pengalaman yang tak terlupakan.
        </motion.p>

        <motion.div
          variants={ctaVariants}
          initial="hidden"
          animate="visible"
        >
          <Link to="/services">
            <Button variant="outline" size="large" className="border-white text-white hover:bg-white hover:text-primary">
              Jelajahi Layanan Kami
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;