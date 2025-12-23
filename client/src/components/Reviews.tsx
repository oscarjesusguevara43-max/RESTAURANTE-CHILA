import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    id: 1,
    name: "Elena García",
    rating: 5,
    text: "Absolutamente espectacular. El pato laqueado es el mejor que he probado fuera de China. El ambiente es íntimo y elegante.",
    image: "EG"
  },
  {
    id: 2,
    name: "Carlos Rodriguez",
    rating: 4,
    text: "Gran experiencia culinaria. Los dim sum son una obra de arte. El servicio fue impecable, muy atentos a las alergias.",
    image: "CR"
  },
  {
    id: 3,
    name: "Sofia Chen",
    rating: 5,
    text: "Como persona de origen chino, puedo decir que los sabores son auténticos. Me sentí como en casa. ¡Volveré seguro!",
    image: "SC"
  },
  {
    id: 4,
    name: "Marc Torres",
    rating: 5,
    text: "El diseño del local es impresionante, pero la comida lo supera. Recomiendo el menú degustación para probar un poco de todo.",
    image: "MT"
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-[#181818] border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase text-sm">
            Testimoniales
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <Carousel 
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review) => (
              <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3 pl-6">
                <div className="bg-[#222] p-8 rounded-lg h-full border border-white/5 relative group hover:border-primary/30 transition-colors">
                  <Quote className="absolute top-6 right-6 text-white/10 w-8 h-8 group-hover:text-primary/20 transition-colors" />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < review.rating ? "text-secondary fill-secondary" : "text-gray-600"}`} 
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-300 italic font-light mb-8 leading-relaxed">
                    "{review.text}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <Avatar>
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-primary text-white">{review.image}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-white font-medium">{review.name}</p>
                      <p className="text-xs text-gray-500">Google Review</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 bg-transparent text-white border-white/20 hover:bg-primary hover:text-white hover:border-primary" />
          <CarouselNext className="hidden md:flex -right-12 bg-transparent text-white border-white/20 hover:bg-primary hover:text-white hover:border-primary" />
        </Carousel>

        <div className="text-center mt-12">
          <Button variant="link" className="text-secondary hover:text-white">
            Déjanos tu reseña en Google
          </Button>
        </div>
      </div>
    </section>
  );
}
