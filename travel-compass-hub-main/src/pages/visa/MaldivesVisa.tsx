import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import PageLoader from '@/components/PageLoader';
import AnimatedSection from '@/components/AnimatedSection';
import { FileCheck, Clock, Banknote, AlertCircle, FileText, Plane, Calendar, MessageCircle, ExternalLink } from 'lucide-react';
import { CONTACT } from '@/config/contact';

const PHONE_NUMBER = CONTACT.whatsappDigits;

const MaldivesVisa = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsApp = () => {
    const message = "Hello Rudraksh Safar, I want to plan a Maldives trip. Please assist with packages and travel requirements (Visa on Arrival).";
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (isLoading) {
    return <PageLoader type="visa" />;
  }

  return (
    <>
      <Helmet>
        <title>Maldives Visa for Indians 2026 - FREE Visa on Arrival | Rudraksh Safar</title>
        <meta name="description" content="Maldives is visa-free for Indians! Get 30-day free visa on arrival. Check requirements, documents needed, entry rules & travel tips for Maldives honeymoon." />
        <link rel="canonical" href="https://rudrakshsafar.com/visa/maldives" />
      </Helmet>

      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container max-w-4xl">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="text-6xl mb-4 block">🇲🇻</span>
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                Maldives Visa for Indians
              </h1>
              <p className="text-muted-foreground text-lg">
                FREE Visa on Arrival for Indian citizens
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-card border border-border rounded-xl p-4 text-center">
                <FileCheck className="w-6 h-6 text-secondary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Visa Type</p>
                <p className="font-semibold">FREE VOA</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 text-center">
                <Clock className="w-6 h-6 text-secondary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Processing</p>
                <p className="font-semibold">On Arrival</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 text-center">
                <Banknote className="w-6 h-6 text-secondary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Visa Fee</p>
                <p className="font-semibold text-green-600">FREE</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 text-center">
                <Calendar className="w-6 h-6 text-secondary mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Stay Duration</p>
                <p className="font-semibold">30 Days</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-serif font-bold mb-3 text-green-800 dark:text-green-200">
                🎉 No Visa Required!
              </h2>
              <p className="text-green-700 dark:text-green-300">
                Indians get a FREE 30-day tourist visa on arrival at Malé airport. No advance application needed. Just carry your documents and fly!
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
              <h2 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-secondary" />
                Documents Required
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>Valid passport (no minimum validity required, but 6 months recommended)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>Confirmed hotel/resort booking</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>Return flight ticket</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>Proof of sufficient funds for stay</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-secondary rounded-full mt-2 flex-shrink-0" />
                  <span>IMUGA Traveller Declaration (fill online before arrival)</span>
                </li>
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
              <h2 className="text-2xl font-serif font-bold mb-4 flex items-center gap-2">
                <Plane className="w-6 h-6 text-secondary" />
                Entry Rules & Tips
              </h2>
              <ul className="space-y-3 text-muted-foreground">
                <li>• Fill IMUGA declaration online 96 hours before arrival</li>
                <li>• Alcohol is strictly prohibited (only in resorts)</li>
                <li>• USD is widely accepted alongside Maldivian Rufiyaa</li>
                <li>• Most resorts provide speedboat/seaplane transfers</li>
                <li>• Bikinis allowed only at resorts, not on local islands</li>
                <li>• Respect Islamic customs on inhabited islands</li>
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={500}>
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-serif font-bold mb-4 text-red-800 dark:text-red-200">
                Things to Avoid
              </h2>
              <ul className="space-y-2 text-red-700 dark:text-red-300">
                <li>• Don't carry alcohol or pork products</li>
                <li>• Don't wear revealing clothes on local islands</li>
                <li>• Don't take coral or shells from the sea</li>
                <li>• Don't skip hotel booking confirmation</li>
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <div className="bg-card border border-border rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-serif font-bold mb-4">Best Time to Visit Maldives</h2>
              <p className="text-muted-foreground mb-4">
                <strong>November to April</strong> is best (dry season). May-October is monsoon with some rain but fewer crowds and lower prices.
              </p>
              <p className="text-muted-foreground">
                <strong>Honeymoon Tip:</strong> Book at least 2-3 months ahead for peak season (Dec-Jan).
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={700}>
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-800 dark:text-amber-200">Important Disclaimer</h3>
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    Entry requirements may change. Verify on the official Maldives Immigration website before travel.
                  </p>
                  <a
                    href="https://immigration.gov.mv/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-amber-800 dark:text-amber-200 underline text-sm mt-2"
                  >
                    Official Maldives Immigration <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={800}>
            <div className="bg-gradient-to-r from-secondary/20 to-secondary/10 border border-secondary/30 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-serif font-bold mb-4">Plan Your Maldives Honeymoon</h2>
              <p className="text-muted-foreground mb-6">
                Get exclusive Maldives packages with overwater villas, transfers & meals included.
              </p>
              <button
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>
          </AnimatedSection>
        </div>
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
};

export default MaldivesVisa;
