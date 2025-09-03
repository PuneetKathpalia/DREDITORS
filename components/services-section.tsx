"use client";

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Camera, Heart, Users, Briefcase, User, Package } from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Wedding Photography',
    description: 'Complete wedding coverage from ceremony to reception, capturing every precious moment of your special day.',
    
  },
  {
    icon: Camera,
    title: 'Pre-wedding Shoots',
    description: 'Romantic engagement and pre-wedding sessions in stunning locations to tell your love story.',
    // price: 'Starting from $800'
  },
  {
    icon: User,
    title: 'Portrait Photography',
    description: 'Professional headshots and personal portraits that capture your personality and style.',
    // price: 'Starting from $300'
  },
  {
    icon: Users,
    title: 'Event Photography',
    description: 'Corporate events, parties, and celebrations documented with professional expertise.',
    // price: 'Starting from $500'
  },
  {
    icon: Briefcase,
    title: 'Fashion Photography',
    description: 'Editorial and commercial fashion shoots with creative direction and styling guidance.',
    // price: 'Starting from $1,200'
  },
  {
    icon: Package,
    title: 'Product Photography',
    description: 'High-quality product images for e-commerce, catalogs, and marketing materials.',
    // price: 'Starting from $200'
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional photography services tailored to capture your most important moments
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <Card className="h-full hover:shadow-2xl transition-all duration-300 group">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 w-fit group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                 
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}