"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="MMP Driving Academy"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "radial-gradient",
      }}
      title="Your Journey to the Road Starts Here"
      description="Professional Code 8, 10, and 14 driving lessons in Arcadia, Pretoria. We provide reliable instruction and vehicle hire to help you gain your license with total peace of mind."
      tag="Trusted Driving School"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-preparing-get-driver-license_23-2150167546.jpg",
          imageAlt: "Driving instructor teaching student in car",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-taking-driver-s-license-exam_23-2149891387.jpg",
          imageAlt: "Driving academy car",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-lady-holding-looking-paper-map-sitting-inside-car_169016-25013.jpg",
          imageAlt: "A man and lady holding and looking at paper map sitting inside car",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-taking-driver-s-license-exam_23-2149891383.jpg",
          imageAlt: "Person taking driver's license exam",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-preparing-get-driver-license_23-2150167545.jpg",
          imageAlt: "Person preparing to get driver license",
        },
      ]}
      mediaAnimation="blur-reveal"
      rating={5}
      ratingText="Based on 5-star Google reviews"
      tagIcon={Award}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Professional Driving Instruction in Pretoria"
      buttons={[
        {
          text: "Call 061 756 1553",
          href: "tel:0617561553",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          label: "Vehicle Hire",
          title: "Test Vehicles",
          items: [
            "Code 8 vehicles",
            "Code 10 vehicles",
            "Code 14 vehicles",
          ],
        },
        {
          id: "f2",
          label: "Permits",
          title: "Professional Services",
          items: [
            "PDP Application support",
            "Booking assistance",
            "Test preparation",
          ],
        },
        {
          id: "f3",
          label: "Lessons",
          title: "Expert Instruction",
          items: [
            "Patient guidance",
            "Defensive driving",
            "Road rule mastery",
          ],
        },
      ]}
      title="Our Driving Services"
      description="Comprehensive training solutions designed to get you on the road quickly and confidently."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "24/7",
          description: "Around the Clock Availability",
        },
        {
          id: "m2",
          value: "5.0",
          description: "Google Rating",
        },
        {
          id: "m3",
          value: "Local",
          description: "Arcadia Central Access",
        },
      ]}
      title="Why Choose Us?"
      description="Serving the Pretoria community with flexible, reliable driving education."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah D.",
          role: "Student",
          testimonial: "The best driving school in Pretoria. Patient instructors and very flexible hours.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-traveler-road-trip_23-2148218408.jpg",
        },
        {
          id: "2",
          name: "Mark V.",
          role: "Student",
          testimonial: "Got my code 8 license in one go. Highly recommended training academy.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-boy-sitting-boat_23-2147562074.jpg",
        },
        {
          id: "3",
          name: "Elena K.",
          role: "Student",
          testimonial: "Professional and supportive. Helped me through my PDP process easily.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-car-holding-map-voyage_23-2148619947.jpg",
        },
        {
          id: "4",
          name: "James L.",
          role: "Student",
          testimonial: "Conveniently located in Arcadia and the 24/7 availability saved me.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-man-inside-car_23-2149201412.jpg",
        },
        {
          id: "5",
          name: "Tebogo M.",
          role: "Student",
          testimonial: "Quality driving lessons. Definitely worth the investment for peace of mind.",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-elegant-people-car-salon_1157-30144.jpg",
        },
      ]}
      title="Student Success Stories"
      description="Join our community of confident new drivers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Which codes do you train for?",
          content: "We provide instruction for Code 8, 10, and 14 vehicles.",
        },
        {
          id: "q2",
          title: "Do you offer vehicle hire for tests?",
          content: "Yes, we provide fully serviced vehicles for your driving tests.",
        },
        {
          id: "q3",
          title: "What are your operating hours?",
          content: "We operate 24 hours a day to provide maximum flexibility for our students.",
        },
      ]}
      sideTitle="Common Questions"
      sideDescription="Everything you need to know about starting your driving training with us."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get Started Today"
      description="Reach out to schedule your first lesson or enquire about our vehicle hire services."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "How can we help?",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/business-man-banner-concept-with-copy-space_23-2149601526.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="MMP Driving Academy"
      leftLink={{
        text: "© 2026 MMP Driving Academy",
        href: "#",
      }}
      rightLink={{
        text: "734 Park Street, Pretoria",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
