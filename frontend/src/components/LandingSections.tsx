import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ArrowRight,
  Sparkles,
  Heart,
  Brain,
  MessageSquare,
  Zap,
  Shield,
  BarChart3,
  Quote,
  ChevronDown,
  Radio,
  Target,
  Users,
  BookOpen,
} from 'lucide-react';

const container = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.25, 0.4, 0.25, 1] },
  },
});

const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

export function LandingSections({ onGetStarted }: { onGetStarted: () => void }) {
  const whyRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const signalsRef = useRef<HTMLDivElement>(null);
  const psychRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const whyInView = useInView(whyRef, { once: true, margin: '-80px' });
  const howInView = useInView(howRef, { once: true, margin: '-80px' });
  const featuresInView = useInView(featuresRef, { once: true, margin: '-80px' });
  const signalsInView = useInView(signalsRef, { once: true, margin: '-80px' });
  const psychInView = useInView(psychRef, { once: true, margin: '-80px' });
  const testimonialsInView = useInView(testimonialsRef, { once: true, margin: '-80px' });
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' });
  const faqInView = useInView(faqRef, { once: true, margin: '-80px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });

  return (
    <div className="relative z-10">
      {/* Hero */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#a3a3a3] text-sm font-medium mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#d4b483]" />
          Dating for depth
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tighter text-white mb-6"
        >
          Persona
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="text-xl sm:text-2xl text-[#a3a3a3] font-light max-w-lg mx-auto mb-6 leading-relaxed"
        >
          Attraction is not a photo. It’s a pattern of thinking.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="text-base text-[#737373] max-w-md mx-auto mb-14"
        >
          Share what you believe. Resonate with others who think like you. Match on depth, not just looks.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-16 text-[#737373]"
        >
          <span className="flex items-center gap-2"><Brain className="w-5 h-5 text-[#d4b483]/80" /> Mind-first matching</span>
          <span className="flex items-center gap-2"><Heart className="w-5 h-5 text-[#d4b483]/80" /> Values & signals</span>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          type="button"
          onClick={onGetStarted}
          className="group px-10 py-4 rounded-2xl bg-[#d4b483] text-[#0a0a0a] font-semibold text-lg hover:bg-[#e5c993] transition-all shadow-lg shadow-[#d4b483]/20 flex items-center justify-center gap-2"
        >
          Get started
          <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </motion.button>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-20 flex flex-col items-center gap-2 text-[#525252]"
        >
          <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </motion.div>
      </section>

      {/* Why Persona */}
      <section ref={whyRef} className="px-6 py-24 md:py-32 max-w-4xl mx-auto">
        <motion.div variants={container(0)} initial="hidden" animate={whyInView ? 'visible' : 'hidden'} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Why Persona?</h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Swipe fatigue is real. Endless photos and one-line bios rarely lead to the conversations you actually want. Persona is different.
          </p>
        </motion.div>
        <motion.div
          variants={container(0.1)}
          initial="hidden"
          animate={whyInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { icon: Brain, title: 'Think first', desc: 'Your profile is built on ideas, values, and how you see the world—not just a gallery.' },
            { icon: MessageSquare, title: 'Real conversations', desc: 'Signals start real dialogue. Resonate, challenge, or quote—then see who engages.' },
            { icon: Heart, title: 'Match on depth', desc: 'Compatibility comes from shared thinking. We surface it so you can choose with clarity.' },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div key={title} variants={item} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
              <Icon className="w-8 h-8 text-[#d4b483] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section ref={howRef} className="px-6 py-24 md:py-32 bg-white/[0.02]">
        <motion.div variants={container(0)} initial="hidden" animate={howInView ? 'visible' : 'hidden'} className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">How it works</h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Three steps to deeper connections.
          </p>
        </motion.div>
        <motion.div
          variants={container(0.1)}
          initial="hidden"
          animate={howInView ? 'visible' : 'hidden'}
          className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8"
        >
          {[
            { step: '1', title: 'Post signals', desc: 'Share beliefs, values, or answers to prompts. Your signals are your profile.' },
            { step: '2', title: 'Resonate or challenge', desc: 'Engage with others’ signals. Resonate when you agree, challenge when you see it differently.' },
            { step: '3', title: 'Match & connect', desc: 'When alignment shows up, blink or match. Unlock chat and take it off the app.' },
          ].map(({ step, title, desc }) => (
            <motion.div key={step} variants={item} className="text-center">
              <div className="w-14 h-14 rounded-full bg-[#d4b483]/20 border border-[#d4b483]/30 flex items-center justify-center text-[#d4b483] font-serif font-bold text-xl mx-auto mb-4">{step}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section ref={featuresRef} className="px-6 py-24 md:py-32 max-w-5xl mx-auto">
        <motion.div variants={container(0)} initial="hidden" animate={featuresInView ? 'visible' : 'hidden'} className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Built for depth</h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Every feature is designed to reveal how people think, not just how they look.
          </p>
        </motion.div>
        <motion.div
          variants={container(0.05)}
          initial="hidden"
          animate={featuresInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { icon: Radio, title: 'Signals', desc: 'Short posts about beliefs, values, or prompts. No photos required—your ideas lead.' },
            { icon: Zap, title: 'Resonate & challenge', desc: 'One tap to agree or to push back. See who thinks like you or isn’t afraid to disagree.' },
            { icon: MessageSquare, title: 'Quote', desc: 'Respond to a signal with a quote: expand, counter, or reflect. Start a real thread.' },
            { icon: BarChart3, title: 'MBTI & psychology', desc: 'Optional tests and analytics. Attachment style, conflict style, and more on your profile.' },
            { icon: Heart, title: 'Blink & match', desc: 'Blink to show interest. Match when it’s mutual. Chat unlocks when you’re both in.' },
            { icon: Shield, title: 'Privacy & safety', desc: 'You control what you share. Depth-first means less performative, more authentic.' },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div key={title} variants={item} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/20 transition-colors">
              <Icon className="w-8 h-8 text-[#d4b483] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Signals */}
      <section ref={signalsRef} className="px-6 py-24 md:py-32 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={container(0)} initial="hidden" animate={signalsInView ? 'visible' : 'hidden'} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">What’s a signal?</h2>
            <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto mb-10">
              A signal is a short post about something you believe, value, or think. It can answer a prompt like “My unpopular belief” or “What I need from a partner,” or be completely free-form.
            </p>
            <p className="text-[#737373] text-sm max-w-xl mx-auto">
              Others can resonate (agree), challenge (disagree thoughtfully), or quote (respond with their own take). Your feed is built from signals—and from the people who engage with them.
            </p>
          </motion.div>
          <motion.div
            variants={container(0.2)}
            initial="hidden"
            animate={signalsInView ? 'visible' : 'hidden'}
            className="p-6 sm:p-8 rounded-2xl bg-white/[0.06] border border-white/10 max-w-xl mx-auto"
          >
            <p className="text-xs font-mono text-[#d4b483] mb-2">Example signal</p>
            <p className="text-[#e5e5e5] italic leading-relaxed">
              “I respect people who can change their mind when presented with better evidence. Intellectual humility is the rarest and most attractive trait.”
            </p>
          </motion.div>
        </div>
      </section>

      {/* Psychology */}
      <section ref={psychRef} className="px-6 py-24 md:py-32 max-w-4xl mx-auto">
        <motion.div variants={container(0)} initial="hidden" animate={psychInView ? 'visible' : 'hidden'} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Psychology & compatibility</h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Optional tests and analytics help you—and others—understand how you relate, decide, and handle conflict.
          </p>
        </motion.div>
        <motion.div
          variants={container(0.1)}
          initial="hidden"
          animate={psychInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 gap-6"
        >
          {[
            { icon: BookOpen, title: 'MBTI & dimensions', desc: 'Discover your type and see it on your profile. Match with people who get how you think.' },
            { icon: Target, title: 'Attachment & conflict', desc: 'Take short tests on attachment style and conflict resolution. Share results to set expectations.' },
            { icon: BarChart3, title: 'Depth & growth', desc: 'Stability potential, growth potential, and compatibility readiness—all visible when you choose.' },
            { icon: Users, title: 'Transparent profiles', desc: 'See others’ signals and psychological data (if they’ve completed tests) before you match.' },
          ].map(({ icon: Icon, title, desc }) => (
            <motion.div key={title} variants={item} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
              <Icon className="w-8 h-8 text-[#d4b483] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <section ref={testimonialsRef} className="px-6 py-24 md:py-32 bg-white/[0.02]">
        <motion.div variants={container(0)} initial="hidden" animate={testimonialsInView ? 'visible' : 'hidden'} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">What people say</h2>
          <p className="text-[#a3a3a3] text-lg max-w-2xl mx-auto">
            Real feedback from people who care about depth.
          </p>
        </motion.div>
        <motion.div
          variants={container(0.1)}
          initial="hidden"
          animate={testimonialsInView ? 'visible' : 'hidden'}
          className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6"
        >
          {[
            { quote: 'Finally an app where I can show how I think before we ever talk. The signals changed everything.', name: 'Alex', handle: 'INTJ' },
            { quote: 'Resonating and challenging made me realize we actually disagree in a good way. We’re dating now.', name: 'Sam', handle: 'ENFP' },
            { quote: 'The psychological tests and MBTI on profiles—I feel like I know someone before we match.', name: 'Jordan', handle: 'INFJ' },
          ].map(({ quote, name, handle }) => (
            <motion.div key={name} variants={item} className="p-6 rounded-2xl bg-white/[0.04] border border-white/10">
              <Quote className="w-8 h-8 text-[#d4b483]/60 mb-4" />
              <p className="text-[#e5e5e5] text-sm leading-relaxed mb-4">&ldquo;{quote}&rdquo;</p>
              <p className="text-white font-medium">{name}</p>
              <p className="text-xs text-[#737373] font-mono">{handle}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="px-6 py-20">
        <motion.div
          variants={container(0)}
          initial="hidden"
          animate={statsInView ? 'visible' : 'hidden'}
          className="max-w-4xl mx-auto flex flex-wrap justify-center gap-12 sm:gap-20"
        >
          {[
            { value: 'Depth-first', label: 'Matching' },
            { value: 'Signals', label: 'Not just photos' },
            { value: 'Real', label: 'Conversations' },
          ].map(({ value, label }) => (
            <motion.div key={value} variants={item} className="text-center">
              <p className="text-2xl sm:text-3xl font-serif font-bold text-[#d4b483]">{value}</p>
              <p className="text-[#737373] text-sm uppercase tracking-wider mt-1">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FAQ */}
      <section ref={faqRef} className="px-6 py-24 md:py-32 max-w-2xl mx-auto">
        <motion.div variants={container(0)} initial="hidden" animate={faqInView ? 'visible' : 'hidden'} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Questions</h2>
        </motion.div>
        <motion.div variants={container(0.05)} initial="hidden" animate={faqInView ? 'visible' : 'hidden'} className="space-y-4">
          {[
            { q: 'Do I need to add photos?', a: 'No. Persona is built around signals—short posts about what you believe and value. You can add a profile photo if you want, but your ideas are the main profile.' },
            { q: 'What happens when I resonate or challenge?', a: 'Resonating means you agree with a signal; challenging means you disagree (and can add why). Both help the algorithm and other users see where you align or differ.' },
            { q: 'What’s a blink?', a: 'A blink is a way to show interest in someone without matching yet. If you both blink each other (or both accept a match), you unlock chat.' },
            { q: 'Are the psychological tests required?', a: 'No. MBTI and other tests are optional. If you complete them, results can show on your profile so others see compatibility and style.' },
          ].map(({ q, a }) => (
            <motion.div key={q} variants={item} className="p-5 rounded-xl bg-white/[0.04] border border-white/10">
              <h3 className="text-white font-medium mb-2">{q}</h3>
              <p className="text-[#a3a3a3] text-sm leading-relaxed">{a}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Final CTA */}
      <section ref={ctaRef} className="px-6 py-24 md:py-32">
        <motion.div
          variants={container(0)}
          initial="hidden"
          animate={ctaInView ? 'visible' : 'hidden'}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Ready to match on depth?</h2>
          <p className="text-[#a3a3a3] text-lg mb-10">
            Create your profile, post your first signal, and see who resonates.
          </p>
          <motion.button
            variants={item}
            type="button"
            onClick={onGetStarted}
            className="group px-10 py-4 rounded-2xl bg-[#d4b483] text-[#0a0a0a] font-semibold text-lg hover:bg-[#e5c993] transition-all shadow-lg shadow-[#d4b483]/20 inline-flex items-center justify-center gap-2"
          >
            Get started
            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}
