import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Download, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import kungPaoImg from "@assets/Screenshot_20251223-144903_(1)_1766528406743.jpg";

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
    { id: "s1", name: "Dim Sum Imperial", description: "Selección de 4 piezas rellenas de gambas y cerdo ibérico", price: "12€", tags: ["gluten-free"] },
    { id: "s2", name: "Rollitos de Pato Pekín", description: "Crujientes rollitos rellenos de pato asado y verduras", price: "10€", isChefSpecial: true },
    { id: "s3", name: "Sopa Wonton", description: "Caldo claro de pollo con wontons de langostinos", price: "9€" },
    { id: "s4", name: "Edamame Trufado", description: "Vainas de soja salteadas con aceite de trufa y sal maldón", price: "8€", tags: ["vegan", "gluten-free"] },
  ],
  mains: [
    { id: "m1", name: "Pato Laqueado Pekín", description: "Servido con crepes, cebollino y salsa hoisin casera (Para 2)", price: "45€", isChefSpecial: true },
    { id: "m2", name: "Ternera Szechuan", description: "Tiras de ternera crujiente con salsa picante y pimienta de Sichuan", price: "22€", tags: ["spicy"] },
    { id: "m3", name: "Pollo Kung Pao", description: "Clásico salteado con cacahuetes, verduras y chili seco", price: "18€", tags: ["spicy"] },
    { id: "m4", name: "Berenjenas Yu Xiang", description: "Berenjenas estofadas en salsa de ajo y vinagre negro", price: "16€", tags: ["vegan"] },
  ],
  desserts: [
    { id: "d1", name: "Mochi de Té Verde", description: "Pastel de arroz glutinoso relleno de helado de matcha", price: "7€", tags: ["gluten-free"] },
    { id: "d2", name: "Plátano Frito", description: "Con helado de vainilla y sirope de caramelo salado", price: "6€" },
    { id: "d3", name: "Coulant de Sésamo Negro", description: "Volcán de chocolate blanco y sésamo negro", price: "9€", isChefSpecial: true },
  ],
  drinks: [
    { id: "dr1", name: "Té Jazmín Imperial", description: "Té verde aromático con flores de jazmín", price: "4€" },
    { id: "dr2", name: "Cerveza Tsingtao", description: "Cerveza lager china premium", price: "3.5€" },
    { id: "dr3", name: "Cóctel Dragón Rojo", description: "Vodka, litchi, frambuesa y un toque de chile", price: "12€" },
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
                  className="group flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-6 hover:bg-white/5 p-4 rounded-lg transition-colors"
                >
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
                    <p className="text-muted-foreground font-light text-sm md:text-base">
                      {item.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between md:justify-end gap-6 mt-4 md:mt-0 w-full md:w-auto">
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
