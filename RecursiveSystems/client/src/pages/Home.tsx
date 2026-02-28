import { useState, useEffect } from 'react';

export default function Home() {
  const [stage, setStage] = useState<'typing-recursive' | 'typing-systems' | 'moving' | 'complete'>('typing-recursive');
  const [recursiveText, setRecursiveText] = useState('');
  const [systemsText, setSystemsText] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const recursiveFull = 'recursive';
  const systemsFull = 'systems';
  
  useEffect(() => {
    if (stage === 'typing-recursive') {
      if (recursiveText.length < recursiveFull.length) {
        const timeout = setTimeout(() => {
          setRecursiveText(recursiveFull.slice(0, recursiveText.length + 1));
        }, 120);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => setStage('typing-systems'), 400);
      }
    } else if (stage === 'typing-systems') {
      if (systemsText.length < systemsFull.length) {
        const timeout = setTimeout(() => {
          setSystemsText(systemsFull.slice(0, systemsText.length + 1));
        }, 120);
        return () => clearTimeout(timeout);
      } else {
        setTimeout(() => setStage('moving'), 800);
      }
    } else if (stage === 'moving') {
      setTimeout(() => setStage('complete'), 800);
    }
  }, [recursiveText, systemsText, stage]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
      {/* Logo - animates from center to top-left, then fades on scroll */}
      <div
        className={`fixed z-50 transition-all duration-700 ease-in-out ${
          stage === 'typing-recursive' || stage === 'typing-systems'
            ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' 
            : 'top-8 md:top-12 left-8 md:left-16 translate-x-0 translate-y-0'
        } ${scrolled && stage === 'complete' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <div className={`transition-all duration-700 ${(stage === 'typing-recursive' || stage === 'typing-systems') ? 'scale-150 md:scale-200' : 'scale-100'}`}>
          <div className="relative">
            <div className="text-4xl md:text-5xl lowercase" style={{ letterSpacing: '-0.08em' }} data-testid="text-logo-recursive">
              {recursiveText}
              {stage === 'typing-recursive' && <span className="animate-pulse">|</span>}
            </div>
            <div className="text-3xl md:text-4xl italic lowercase mt-[-6px] md:mt-[-8px]" style={{ letterSpacing: '-0.04em' }} data-testid="text-logo-systems">
              {systemsText}
              {stage === 'typing-systems' && <span className="animate-pulse">|</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Contact options in header - fades on scroll */}
      <header 
        className={`fixed top-0 right-0 z-40 px-8 md:px-16 py-8 md:py-12 transition-all duration-500 ${
          stage === 'complete' ? 'opacity-100' : 'opacity-0'
        } ${scrolled ? 'opacity-0 pointer-events-none' : ''}`}
      >
        <div className="flex items-center gap-6 text-right">
          <a 
            href="mailto:recursystems@gmail.com?subject=I've%20never%20emailed%20an%20AI%20before"
            className="text-base md:text-lg hover:opacity-70 transition-opacity"
            style={{ letterSpacing: '-0.02em' }}
            data-testid="link-email-header"
          >
            email
          </a>
          <span className="opacity-30">/</span>
          <a 
            href="tel:+16122610784"
            className="text-base md:text-lg hover:opacity-70 transition-opacity"
            style={{ letterSpacing: '-0.02em' }}
            data-testid="link-phone-header"
          >
            call
          </a>
        </div>
      </header>

      {/* Main Content - fades in after logo moves, LEFT ALIGNED */}
      <div 
        className={`transition-opacity duration-1000 ${
          stage === 'complete' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {/* Hero Section - LEFT ALIGNED */}
        <section className="min-h-screen flex items-center px-8 md:px-16 pt-32 pb-20">
          <div className="max-w-[1100px]">
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl mb-12 md:mb-16 leading-[1] lowercase animate-slide-up"
              style={{ 
                letterSpacing: '-0.06em',
                animationDelay: '100ms',
                animationFillMode: 'backwards'
              }}
              data-testid="heading-hero"
            >
              we build ai infrastructure that improves itself.
            </h1>
            
            <p 
              className="text-xl md:text-2xl lg:text-3xl leading-[1.3] opacity-70 mb-20 max-w-[700px] lowercase animate-slide-up"
              style={{ 
                letterSpacing: '-0.04em',
                animationDelay: '350ms',
                animationFillMode: 'backwards'
              }}
              data-testid="text-subheadline"
            >
              while others sell static implementations, we build appreciating assets that automatically capture every ai model improvement.
            </p>

            <div 
              className="space-y-8 animate-slide-up"
              style={{ 
                animationDelay: '600ms',
                animationFillMode: 'backwards'
              }}
            >
              <p className="text-sm md:text-base opacity-50 lowercase" style={{ letterSpacing: '-0.02em' }}>
                experience our ai systems now:
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
                <a 
                  href="mailto:recursystems@gmail.com?subject=I've%20never%20emailed%20an%20AI%20before"
                  className="group flex flex-col gap-2 hover:opacity-70 transition-opacity"
                  data-testid="link-email-cta"
                >
                  <span className="text-xs md:text-sm opacity-50 lowercase" style={{ letterSpacing: '-0.02em' }}>
                    email our ai
                  </span>
                  <span className="text-2xl md:text-3xl lg:text-4xl" style={{ letterSpacing: '-0.02em' }}>
                    recursystems@gmail.com
                  </span>
                </a>

                <div className="hidden sm:block opacity-20 text-3xl">
                  /
                </div>

                <a 
                  href="tel:+16122610784"
                  className="group flex flex-col gap-2 hover:opacity-70 transition-opacity"
                  data-testid="link-phone-cta"
                >
                  <span className="text-xs md:text-sm opacity-50 lowercase" style={{ letterSpacing: '-0.02em' }}>
                    call our ai
                  </span>
                  <span className="text-2xl md:text-3xl lg:text-4xl" style={{ letterSpacing: '-0.02em' }}>
                    +1 612 261 0784
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer - LEFT ALIGNED */}
        <footer className="px-8 md:px-16 py-12">
          <p className="text-xs md:text-sm opacity-40 lowercase" style={{ letterSpacing: '-0.02em' }} data-testid="text-copyright">
            recursive systems © 2025
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        .animate-slide-up {
          animation: slide-up 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}
