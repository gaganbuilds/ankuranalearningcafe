"use client";

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Ecosystem from '@/components/Ecosystem/Ecosystem';
import { motion } from 'framer-motion';
import styles from './page.module.css';

// Reusable motion component for sections
const FadeInText = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  return (
    <main className={styles.main}>
      <Ecosystem />
      <Navigation />

      <div className={styles.contentLayer}>
        {/* SECTION 1 - HERO */}
        <section id="hero" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h1 className={styles.heroTitle}>
                What If The Biggest Problem In Education Isn&apos;t Lack Of Knowledge?
              </h1>
            </FadeInText>
            <FadeInText delay={0.2}>
              <h2 className={styles.heroSubtitle}>
                What If It&apos;s Lack Of Ownership?
              </h2>
            </FadeInText>
            <FadeInText delay={0.4}>
              <p className={styles.heroText}>
                Creating learning environments where ownership, curiosity, and critical thinking become a way of life.
              </p>
            </FadeInText>
            <FadeInText delay={0.6}>
              <div className={styles.buttonGroup}>
                <a href="#philosophy" className={styles.primaryBtn}>Explore Our Philosophy</a>
                <a href="#partner" className={styles.secondaryBtn}>Partner With Us</a>
              </div>
            </FadeInText>
          </div>
        </section>

        {/* SECTION 2 - THE CHALLENGE */}
        <section id="challenge" className={`${styles.section} ${styles.rightAligned}`}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.statNumber}>20,000+</h2>
              <h3 className={styles.statLabel}>Hours spent in educational institutions before graduation.</h3>
              <p className={styles.challengeText}>
                Students spend years learning to follow instructions. Yet the world expects them to think independently, take ownership, solve problems, and create opportunities.
                <br/><br/>
                Something doesn&apos;t add up.
              </p>
            </FadeInText>
          </div>
        </section>

        {/* SECTION 3 - EDUCATION VS REALITY */}
        <section id="comparison" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>Education vs Reality</h2>
            </FadeInText>
            <div className={styles.comparisonGrid}>
              <motion.div 
                className={styles.comparisonCard}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: false, margin: "-100px" }}
              >
                <h3>Education Expects</h3>
                <ul>
                  <li>Follow Instructions</li>
                  <li>Memorize Answers</li>
                  <li>Meet Expectations</li>
                  <li>Avoid Mistakes</li>
                </ul>
              </motion.div>
              <motion.div 
                className={styles.comparisonCard}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: false, margin: "-100px" }}
              >
                <h3 className={styles.accentText}>Reality Requires</h3>
                <ul>
                  <li>Think Independently</li>
                  <li>Solve Problems</li>
                  <li>Take Ownership</li>
                  <li>Create Opportunities</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 4 - OUR PHILOSOPHY */}
        <section id="philosophy" className={`${styles.section} ${styles.centerAligned}`}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>
                Learning Doesn&apos;t Need To Be Forced.<br/>
                It Needs The Right Environment.
              </h2>
            </FadeInText>
            <FadeInText delay={0.2}>
              <p className={styles.philosophyText}>
                Just as a seed naturally grows when conditions are right, learners naturally grow when provided with ownership, trust, meaningful challenges, curiosity, and freedom to explore.
              </p>
            </FadeInText>
          </div>
        </section>

        {/* SECTION 5 - OWNERSHIP MINDSET */}
        <section id="mindset" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>The Ownership Mindset</h2>
            </FadeInText>
            <div className={styles.cardGrid}>
              {['Ownership', 'Curiosity', 'Independent Thinking', 'First Principles Thinking', 'Self Discovery'].map((skill, idx) => (
                <motion.div 
                  key={skill} 
                  className={styles.skillCard}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: false, margin: "-50px" }}
                >
                  <h3>{skill}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 - TRANSFORMATION STORIES */}
        <section id="stories" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>Transformation Stories</h2>
            </FadeInText>
            <div className={styles.storiesContainer}>
              <motion.div 
                className={styles.storyCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p>&quot;I stopped asking what to learn, and started asking how to solve problems.&quot;</p>
                <span>- A Learner&apos;s Journey</span>
              </motion.div>
              <motion.div 
                className={styles.storyCard}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p>&quot;Taking ownership completely shifted my perspective on education.&quot;</p>
                <span>- A Learner&apos;s Journey</span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 7 - IMPACT */}
        <section id="impact" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>Our Impact</h2>
            </FadeInText>
            <div className={styles.impactGrid}>
              {[
                { val: "60+", label: "Students" },
                { val: "8", label: "Areas Of Transformation" },
                { val: "Growing", label: "Industry Interest" },
                { val: "Active", label: "College Collaborations" }
              ].map((stat, idx) => (
                <motion.div 
                  key={idx} 
                  className={styles.impactStat}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: idx * 0.1 }}
                >
                  <h3>{stat.val}</h3>
                  <p>{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8 - THE LEARNING JOURNEY */}
        <section id="journey" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>The Learning Journey</h2>
            </FadeInText>
            <div className={styles.timeline}>
              {['Discover', 'Question', 'Reflect', 'Own', 'Grow'].map((step, idx) => (
                <motion.div 
                  key={step} 
                  className={styles.timelineStep}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className={styles.stepNumber}>0{idx + 1}</div>
                  <h3>{step}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9 - THOUGHTS */}
        <section id="thoughts" className={styles.section}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>Thoughts & Reflections</h2>
            </FadeInText>
            <div className={styles.thoughtsGrid}>
              <motion.div className={styles.articleCard} whileHover={{ y: -10 }}>
                <div className={styles.articleImage}></div>
                <h3>The Problem with Memorization</h3>
                <p>Read Article</p>
              </motion.div>
              <motion.div className={styles.articleCard} whileHover={{ y: -10 }}>
                <div className={styles.articleImage}></div>
                <h3>Why First Principles Matter</h3>
                <p>Watch Video</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 10 - PARTNER WITH US */}
        <section id="partner" className={`${styles.section} ${styles.centerAligned} ${styles.partnerSection}`}>
          <div className={styles.content}>
            <FadeInText>
              <h2 className={styles.sectionTitle}>Join The Movement</h2>
            </FadeInText>
            <FadeInText delay={0.2}>
              <p className={styles.partnerText}>
                For Colleges, Universities, Companies, Learning Communities, CSR Programs, and Industry Partners.
              </p>
            </FadeInText>
            <FadeInText delay={0.4}>
              <motion.button 
                className={styles.primaryBtn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Let&apos;s Build Together
              </motion.button>
            </FadeInText>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
