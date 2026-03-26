"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardNineteen from '@/components/sections/feature/FeatureCardNineteen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="inset"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Vantage Social"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Scaling Brands Through Premium Content"
      description="We craft high-performance social strategies and visual identities for luxury brands, creators, and visionaries ready to dominate their digital landscape."
      buttons={[
        {
          text: "Start Your Growth",
          href: "#contact",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/modern-abstract-3d-fluid-motion-backgrou-1774546476390-7317460d.png"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Precision Social Strategy"
      description="We merge data-driven insights with editorial-grade design to ensure every post feels bespoke. Our agency operates at the intersection of cultural relevance and commercial impact."
      bulletPoints={[
        {
          title: "Creative Direction",
          description: "High-end art direction for every campaign pillar.",
        },
        {
          title: "Performance Analytics",
          description: "Transparent reporting for ROI-focused social growth.",
        },
        {
          title: "Audience Strategy",
          description: "Deep persona analysis to capture your target market.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/professional-design-team-working-in-a-mo-1774546477299-b1454dc2.png"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNineteen
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          tag: "Strategy",
          title: "Content Strategy",
          subtitle: "A blueprint for influence",
          description: "Detailed publishing calendars and content pillars designed to skyrocket engagement.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/minimalist-geometric-icons-representatio-1774546476313-14b03c2b.png",
        },
        {
          id: 2,
          tag: "Visuals",
          title: "Premium Production",
          subtitle: "Visuals that demand attention",
          description: "Cinema-grade photography and motion graphics tailored for modern platform algorithms.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/professional-cinema-grade-camera-setup-i-1774546476202-0421d12a.png",
        },
        {
          id: 3,
          tag: "Growth",
          title: "Paid Media Management",
          subtitle: "Conversions that count",
          description: "Data-backed ad spend management across all major social media networks.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/abstract-visualization-of-internet-conne-1774546476953-83df0c3c.png",
        },
      ]}
      title="Full-Service Social Ecosystem"
      description="Everything your brand needs to move from static presence to active influence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Julian Thorne",
          role: "CMO",
          testimonial: "The most professional agency we have ever worked with. The aesthetic quality is unmatched.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/portrait-of-a-confident-ceo-elegant-prof-1774546475597-3d32dc58.png",
        },
        {
          id: "2",
          name: "Elena Vargos",
          role: "Founder",
          testimonial: "Vantage completely transformed our visual storytelling. Our engagement grew 300% in six months.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/portrait-of-a-creative-visionary-founder-1774546476419-359f2fef.png",
        },
        {
          id: "3",
          name: "Marcus Chen",
          role: "CEO",
          testimonial: "Strategic, efficient, and exceptionally creative. A true partner for our digital growth journey.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/smart-confident-entrepreneur-portrait-mo-1774546475583-a13395d0.png",
        },
        {
          id: "4",
          name: "Sophia Laine",
          role: "Marketing Director",
          testimonial: "Exquisite attention to detail. Every post felt like a brand asset rather than filler content.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3BUb7KDTsNEbBvWe7gnYTNahK2s/fashionable-marketing-director-portrait--1774546476329-14f74b9d.png",
        },
      ]}
      title="Voices of Impact"
      description="Collaborations with the world's most innovative brands."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How does your creative process begin?",
          content: "We initiate with a deep-dive brand audit, competitor analysis, and clear goal alignment.",
        },
        {
          id: "2",
          title: "Do you provide ROI reporting?",
          content: "Absolutely. We provide monthly, data-rich reports outlining key metrics and performance benchmarks.",
        },
        {
          id: "3",
          title: "What makes your agency 'premium'?",
          content: "Our commitment to editorial standards, custom production, and white-glove communication.",
        },
      ]}
      sideTitle="Agency Logistics"
      sideDescription="Questions about our workflow, partnership terms, and creative process."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to redefine your digital presence?"
      buttons={[
        {
          text: "Inquire About Partnerships",
          href: "mailto:hello@vantagesocial.co",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Vantage Social"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Instagram",
        href: "https://instagram.com",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
