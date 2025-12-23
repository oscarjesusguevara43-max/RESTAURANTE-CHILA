import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import kungPaoImg from "@assets/Screenshot_20251223-144903_(1)_1766528406743.jpg";

// Entradas
import lotusChips from "@assets/Screenshot_20251223-144853_(1)_1766529262214.jpg";
import dimSum from "@assets/Screenshot_20251223-183519_(2)_1766529613712.jpg";
import dimSumVerde from "@assets/Screenshot_20251223-183508_(1)_1766529613834.jpg";

// Platos Fuertes
import arrozFrito from "@assets/Screenshot_20251223-144935_(1)_1766529262069.jpg";
import sopaNoodles from "@assets/Screenshot_20251223-144859_(1)_1766529262100.jpg";
import berenjenasVerduras from "@assets/Screenshot_20251223-144849_(1)_1766529262287.jpg";
import pato from "@assets/Screenshot_20251223-144832_(1)_1766529262403.jpg";
import gambas from "@assets/Screenshot_20251223-144828_(1)_1766529262477.jpg";
import tofuVerduras from "@assets/Screenshot_20251223-144826_(1)_1766529262518.jpg";
import polloVerduras from "@assets/Screenshot_20251223-144818_(1)_1766529262597.jpg";

// Postres
import patoSalsaNegra from "@assets/Screenshot_20251223-144823_(1)_1766529262557.jpg";
import mochis from "@assets/Screenshot_20251223-183516_(1)_1766529613794.jpg";
import dumplingRosa from "@assets/Screenshot_20251223-183519_(1)_1766529613756.jpg";

// Bebidas
import licoresChinos from "@assets/Screenshot_20251223-183551_(1)_1766529613495.jpg";
import bobaTeUva from "@assets/Screenshot_20251223-183626_(1)_1766529613630.jpg";
import bobasVariadas from "@assets/Screenshot_20251223-183622_(1)_1766529613672.jpg";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  tags?: ("spicy" | "vegan" | "gluten-free")[];
  isChefSpecial?: boolean;
  image?: string;
};

const menuItems: Record<string, MenuItem[]> = {
  starters: [
    { id: "s1", name: "Dim Sum Imperial", description: "Selección de 4 piezas rellenas de gambas y cerdo ibérico", price: "12€", tags: ["gluten-free"], image: dimSum },
    { id: "s2", name: "Lotus Chips Crujiente", description: "Rodajas de loto frito con especias sichuan y cebollino", price: "10€", isChefSpecial: true, image: lotusChips },
    { id: "s3", name: "Dim Sum Verde", description: "Dumplings al vapor rellenos de verduras y camarones", price: "9€", image: dimSumVerde },
    { id: "s4", name: "Edamame Trufado", description: "Vainas de soja salteadas con aceite de trufa y sal maldón", price: "8€", tags: ["vegan", "gluten-free"] },
  ],
  mains: [
    { id: "m1", name: "Pato Laqueado Pekín", description: "Pato glaseado con salsa hoisin, cebollino y especias (Para 2)", price: "45€", isChefSpecial: true, image: pato },
    { id: "m2", name: "Arroz Frito Especial", description: "Arroz salteado con camarones, pollo y verduras frescas", price: "18€", image: arrozFrito },
    { id: "m3", name: "Pollo Kung Pao", description: "Clásico salteado con cacahuetes, verduras y chili seco", price: "18€", tags: ["spicy"], image: kungPaoImg },
    { id: "m4", name: "Berenjenas Yu Xiang", description: "Berenjenas estofadas en salsa de ajo, vinagre negro y verduras", price: "16€", tags: ["vegan"], image: berenjenasVerduras },
    { id: "m5", name: "Gambas al Wok", description: "Camarones salteados con verduras crujientes y salsa agridulce", price: "22€", image: gambas },
    { id: "m6", name: "Sopa de Fideos con Carne", description: "Fideos tiernos en caldo aromático con carne y hierbas frescas", price: "14€", image: sopaNoodles },
    { id: "m7", name: "Tofu Mapo a la Sichuan", description: "Tofu sedoso en salsa roja picante con pimienta de Sichuan", price: "15€", tags: ["spicy", "vegan"], image: tofuVerduras },
    { id: "m8", name: "Pollo con Verduras", description: "Pollo tierno salteado con brócoli, pimiento y salsa hoisin", price: "17€", image: polloVerduras },
  ],
  desserts: [
    { id: "d1", name: "Mochis de Frutas", description: "Pastelillos de arroz glutinoso con relleno de frutas tropicales", price: "7€", tags: ["gluten-free"], image: mochis },
    { id: "d2", name: "Dumplings Dulces Rosa", description: "Dumplings rellenos de pasta de judías rojas y azúcar", price: "8€", image: dumplingRosa },
    { id: "d3", name: "Pato Glaseado Dulce", description: "Postre inspirado en el pato pekín con chocolate y salsa negra", price: "9€", isChefSpecial: true, image: patoSalsaNegra },
  ],
  drinks: [
    { id: "dr1", name: "Licores Tradicionales Chinos", description: "Selección de bebidas alcohólicas auténticas de China", price: "15€", image: licoresChinos },
    { id: "dr2", name: "Boba Tea Uva", description: "Té con perlas de tapioca y sabor a uva fresca", price: "6€", image: bobaTeUva },
    { id: "dr3", name: "Bebidas Boba Variadas", description: "Mezcla de bebidas de tapioca con frutas naturales", price: "6.5€", image: bobasVariadas },
    { id: "dr4", name: "Té Jazmín Imperial", description: "Té verde aromático con flores de jazmín auténticas", price: "4€" },
  ],
};

const TagIcon = ({ type }: { type: "spicy" | "vegan" | "gluten-free" }) => {
  const config = {
    spicy: { color: "text-red-500", label: "Picante", char: "🌶️" },
    vegan: { color: "text-green-500", label: "Vegetariano", char: "🌱" },
    "gluten-free": { color: "text-amber-500", label: "Sin Gluten", char: "🌾" },
  };
  const { color, label, char } = config[type];
  
  return (
    <Tooltip>
      <TooltipTrigger>
        <span className={`text-lg cursor-help ${color}`}>{char}</span>
      </TooltipTrigger>
      <TooltipContent>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
};

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("mains");

  return (
    <section id="menu" className="py-24 bg-[#181818]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Nuestra Carta
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4">
            Explora nuestros sabores
          </h2>
        </div>

        {/* Plato Destacado del Chef */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mb-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gradient-to-r from-primary/10 to-secondary/10 p-8 rounded-xl border border-white/10"
        >
          <div>
            <Badge className="bg-primary text-white mb-4">PLATO DESTACADO</Badge>
            <h3 className="text-3xl font-serif font-bold text-white mb-4">
              Pollo Kung Pao
            </h3>
            <p className="text-white/80 font-light text-lg mb-6">
              Nuestro clásico más aclamado. Trozos de pollo crujiente en salsa de ajo y vinagre, 
              con cacahuetes tostados, chiles rojos secos y un toque de pimienta de Sichuan. 
              Una explosión de sabores auténticos de Sichuan que deleitará tu paladar.
            </p>
            <p className="text-2xl font-serif font-bold text-secondary">22€</p>
          </div>
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary/20 rounded-full blur-3xl" />
            <img 
              src={kungPaoImg} 
              alt="Pollo Kung Pao Destacado" 
              className="w-full h-auto rounded-lg shadow-2xl relative z-10 object-cover"
            />
          </div>
        </motion.div>

        <Tabs defaultValue="mains" className="w-full max-w-4xl mx-auto" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 bg-transparent border-b border-white/10 mb-12">
            {[
              { id: "starters", label: "Entradas" },
              { id: "mains", label: "Platos Fuertes" },
              { id: "desserts", label: "Postres" },
              { id: "drinks", label: "Bebidas" },
            ].map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none text-muted-foreground hover:text-white transition-colors text-sm md:text-lg font-serif py-4"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {menuItems[activeTab]?.map((item) => (
                <div 
                  key={item.id} 
                  className="group flex flex-col md:flex-row gap-6 md:items-center justify-between border-b border-white/5 pb-6 hover:bg-white/5 p-4 rounded-lg transition-colors"
                >
                  {item.image && (
                    <div className="w-full md:w-40 h-40 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg shadow-lg group-hover:shadow-2xl transition-shadow duration-300"
                      />
                    </div>
                  )}
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-serif text-white group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      {item.isChefSpecial && (
                        <Badge variant="outline" className="text-secondary border-secondary text-[10px] uppercase tracking-wider">
                          Chef's Choice
                        </Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground font-light text-sm md:text-base mb-4">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center justify-between gap-6">
                      <div className="flex gap-2">
                        {item.tags?.map((tag) => (
                          <TagIcon key={tag} type={tag} />
                        ))}
                      </div>
                      <span className="text-xl font-bold text-secondary font-serif">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Tabs>

        <div className="mt-16 text-center">
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 gap-2 h-12 px-8">
            <Download className="w-4 h-4" />
            Descargar Menú Completo (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
}
