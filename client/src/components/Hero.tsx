import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroBg from "@assets/stock_images/gourmet_chinese_food_c37c017c.jpg";

export default function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" /> {/* 40-50% opacity overlay */}
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src={heroBg}
          alt="Signature Dish"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-secondary font-sans font-medium tracking-[0.2em] uppercase text-sm md:text-base mb-4">
            Restaurante Chila
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-6 leading-tight">
            Sabores del <span className="text-primary italic">Dragón</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
            Auténtica cocina china con alma oriental y un toque de oro en el corazón de Valencia.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white min-w-[180px] h-14 text-lg font-serif"
              onClick={() => scrollToSection("reservations")}
            >
              Reserva tu mesa
            </Button>
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white min-w-[180px] h-14 text-lg font-serif"
              onClick={() => scrollToSection("menu")}
            >
              Ver menú
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        onClick={() => scrollToSection("about")}
      >
        <ChevronDown className="w-10 h-10 text-white/70 hover:text-white transition-colors" />
      </motion.div>
    </section>
  );
}
