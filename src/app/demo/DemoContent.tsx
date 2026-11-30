'use client';

import React from 'react';
import { motion } from 'framer-motion';
import ShinyText from '@/components/effects/ShinyText';

export function DemoContent() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-4xl font-bold mb-4">
            Component Demo
          </h1>
          <p className="text-white/70">
            Featured Project Badge & ShinyText Component Examples
          </p>
        </motion.div>

        {/* Featured Project Badge Demo */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-bold">Featured Project Badge</h2>
          
          <div className="space-y-4">
            <div className="p-6 border border-white/20 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">Basic Badge</h3>
              <span className="px-4 py-1.5 text-xs font-normal uppercase tracking-wider bg-gradient-to-r from-primary/20 to-accent/20 text-white rounded-full border border-primary/30">
                Featured Project
              </span>
            </div>

            <div className="p-6 border border-white/20 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">Badge with Animation</h3>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.4 }}
                className="inline-flex items-center gap-2 w-full"
              >
                <span className="px-4 py-1.5 text-xs font-normal uppercase tracking-wider bg-gradient-to-r from-primary/20 to-accent/20 text-white rounded-full border border-primary/30">
                  Featured Project
                </span>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* ShinyText Component Demo */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-bold">ShinyText Component</h2>
          
          <div className="space-y-6">
            <div className="p-6 border border-white/20 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">Basic Shiny Text</h3>
              <div className="space-y-2">
                <ShinyText
                  text="✨ Shiny Text Effect"
                  speed={2}
                  delay={0}
                  color="#b5b5b5"
                  shineColor="#ffffff"
                  spread={120}
                  direction="left"
                  yoyo={false}
                  pauseOnHover={false}
                  disabled={false}
                />
              </div>
            </div>

            <div className="p-6 border border-white/20 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">Different Variations</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-white/60 mb-2">Fast speed, left direction:</p>
                  <ShinyText
                    text="Fast Shiny Text"
                    speed={1}
                    delay={0}
                    color="#60a5fa"
                    shineColor="#ffffff"
                    spread={90}
                    direction="left"
                  />
                </div>

                <div>
                  <p className="text-sm text-white/60 mb-2">Slow speed, right direction:</p>
                  <ShinyText
                    text="Slow Reverse Shiny"
                    speed={3}
                    delay={0}
                    color="#f472b6"
                    shineColor="#ffffff"
                    spread={150}
                    direction="right"
                  />
                </div>

                <div>
                  <p className="text-sm text-white/60 mb-2">Yoyo effect (back and forth):</p>
                  <ShinyText
                    text="Yoyo Animation"
                    speed={2}
                    delay={0}
                    color="#34d399"
                    shineColor="#ffffff"
                    spread={100}
                    direction="left"
                    yoyo={true}
                  />
                </div>

                <div>
                  <p className="text-sm text-white/60 mb-2">Pause on hover:</p>
                  <ShinyText
                    text="Hover to Pause"
                    speed={1.5}
                    delay={0}
                    color="#fbbf24"
                    shineColor="#ffffff"
                    spread={120}
                    direction="left"
                    pauseOnHover={true}
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border border-white/20 rounded-lg">
              <h3 className="text-lg font-semibold mb-3">Usage Example</h3>
              <pre className="bg-black/50 p-4 rounded-lg text-sm overflow-x-auto">
{`import ShinyText from './ShinyText';

<ShinyText
  text="✨ Shiny Text Effect"
  speed={2}
  delay={0}
  color="#b5b5b5"
  shineColor="#ffffff"
  spread={120}
  direction="left"
  yoyo={false}
  pauseOnHover={false}
  disabled={false}
/>`}
              </pre>
            </div>
          </div>
        </motion.section>

        {/* Combined Example */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-bold">Combined Example</h2>
          
          <div className="p-6 border border-white/20 rounded-lg">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="inline-flex items-center gap-2 w-full mb-4"
            >
              <span className="px-4 py-1.5 text-xs font-normal uppercase tracking-wider bg-gradient-to-r from-primary/20 to-accent/20 text-white rounded-full border border-primary/30">
                Featured Project
              </span>
            </motion.div>
            
            <h3 className="text-3xl font-bold mb-2">
              <ShinyText
                text="Amazing Project Title"
                speed={2}
                color="#ffffff"
                shineColor="#3b82f6"
                spread={100}
                direction="left"
              />
            </h3>
            
            <p className="text-white/70">
              This is how you can combine the Featured Project badge with ShinyText for an impressive project showcase.
            </p>
          </div>
        </motion.section>

      </div>
    </div>
  );
}