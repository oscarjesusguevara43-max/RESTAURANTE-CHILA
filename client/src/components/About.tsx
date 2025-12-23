import { motion } from "framer-motion";
import chefImg from "@assets/Screenshot_20251223-181605_(1)_1766528208977.jpg";

export default function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-medium tracking-widest uppercase text-sm">
              Nuestra Historia
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-8">
              Tradición Milenaria, <br />
              <span className="text-primary">Experiencia Moderna</span>
            </h2>
            
            <div className="space-y-6 text-muted-foreground text-lg font-light leading-relaxed">
              <p>
                En el corazón vibrante de L'Eixample, nace Restaurante Chila con una visión clara: revivir los sabores legendarios de la China imperial, fusionándolos con la sofisticación de la alta cocina contemporánea.
              </p>
              <p>
                Nuestra propuesta culinaria honra las técnicas ancestrales del wok, el arte del dim sum y la filosofía del equilibrio, utilizando ingredientes frescos y locales de la más alta calidad. Cada plato es una travesía sensorial que conecta el bullicio de Shanghai con la serenidad de los jardines de Suzhou.
              </p>
              <p>
                En Chila, no solo cocinamos comida: narramos historias, evocamos memorias y celebramos la cultura a través del sabor.
              </p>
            </div>

            <div className="mt-12 p-6 border border-white/10 bg-white/5 rounded-lg inline-block">
              <p className="text-xl font-serif italic text-secondary mb-2">
                "La cocina no es solo comida, es el lenguaje con el que expresamos nuestra cultura y amor."
              </p>
              <div className="flex items-center gap-4 mt-4">
                <div className="h-[1px] w-12 bg-primary"></div>
                <span className="text-white font-medium">Chef Zhang Yuxuan (张宇轩), Ejecutivo</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute top-4 -left-4 w-full h-full border-2 border-secondary/30 rounded-lg z-0" />
            <div className="relative z-10 overflow-hidden rounded-lg shadow-2xl">
              <img 
                src={chefImg} 
                alt="Chef Li Wei en la cocina" 
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <h3 className="text-2xl font-serif text-white">Maestría en cada detalle</h3>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
