import { useEffect, useRef, useState } from 'react';

export default function ScrollAnimate({ children }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Mengubah status true jika elemen masuk layar, false jika keluar layar (In & Out)
        setIsVisible(entry.isIntersecting);
      },
      { 
        threshold: 0.1, // Elemen mulai beranimasi ketika 10% bagiannya mengintip di layar
        rootMargin: "0px 0px -50px 0px" // Memberikan ruang transisi sebelum menyentuh batas layar
      }
    );

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100' 
          : 'opacity-0 translate-y-12 scale-95 pointer-events-none'
      }`}
    >
      {children}
    </div>
  );
}