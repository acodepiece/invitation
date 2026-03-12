import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

type RSVPData = {
  name: string;
  email: string;
  attending: 'yes' | 'no';
  guests: number;
  dietary: string;
  message: string;
};

const inputClass = `
  w-full bg-transparent border-b border-white/20 py-3 px-0
  font-sans font-light text-sm text-ivory placeholder-white/30
  focus:outline-none focus:border-gold transition-colors duration-300
`;

const selectClass = `
  w-full bg-transparent border-b border-white/20 py-3 px-0
  font-sans font-light text-sm text-ivory
  focus:outline-none focus:border-gold transition-colors duration-300 cursor-pointer appearance-none
`;

export default function RSVPForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RSVPData>();
  const attending = watch('attending');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const onSubmit = (data: RSVPData) => {
    console.log('RSVP Submitted:', data);
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="py-24 md:py-36 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0D0B08 0%, #1C1610 50%, #0A0907 100%)' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 70%)' }}
      />

      {/* Corner decorations */}
      {['top-8 left-8', 'top-8 right-8 rotate-90', 'bottom-8 left-8 -rotate-90', 'bottom-8 right-8 rotate-180'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-10 h-10 pointer-events-none`}>
          <div className="absolute top-0 left-0 w-full h-px bg-gold opacity-20" />
          <div className="absolute top-0 left-0 h-full w-px bg-gold opacity-20" />
        </div>
      ))}

      <motion.div
        ref={ref}
        className="max-w-lg mx-auto relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
      >
        <div className="text-center mb-14">
          <p className="text-xs tracking-extreme uppercase font-sans font-light text-gold opacity-70 mb-5">
            Kindly Reply By August 1st, 2026
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-white mb-3">
            RSVP
          </h2>
          <p className="font-serif italic text-sm font-light" style={{ color: 'rgba(247,231,206,0.5)' }}>
            We would be honoured by your presence
          </p>
        </div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
            >
              <CheckCircle size={40} className="text-gold mx-auto mb-6 opacity-80" />
              <h3 className="font-serif text-2xl text-white font-light mb-3">Thank You</h3>
              <p className="font-serif italic text-sm font-light" style={{ color: 'rgba(247,231,206,0.5)' }}>
                Your response has been received. We can't wait to celebrate with you.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-8"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Name */}
              <div>
                <input
                  {...register('name', { required: true })}
                  placeholder="Full Name"
                  className={inputClass}
                  style={{ color: 'rgba(253,250,240,0.85)' }}
                />
                {errors.name && <p className="text-xs text-gold opacity-60 mt-1 font-sans">Please enter your name</p>}
              </div>

              {/* Email */}
              <div>
                <input
                  {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
                  placeholder="Email Address"
                  type="email"
                  className={inputClass}
                  style={{ color: 'rgba(253,250,240,0.85)' }}
                />
                {errors.email && <p className="text-xs text-gold opacity-60 mt-1 font-sans">Please enter a valid email</p>}
              </div>

              {/* Attending */}
              <div className="relative">
                <select
                  {...register('attending', { required: true })}
                  className={selectClass}
                  style={{ color: 'rgba(253,250,240,0.85)', background: '#1C1610' }}
                  defaultValue=""
                >
                  <option value="" disabled style={{ background: '#1C1610', color: 'rgba(253,250,240,0.6)' }}>Will you be attending?</option>
                  <option value="yes" style={{ background: '#1C1610', color: '#FDFAF0' }}>Joyfully Accepts</option>
                  <option value="no" style={{ background: '#1C1610', color: '#FDFAF0' }}>Regretfully Declines</option>
                </select>
                <div className="absolute right-0 bottom-3 pointer-events-none">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="rgba(212,175,55,0.5)" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
                {errors.attending && <p className="text-xs text-gold opacity-60 mt-1 font-sans">Please make a selection</p>}
              </div>

              {/* Conditional: number of guests */}
              <AnimatePresence>
                {attending === 'yes' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-8">
                      <input
                        type="number"
                        {...register('guests', { min: 0, max: 10 })}
                        placeholder="Number of additional guests (0 if attending alone)"
                        className={inputClass}
                        style={{ color: 'rgba(253,250,240,0.85)' }}
                        min={0}
                        max={10}
                      />
                      <input
                        {...register('dietary')}
                        placeholder="Dietary requirements (optional)"
                        className={inputClass}
                        style={{ color: 'rgba(253,250,240,0.85)' }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Message */}
              <div>
                <textarea
                  {...register('message')}
                  placeholder="A message for the couple (optional)"
                  rows={3}
                  className={`${inputClass} resize-none`}
                  style={{ color: 'rgba(253,250,240,0.85)' }}
                />
              </div>

              {/* Submit */}
              <div className="pt-4 text-center">
                <motion.button
                  type="submit"
                  className="luxury-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send My Response
                </motion.button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
