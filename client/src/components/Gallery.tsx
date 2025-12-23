import { useState } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Maximize2 } from "lucide-react";

import img1 from "@assets/stock_images/dim_sum_bamboo_steam_39cb685f.jpg";
import img2 from "@assets/stock_images/peking_duck_plated_e_0b60ec8c.jpg";
import img3 from "@assets/stock_images/chinese_restaurant_i_4dff3586.jpg";
import img4 from "@assets/stock_images/gourmet_chinese_food_c37c017c.jpg";

const galleryImages = [
  { id: 1, src: img1, alt: "Dim Sum tradicional", span: "row-span-1" },
  { id: 2, src: img2, alt: "Pato Pekín emplatado", span: "row-span-2" },
  { id: 3, src: img3, alt: "Interior del restaurante", span: "row-span-1" },
  { id: 4, src: img4, alt: "Platos gourmet", span: "row-span-2" },
  { id: 5, src: img1, alt: "Detalle de ingredientes", span: "row-span-1" },
  { id: 6, src: img3, alt: "Ambiente nocturno", span: "row-span-1" },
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
