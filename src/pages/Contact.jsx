import SectionHeading from '../components/SectionHeading';
import InputField from '../components/InputField';
import Button from '../components/Button';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SOCIAL_LINKS } from '../utils/constants';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';

function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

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
        title="Hubungi Kami"
        subtitle="Mari Terhubung"
      />

      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <motion.div className="bg-white p-8 rounded-lg shadow-lg" variants={itemVariants}>
          <h3 className="text-2xl font-bold text-neutral-dark mb-6">Kirim Pesan kepada Kami</h3>
          <form onSubmit={handleSubmit(onSubmit)}>
            <InputField
              label="Nama Lengkap"
              name="fullName"
              placeholder="Masukkan nama lengkap Anda"
              register={register}
              error={errors.fullName}
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              placeholder="Masukkan alamat email Anda"
              register={register}
              error={errors.email}
            />
            <InputField
              label="Subjek"
              name="subject"
              placeholder="Subjek pesan Anda"
              register={register}
              error={errors.subject}
            />
            <InputField
              label="Pesan Anda"
              name="message"
              type="textarea"
              placeholder="Tulis pesan Anda di sini..."
              register={register}
              error={errors.message}
            />
            <Button type="submit" variant="primary" size="medium" className="w-full">
              Kirim Pesan
            </Button>
          </form>
        </motion.div>

        <motion.div className="flex flex-col gap-8" variants={itemVariants}>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-neutral-dark mb-6">Informasi Kontak</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <Mail size={24} className="text-primary" />
                <p className="text-neutral-medium">info@tentangakudankamu.com</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone size={24} className="text-primary" />
                <p className="text-neutral-medium">+62 812-3456-7890</p>
              </div>
              <div className="flex items-start gap-4">
                <MapPin size={24} className="text-primary flex-shrink-0 mt-1" />
                <p className="text-neutral-medium">Jl. Kebahagiaan No. 10, Jakarta, Indonesia</p>
              </div>
            </div>

            <h4 className="text-xl font-bold text-neutral-dark mt-8 mb-4">Ikuti Kami</h4>
            <div className="flex gap-6">
              {SOCIAL_LINKS.map((social) => {
                const Icon = LucideIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-neutral-medium hover:text-primary transition-colors duration-200"
                  >
                    {Icon && <Icon size={32} />}
                  </a>
                );
              })}
            </div>
          </div>

          <motion.div className="bg-white p-8 rounded-lg shadow-lg h-full flex flex-col" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-neutral-dark mb-6">Lokasi Kami</h3>
            <div className="relative w-full h-64 rounded-md overflow-hidden">
              {/* Placeholder for Google Maps iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.368679090623!2d106.820875914769!3d-6.21666669550508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e9f3b3b3b3%3A0x123456789abcdef!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location"
              ></iframe>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default Contact;