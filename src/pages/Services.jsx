import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import { SERVICES_DATA } from '../utils/constants';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

function Services() {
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
        title="Layanan Kami"
        subtitle="Solusi untuk Setiap Koneksi"
      />

      <motion.p
        className="text-center text-lg text-neutral-medium mb-12 max-w-3xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={itemVariants}
      >
        Kami menawarkan berbagai layanan yang dirancang untuk memperkuat hubungan Anda, merencanakan momen spesial, dan meningkatkan keterampilan komunikasi.
      </motion.p>

      <motion.section
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {SERVICES_DATA.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            description={service.description}
            icon={service.icon}
          />
        ))}
      </motion.section>

      <SectionHeading
        title="Detail Layanan & Harga"
        subtitle="Transparansi untuk Anda"
      />

      <motion.section
        className="grid grid-cols-1 md:grid-cols-2 gap-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {SERVICES_DATA.map((service) => (
          <motion.div key={service.id} className="bg-white p-8 rounded-lg shadow-lg" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-primary-dark mb-4">{service.title}</h3>
            <p className="text-neutral-medium mb-4">{service.description}</p>
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-neutral-dark mb-2">Fitur Utama:</h4>
              <ul className="space-y-2">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-neutral-medium">
                    <Check size={20} className="text-primary mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-between items-center border-t pt-4 mt-4">
              <p className="text-xl font-bold text-neutral-dark">{service.price}</p>
              <Button variant="primary" size="small">
                Pesan Sekarang
              </Button>
            </div>
          </motion.div>
        ))}
      </motion.section>

      <motion.div
        className="text-center mt-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={itemVariants}
      >
        <h3 className="text-2xl font-bold text-neutral-dark mb-4">Punya Pertanyaan?</h3>
        <p className="text-lg text-neutral-medium mb-6">Jangan ragu untuk menghubungi kami untuk konsultasi gratis.</p>
        <Button variant="secondary" size="large">
          Hubungi Kami
        </Button>
      </motion.div>
    </div>
  );
}

export default Services;