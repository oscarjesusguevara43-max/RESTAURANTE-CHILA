import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

import img1 from "@assets/Screenshot_20251223-144957_(2)_1766529012504.jpg";
import img2 from "@assets/Screenshot_20251223-144935_(1)_1766529012560.jpg";
import img3 from "@assets/Screenshot_20251223-144901_(1)_1766529012598.jpg";
import img4 from "@assets/Screenshot_20251223-144859_(1)_1766529012638.jpg";
import img5 from "@assets/Screenshot_20251223-144856_(1)_1766529012675.jpg";
import img6 from "@assets/Screenshot_20251223-144853_(1)_1766529012718.jpg";
import img7 from "@assets/Screenshot_20251223-144855_(1)_1766529012765.jpg";
import img8 from "@assets/Screenshot_20251223-144850_(1)_1766529012812.jpg";
import img9 from "@assets/Screenshot_20251223-144849_(1)_1766529012858.jpg";
import img10 from "@assets/Screenshot_20251223-144834_(1)_1766529012902.jpg";
import img11 from "@assets/Screenshot_20251223-144841_(1)_1766529012947.jpg";
import img12 from "@assets/Screenshot_20251223-144847_(1)_1766529013001.jpg";
import img13 from "@assets/Screenshot_20251223-144832_(1)_1766529013043.jpg";
import img14 from "@assets/Screenshot_20251223-144830_(1)_1766529013084.jpg";
import img15 from "@assets/Screenshot_20251223-144828_(1)_1766529013123.jpg";
import img16 from "@assets/Screenshot_20251223-144826_(1)_1766529013160.jpg";
import img17 from "@assets/Screenshot_20251223-144811_(1)_1766529013199.jpg";
import img18 from "@assets/Screenshot_20251223-144816_(1)_1766529013240.jpg";
import img19 from "@assets/Screenshot_20251223-144818_(1)_1766529013281.jpg";
import img20 from "@assets/Screenshot_20251223-144823_(1)_1766529013322.jpg";

const galleryImages = [
  { id: 1, src: img2, alt: "Arroz Frito Popular", span: "row-span-1" },
  { id: 2, src: img3, alt: "Tofu Mapo a la Sichuan", span: "row-span-2" },
  { id: 3, src: img4, alt: "Sopa de Fideos y Carne", span: "row-span-1" },
  { id: 4, src: img8, alt: "Carne con Verduras", span: "row-span-2" },
  { id: 5, src: img12, alt: "Gambas al Wok", span: "row-span-1" },
  { id: 6, src: img13, alt: "Pato Laqueado Pekín", span: "row-span-1" },
  { id: 7, src: img17, alt: "Ambiente Restaurante", span: "row-span-2" },
  { id: 8, src: img14, alt: "Arroz Frito Gourmet", span: "row-span-1" },
  { id: 9, src: img19, alt: "Camarones y Verduras", span: "row-span-1" },
  { id: 10, src: img6, alt: "Lotus Chips Crujiente", span: "row-span-1" },
  { id: 11, src: img18, alt: "Interior Elegante", span: "row-span-2" },
  { id: 12, src: img20, alt: "Pato con Salsa Negra", span: "row-span-1" },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-secondary font-medium tracking-widest uppercase text-sm">
            Galería
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4">
            Un festín para los sentidos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[300px]">
          {galleryImages.map((img, index) => (
            <Dialog key={img.id}>
              <DialogTrigger asChild>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative group overflow-hidden rounded-lg cursor-pointer ${img.span}`}
                  onClick={() => setSelectedImage(img.src)}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Maximize2 className="text-white w-8 h-8 opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300" />
                  </div>
                </motion.div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl bg-transparent border-none p-0 overflow-hidden shadow-none">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-auto max-h-[90vh] object-contain rounded-md"
                />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
