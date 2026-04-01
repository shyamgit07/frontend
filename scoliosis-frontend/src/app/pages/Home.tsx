import { Link } from 'react-router';
import { motion } from 'motion/react';
import React, { Suspense } from 'react';
import AnimatedIllustration from '../components/AnimatedIllustration';
import SpineScanAnimation from '@/components/animations/SpineScanAnimation';
import { ArrowRight, Scan, TrendingUp, Shield, ChevronRight, Star, CheckCircle } from 'lucide-react';

export function Home() {
  const features = [
    {
      icon: Scan,
      title: 'AI-Powered Analysis',
      description: 'Advanced machine learning algorithms detect spinal curvature with high accuracy.',
    },
    {
      icon: TrendingUp,
      title: 'Early Detection',
      description: 'Identify potential scoliosis cases early for better treatment outcomes.',
    },
    {
      icon: Shield,
      title: 'Non-Invasive',
      description: 'Quick and painless screening process using just a photo.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Complete Survey',
      description: 'Answer a few questions about your posture and health history.',
    },
    {
      number: '02',
      title: 'Upload Image',
      description: 'Take or upload a photo of your back following our guidelines.',
    },
    {
      number: '03',
      title: 'Get Results',
      description: 'Receive instant AI analysis with personalized recommendations.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Parent',
      text: 'This tool helped us detect my daughter\'s scoliosis early. The AI analysis was surprisingly accurate!',
      rating: 5,
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Orthopedic Specialist',
      text: 'A valuable screening tool for preliminary assessments. Great for awareness and education.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Patient',
      text: 'Easy to use and provides clear results. Helped me understand my condition better.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      <section
        className="relative bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 overflow-hidden"
        style={{
          backgroundImage: "url('/assets/spine.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-1 bg-black/30 text-white/90 rounded-full mb-6">
                Early Detection Saves Lives
              </div>
              <h1 className="text-4xl lg:text-6xl mb-6 text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
                Detect Scoliosis Early Using AI
              </h1>
              <p className="text-xl text-white/90 mb-8">
                Upload a back image and get instant posture screening powered by advanced artificial intelligence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/survey"
                  className="px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
                >
                  Start Free Screening
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="px-8 py-4 border-2 border-white/40 text-white/90 rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full aspect-square">
                <div className="absolute inset-0 bg-black/30 rounded-3xl pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl animate-pulse mix-blend-screen" />
                <div className="absolute inset-8 flex items-center justify-center">
                  {/* Animated illustration component */}
                  <Suspense fallback={<div className="w-full h-full" /> }>
                    <AnimatedIllustration />
                  </Suspense>

                  {/* Spine scan animation overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    <SpineScanAnimation />
                  </div>

                  {/* decorative popup removed */}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl mb-4">What is Scoliosis?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Understanding the condition and why early detection matters
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Simple, fast, and accurate screening in 3 easy steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-secondary text-white rounded-2xl mb-6 text-2xl font-bold shadow-lg">
                    {step.number}
                  </div>
                  <h3 className="text-2xl mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {idx < steps.length - 1 && (
                  <ChevronRight className="hidden md:block absolute top-10 -right-4 w-8 h-8 text-primary/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl mb-4">What People Say</h2>
            <p className="text-lg text-muted-foreground">
              Real experiences from users and healthcare professionals
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-8 bg-white rounded-2xl shadow-lg border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-white/90 mb-8">
              Take the first step towards better spinal health today
            </p>
            <Link
              to="/survey"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-xl hover:bg-gray-100 transition-all hover:scale-105"
            >
              <CheckCircle className="w-5 h-5" />
              Start Free Screening Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
