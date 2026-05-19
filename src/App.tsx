/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Stack from './components/Stack';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import SmoothScroll from './components/SmoothScroll';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="relative bg-brand-bg min-h-screen">
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div key="loader">
            <Loader onComplete={() => setIsLoading(false)} />
          </motion.div>
        ) : (
          <motion.div key="content">
            <SmoothScroll>
              <Navbar />
              <Hero />
              <About />
              <Projects />
              <Stack />
              <Contact />
            </SmoothScroll>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
