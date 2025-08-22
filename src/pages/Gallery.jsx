import SectionHeading from '../components/SectionHeading';
import GalleryGrid from '../components/GalleryGrid';
import { motion } from 'framer-motion';

function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title="Momen-Momen Kami"
        subtitle="Galeri Inspirasi"
      />

      <motion.p
        className="text-center text-lg text-neutral-medium mb-12 max-w-3xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={itemVariants}
      >
        Jelajahi koleksi gambar yang menangkap esensi dari koneksi, kebahagiaan, dan momen tak terlupakan yang telah kami bantu ciptakan. Setiap gambar menceritakan sebuah kisah "aku dan kamu".
      </motion.p>

      <GalleryGrid />
    </div>
  );
}

export default Gallery;