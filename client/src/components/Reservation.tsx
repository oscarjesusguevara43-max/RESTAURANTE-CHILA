import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Calendar as CalendarIcon, Loader2, CheckCircle2, Phone } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import reservationBg from "@assets/stock_images/chinese_restaurant_i_4dff3586.jpg";
import kungPaoImg from "@assets/Screenshot_20251223-144903_(1)_1766528406743.jpg";

const formSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(9, "Teléfono inválido"),
  date: z.date({ required_error: "Selecciona una fecha" }),
  time: z.string({ required_error: "Selecciona una hora" }),
  guests: z.string({ required_error: "Número de personas" }),
  comments: z.string().optional(),
});

export default function Reservation() {
  const [isSuccess, setIsSuccess] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      comments: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Simulate API call
    console.log(values);
    setTimeout(() => {
      setIsSuccess(true);
      form.reset();
    }, 1500);
  }

  const timeSlots = [
    "13:00", "13:30", "14:00", "14:30", "15:00",
    "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"
  ];

  return (
    <section id="reservations" className="relative py-24 flex items-center justify-center">
      {/* Background Parallax-ish */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <img src={reservationBg} alt="Background" className="w-full h-full object-cover" />
      </div>

      <div className="container relative z-20 px-4">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
          
          {/* Form Side */}
          <div className="w-full md:w-2/3 p-8 md:p-12">
            <div className="mb-8">
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Reservar Mesa</h2>
              <p className="text-gray-500">Asegura tu experiencia gastronómica con nosotros.</p>
            </div>

            {isSuccess ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900">¡Reserva Confirmada!</h3>
                <p className="text-gray-600 max-w-xs">
                  Gracias por elegir Chila. Hemos enviado los detalles a tu correo electrónico.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => setIsSuccess(false)}
                  className="mt-6"
                >
                  Hacer otra reserva
                </Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Fecha</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full pl-3 text-left font-normal border-gray-300",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP", { locale: es })
                                  ) : (
                                    <span>Seleccionar fecha</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="time"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Hora</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="border-gray-300">
                                <SelectValue placeholder="Seleccionar hora" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {timeSlots.map(time => (
                                <SelectItem key={time} value={time}>{time}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="guests"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Personas</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="border-gray-300">
                                <SelectValue placeholder="Número de personas" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                <SelectItem key={num} value={num.toString()}>{num} Personas</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Teléfono</FormLabel>
                          <FormControl>
                            <Input placeholder="04163584675" className="border-gray-300" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre Completo</FormLabel>
                          <FormControl>
                            <Input placeholder="Tu nombre" className="border-gray-300" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="Barturant@mail.com" className="border-gray-300" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="comments"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Comentarios Especiales (Opcional)</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Alergias, ocasión especial, etc." 
                            className="resize-none border-gray-300" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-white text-lg font-serif"
                    disabled={form.formState.isSubmitting}
                  >
                    {form.formState.isSubmitting ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Procesando...</>
                    ) : (
                      "Confirmar Reservación"
                    )}
                  </Button>
                </form>
              </Form>
            )}
          </div>

          {/* Info Side */}
          <div className="hidden lg:flex w-1/3 bg-[#1C1C1C] p-8 flex-col justify-between text-white overflow-y-auto max-h-[80vh]">
            {/* Featured Dish Image */}
            <div className="mb-8 -mx-8 -mt-8">
              <img 
                src={kungPaoImg} 
                alt="Plato destacado" 
                className="w-full h-64 object-cover"
              />
              <div className="p-6 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/80 to-transparent absolute bottom-0 left-0 right-0">
                <h4 className="text-xl font-serif font-bold text-white">Pollo Kung Pao</h4>
                <p className="text-sm text-gray-400">Nuestro clásico más aclamado</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-serif text-secondary mb-6">Información</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Dirección</p>
                  <p className="font-light">Gran Via de les Germanies, 12<br/>L'Eixample, 46004 València</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Horario</p>
                  <p className="font-light">Mar - Dom: 13:00 - 16:00</p>
                  <p className="font-light">Mar - Dom: 20:00 - 23:30</p>
                  <p className="text-sm text-red-400 mt-2">Lunes Cerrado</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 uppercase tracking-wider mb-1">Contacto</p>
                  <p className="font-light">Barturant@mail.com</p>
                  <p className="font-light">04163584675</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="text-sm text-gray-400 mb-4">¿Prefieres llamar?</p>
              <a 
                href="tel:04163584675"
                className="flex items-center gap-3 text-xl font-serif text-white hover:text-primary transition-colors group"
              >
                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10">
                  <Phone className="w-5 h-5" />
                </div>
                04163584675
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
