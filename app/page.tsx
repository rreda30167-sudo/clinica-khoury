"use client";

import React, { useMemo, useState } from "react";
import {
  Calendar,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Crown,
  HeartHandshake,
  MessageCircle,
  CheckCircle2,
  Clock3,
  ChevronRight,
  Award,
  ScanLine,
  SmilePlus,
  Stethoscope,
  X,
  Check,
  Mail,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export default function PaginaWebDentista() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTurno, setSelectedTurno] = useState("manana");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    emailContacto: "",
    motivo: "Primera visita",
  });

  const telefono = "937578615";
  const whatsapp = "34937578615";
  const email = "info@drkhoury.com";
  const direccion = "Avinguda de Jaume Recoder, 2, 08301 Mataró, Barcelona";

  const servicios = [
    {
      icon: <Sparkles className="h-6 w-6" />,
      titulo: "Estética dental",
      texto:
        "Diseño de sonrisa, carillas y blanqueamiento con resultados naturales, armónicos y elegantes.",
    },
    {
      icon: <Stethoscope className="h-6 w-6" />,
      titulo: "Odontología general",
      texto:
        "Prevención, revisiones, limpiezas y tratamientos personalizados para mantener una salud bucodental excelente.",
    },
    {
      icon: <ScanLine className="h-6 w-6" />,
      titulo: "Diagnóstico avanzado",
      texto:
        "Planificación precisa gracias a una visión clínica integral y a una atención minuciosa desde la primera visita.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      titulo: "Implantología",
      texto:
        "Soluciones funcionales y estéticas para recuperar comodidad, seguridad y una sonrisa duradera.",
    },
    {
      icon: <SmilePlus className="h-6 w-6" />,
      titulo: "Rehabilitación oral",
      texto:
        "Tratamientos completos para casos complejos con un enfoque cuidadoso, honesto y altamente profesional.",
    },
    {
      icon: <HeartHandshake className="h-6 w-6" />,
      titulo: "Atención cercana",
      texto:
        "Acompañamiento claro y humano en cada fase del tratamiento, resolviendo dudas con honestidad y detalle.",
    },
  ];

  const ventajas = [
    "Primera visita orientada a un diagnóstico claro y personalizado.",
    "Clínica moderna en Mataró con espacios elegantes y luminosos.",
    "Atención profesional, cercana y centrada en la tranquilidad del paciente.",
    "Experiencia destacada en odontología avanzada y rehabilitaciones complejas.",
  ];

  const resenas = [
    {
      nombre: "Leonardo Gandolfo",
      texto:
        "Excelente, súper profesionales. Te explican claramente de qué debes preocuparte con tu boca, sin hacer propuestas innecesarias.",
      fecha: "Hace 2 semanas",
    },
    {
      nombre: "Silvana Fernandez",
      texto:
        "Muy buena mi experiencia. Vine por una limpieza bucal y al detectar que mi muela del juicio estaba en muy mal estado decidieron hacerme un lugar para extraerla.",
      fecha: "Hace 8 meses",
    },
    {
      nombre: "Josep",
      texto:
        "La clínica estaba impecable y el trato fue muy cercano y muy profesional.",
      fecha: "Hace 1 mes",
    },
    {
      nombre: "Estela Toledo",
      texto:
        "El Dr. Khoury es un excelente profesional, trabaja con honestidad y el resultado de su trabajo ha sido excelente. Muy agradecida.",
      fecha: "Hace 3 meses",
    },
    {
      nombre: "Toni Jimenez",
      texto:
        "Mi experiencia ha sido espectacular. El Dr. Khoury es sin duda un gran profesional, amable, cariñoso y sobre todo sincero.",
      fecha: "Hace 2 años",
    },
    {
      nombre: "Éber Rueda Perez",
      texto:
        "Desde el primer momento el trato fue exquisito. Grandes profesionales que me aconsejaron en cada momento.",
      fecha: "Hace 3 años",
    },
  ];

  const galeria = [
    {
      src: "/clinica-recepcion-1.png",
      alt: "Recepción de Clínica Dental Dr. Khoury",
    },
    {
      src: "/clinica-recepcion-2.png",
      alt: "Entrada y sala de espera de Clínica Dental Dr. Khoury",
    },
    {
      src: "/clinica-box.png",
      alt: "Box dental de la clínica",
    },
    {
      src: "/clinica-pasillo.png",
      alt: "Pasillo interior de la clínica",
    },
    {
      src: "/clinica-sala-espera.png",
      alt: "Sala de espera de Clínica Dental Dr. Khoury",
    },
  ];

  const proceso = [
    {
      titulo: "Primera visita",
      texto:
        "Escuchamos tu caso, revisamos tu salud bucodental y te explicamos con claridad qué opciones tienes.",
    },
    {
      titulo: "Diagnóstico y planificación",
      texto:
        "Diseñamos un plan de tratamiento personalizado priorizando salud, funcionalidad y estética natural.",
    },
    {
      titulo: "Tratamiento y seguimiento",
      texto:
        "Llevamos a cabo cada fase con precisión, cercanía y seguimiento para que te sientas tranquilo en todo momento.",
    },
  ];

  const especialidades = [
    "Implantes dentales",
    "Estética dental",
    "Limpieza y prevención",
    "Blanqueamiento dental",
    "Rehabilitación oral",
    "Odontología general",
    "Diagnóstico avanzado",
    "Atención personalizada",
  ];

  const faq = [
    {
      pregunta: "¿Dónde está ubicada la clínica?",
      respuesta:
        "Estamos en Avinguda de Jaume Recoder, 2, 08301 Mataró, Barcelona.",
    },
    {
      pregunta: "¿Cómo puedo pedir cita?",
      respuesta:
        "Puedes llamarnos al 937 57 86 15, escribirnos por WhatsApp o enviarnos un email desde la propia web.",
    },
    {
      pregunta: "¿Tratáis casos complejos?",
      respuesta:
        "Sí. La clínica trabaja también casos avanzados y rehabilitaciones complejas con una valoración individualizada.",
    },
    {
      pregunta: "¿Qué enfoque tiene la clínica?",
      respuesta:
        "Un trato cercano, honesto y profesional, con explicaciones claras y una planificación cuidada para cada paciente.",
    },
  ];

  const agenda = [
    {
      dia: "Lunes, 17 de marzo",
      manana: ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"],
      tarde: ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30"],
    },
    {
      dia: "Martes, 18 de marzo",
      manana: ["09:30", "10:00", "10:30", "11:00", "11:30", "12:00"],
      tarde: ["16:30", "17:00", "17:30", "18:00", "18:30", "19:00"],
    },
    {
      dia: "Miércoles, 19 de marzo",
      manana: ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"],
      tarde: ["16:00", "16:30", "17:00", "17:30", "18:00", "18:30"],
    },
  ];

  const agendaVisible = useMemo(
    () =>
      agenda.map((bloque) => ({
        dia: bloque.dia,
        horas: selectedTurno === "manana" ? bloque.manana : bloque.tarde,
      })),
    [selectedTurno]
  );

  const handleInputChange = (campo: string, valor: string) => {
    setFormData((prev) => ({ ...prev, [campo]: valor }));
  };

  return (
    <>
      {isBookingOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] bg-white shadow-[0_40px_120px_rgba(0,0,0,0.28)]">
            <button
              onClick={() => setIsBookingOpen(false)}
              className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-neutral-700 transition hover:bg-neutral-50"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-b border-black/5 p-6 lg:border-b-0 lg:border-r lg:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#8a6d5b]">
                  Solicita tu cita
                </p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                  ¿Cuándo te viene mejor?
                </h3>
                <p className="mt-4 max-w-2xl text-lg leading-8 text-neutral-600">
                  Selecciona la franja que mejor te encaje y envíanos tu
                  solicitud. La clínica revisará la disponibilidad y te
                  confirmará la cita por teléfono, WhatsApp o email.
                </p>

                <div className="mt-8 inline-flex rounded-full border border-black/10 bg-[#f8f5f1] p-1">
                  <button
                    onClick={() => setSelectedTurno("manana")}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      selectedTurno === "manana"
                        ? "bg-white text-neutral-900 shadow-sm"
                        : "text-neutral-500"
                    }`}
                  >
                    Por la mañana
                  </button>
                  <button
                    onClick={() => setSelectedTurno("tarde")}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      selectedTurno === "tarde"
                        ? "bg-white text-neutral-900 shadow-sm"
                        : "text-neutral-500"
                    }`}
                  >
                    Por la tarde
                  </button>
                </div>

                <div className="mt-8 space-y-8">
                  {agendaVisible.map((bloque) => (
                    <div key={bloque.dia}>
                      <p className="mb-4 text-xl font-semibold text-[#8a6d5b]">
                        {bloque.dia}
                      </p>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                        {bloque.horas.map((hora) => {
                          const valor = `${bloque.dia} · ${hora}`;
                          const activa = selectedSlot === valor;

                          return (
                            <button
                              key={valor}
                              onClick={() => setSelectedSlot(valor)}
                              className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                                activa
                                  ? "border-[#8a6d5b] bg-[#8a6d5b] text-white shadow-sm"
                                  : "border-black/15 bg-white text-neutral-800 hover:border-[#8a6d5b]/40 hover:bg-[#f8f5f1]"
                              }`}
                            >
                              {hora}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#fcfaf8] p-6 lg:p-10">
                <div className="rounded-[1.8rem] border border-black/5 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#8a6d5b]">
                    Paso 2
                  </p>
                  <h4 className="mt-3 text-2xl font-semibold text-neutral-900">
                    Déjanos tus datos
                  </h4>
                  <p className="mt-3 leading-7 text-neutral-600">
                    Rellena este formulario y te confirmaremos la cita propuesta
                    lo antes posible.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-neutral-700">
                        Nombre y apellidos
                      </label>
                      <input
                        value={formData.nombre}
                        onChange={(e) =>
                          handleInputChange("nombre", e.target.value)
                        }
                        placeholder="Tu nombre completo"
                        className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[#8a6d5b]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-neutral-700">
                        Teléfono
                      </label>
                      <input
                        value={formData.telefono}
                        onChange={(e) =>
                          handleInputChange("telefono", e.target.value)
                        }
                        placeholder="Tu número de teléfono"
                        className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[#8a6d5b]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-neutral-700">
                        Email
                      </label>
                      <input
                        value={formData.emailContacto}
                        onChange={(e) =>
                          handleInputChange("emailContacto", e.target.value)
                        }
                        placeholder="Tu email"
                        className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[#8a6d5b]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-neutral-700">
                        Motivo de la visita
                      </label>
                      <select
                        value={formData.motivo}
                        onChange={(e) =>
                          handleInputChange("motivo", e.target.value)
                        }
                        className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 outline-none transition focus:border-[#8a6d5b]"
                      >
                        <option>Primera visita</option>
                        <option>Limpieza dental</option>
                        <option>Implantes</option>
                        <option>Estética dental</option>
                        <option>Urgencia</option>
                        <option>Revisión general</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-6 rounded-[1.4rem] bg-[#f8f5f1] p-4 ring-1 ring-black/5">
                    <p className="text-sm font-semibold text-neutral-900">
                      Cita seleccionada
                    </p>
                    <p className="mt-2 text-neutral-600">
                      {selectedSlot
                        ? selectedSlot
                        : "Todavía no has seleccionado ninguna franja horaria."}
                    </p>
                    <div className="mt-4 flex items-start gap-2 text-sm text-neutral-600">
                      <Check className="mt-0.5 h-4 w-4 text-[#8a6d5b]" />
                      La solicitud no bloquea la agenda automáticamente. El
                      equipo de la clínica te confirmará la hora final.
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/${whatsapp}?text=Hola%20Cl%C3%ADnica%20Dental%20Dr.%20Khoury,%20quiero%20solicitar%20cita${
                        selectedSlot
                          ? `%20para%20${encodeURIComponent(selectedSlot)}`
                          : ""
                      }.`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-95"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Solicitar por WhatsApp
                    </a>

                    <a
                      href={`mailto:${email}?subject=Solicitud%20de%20cita%20-%20Cl%C3%ADnica%20Dental%20Dr.%20Khoury&body=Nombre:%20${encodeURIComponent(
                        formData.nombre
                      )}%0ATel%C3%A9fono:%20${encodeURIComponent(
                        formData.telefono
                      )}%0AEmail:%20${encodeURIComponent(
                        formData.emailContacto
                      )}%0AMotivo:%20${encodeURIComponent(
                        formData.motivo
                      )}%0AFranja%20seleccionada:%20${encodeURIComponent(
                        selectedSlot || "Sin seleccionar"
                      )}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                    >
                      <Mail className="h-4 w-4" />
                      Enviar solicitud
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-[#f8f5f1] text-neutral-900">
        <a
          href={`https://wa.me/${whatsapp}?text=Hola%20Cl%C3%ADnica%20Dental%20Dr.%20Khoury,%20me%20gustar%C3%ADa%20pedir%20informaci%C3%B3n.`}
          target="_blank"
          rel="noreferrer"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(0,0,0,0.18)] transition hover:scale-[1.02]"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>

        <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f5efe8_0%,#ffffff_55%,#f8f5f1_100%)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(181,156,136,0.22),transparent_28%),radial-gradient(circle_at_right,rgba(0,0,0,0.04),transparent_30%)]" />

          <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-8 lg:pb-24 lg:pt-10">
            <div className="mb-8 flex items-center justify-between gap-4 rounded-full border border-black/5 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
              <div className="flex items-center gap-3">
                <img
                  src="/logo-dr-khoury.png"
                  alt="Logo Clínica Dental Dr. Khoury"
                  className="h-12 w-auto rounded-lg object-contain"
                />
                <div>
                  <p className="text-sm font-semibold tracking-[0.22em] text-[#8a6d5b] uppercase">
                    Clínica Dental
                  </p>
                  <p className="text-sm text-neutral-500">
                    Dr. Khoury · Mataró
                  </p>
                </div>
              </div>

              <div className="hidden items-center gap-3 md:flex">
                <a
                  href={`tel:+34${telefono}`}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  <Phone className="h-4 w-4" />
                  937 57 86 15
                </a>

                <a
                  href="#contacto"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsBookingOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
                >
                  Pedir cita
                </a>
              </div>
            </div>

            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="space-y-8"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#b59c88]/30 bg-[#b59c88]/10 px-4 py-2 text-sm font-medium text-[#8a6d5b]">
                  <Crown className="h-4 w-4" />
                  Odontología avanzada con atención premium
                </div>

                <div className="space-y-5">
                  <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                    Una clínica dental moderna,
                    <span className="block text-[#8a6d5b]">
                      elegante y centrada en el paciente
                    </span>
                  </h1>
                  <p className="max-w-2xl text-lg leading-8 text-neutral-600">
                    En Clínica Dental Dr. Khoury ofrecemos una experiencia
                    cercana, profesional y cuidada al detalle. Combinamos
                    excelencia clínica, honestidad y un entorno sofisticado para
                    que cada visita se sienta tranquila, clara y segura.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a
                    href="#contacto"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsBookingOpen(true);
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Reservar primera visita
                  </a>

                  <a
                    href={`https://wa.me/${whatsapp}?text=Hola%20Cl%C3%ADnica%20Dental%20Dr.%20Khoury,%20quiero%20pedir%20cita.`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Hablar por WhatsApp
                  </a>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-[1.8rem] border border-black/5 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-[#8a6d5b]">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-semibold">Ubicación</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      Avinguda de Jaume Recoder, 2, 08301 Mataró
                    </p>
                  </div>

                  <div className="rounded-[1.8rem] border border-black/5 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-[#8a6d5b]">
                      <Clock3 className="h-4 w-4" />
                      <span className="text-sm font-semibold">Horario</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      Lun–Vie de 9:00 a 20:00
                    </p>
                  </div>

                  <div className="rounded-[1.8rem] border border-black/5 bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-[#8a6d5b]">
                      <Award className="h-4 w-4" />
                      <span className="text-sm font-semibold">Filosofía</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      Trato honesto, profesional y personalizado
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                <div className="grid gap-4 lg:grid-cols-[1fr_0.82fr]">
                  <div className="overflow-hidden rounded-[2rem] border border-white/60 bg-white p-3 shadow-[0_28px_80px_rgba(0,0,0,0.12)]">
                    <img
                      src="/doctor-khoury.png"
                      alt="Doctor Khoury en la clínica"
                      className="h-[580px] w-full rounded-[1.5rem] object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-white p-3 shadow-sm">
                      <img
                        src="/clinica-recepcion-1.png"
                        alt="Recepción de la clínica"
                        className="h-[282px] w-full rounded-[1.5rem] object-cover"
                      />
                    </div>

                    <div className="rounded-[2rem] border border-[#b59c88]/20 bg-[linear-gradient(180deg,#b59c88_0%,#8a6d5b_100%)] p-6 text-white shadow-sm">
                      <p className="text-sm uppercase tracking-[0.25em] text-white/75">
                        Primera visita
                      </p>
                      <p className="mt-3 text-2xl font-semibold leading-tight">
                        Diagnóstico preciso y asesoramiento claro
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/85">
                        Explicamos cada caso con honestidad, detalle y un
                        enfoque centrado en la mejor solución para el paciente.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
                <section className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="grid gap-4 rounded-[2rem] border border-black/5 bg-white p-5 shadow-sm md:grid-cols-4 md:p-6">
            <div className="rounded-[1.5rem] bg-[#f8f5f1] p-5 text-center">
              <p className="text-3xl font-semibold text-neutral-900">5★</p>
              <p className="mt-2 text-sm text-neutral-600">Reseñas excelentes</p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f8f5f1] p-5 text-center">
              <p className="text-3xl font-semibold text-neutral-900">Mataró</p>
              <p className="mt-2 text-sm text-neutral-600">Ubicación céntrica</p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f8f5f1] p-5 text-center">
              <p className="text-3xl font-semibold text-neutral-900">9:00–20:00</p>
              <p className="mt-2 text-sm text-neutral-600">Horario de lunes a viernes</p>
            </div>
            <div className="rounded-[1.5rem] bg-[#f8f5f1] p-5 text-center">
              <p className="text-3xl font-semibold text-neutral-900">WhatsApp</p>
              <p className="mt-2 text-sm text-neutral-600">Contacto rápido y directo</p>
            </div>
          </div>
        </section>

        <section id="clinica" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm lg:grid-cols-[0.95fr_1.05fr] lg:p-10">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Sobre la clínica</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Un espacio diseñado para transmitir serenidad, confianza y excelencia
              </h2>
              <p className="mt-5 text-lg leading-8 text-neutral-600">
                La Clínica Dental Dr. Khoury abarca especialidades de la odontología más vanguardista con experiencia en
                casos complejos y grandes rehabilitaciones. Nuestra prioridad es que cada paciente se sienta escuchado,
                bien informado y acompañado durante todo el tratamiento.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {ventajas.map((ventaja) => (
                <div
                  key={ventaja}
                  className="rounded-[1.6rem] bg-[#f8f5f1] p-5 ring-1 ring-black/5"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#8a6d5b]" />
                  <p className="mt-3 leading-7 text-neutral-700">{ventaja}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="rounded-[2rem] border border-black/5 bg-[linear-gradient(135deg,#8a6d5b_0%,#b59c88_100%)] p-8 text-white shadow-sm lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-white/70">Especialidades</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Una propuesta clínica completa para pacientes que buscan calidad y confianza
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">
                  Tratamientos orientados a la salud, la funcionalidad y una estética natural, con un acompañamiento
                  cercano desde la primera visita.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {especialidades.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.4rem] border border-white/15 bg-white/10 px-4 py-4 backdrop-blur-sm"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="font-medium">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tratamientos" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Tratamientos</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Servicios pensados para cuidar tu salud bucodental con un enfoque integral
            </h2>
            <p className="mt-4 text-lg leading-8 text-neutral-600">
              Desde la prevención hasta tratamientos más complejos, trabajamos cada caso con precisión clínica,
              cercanía y una estética natural.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {servicios.map((servicio) => (
              <div
                key={servicio.titulo}
                className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)] transition hover:-translate-y-1"
              >
                <div className="inline-flex rounded-2xl bg-[#b59c88]/10 p-3 text-[#8a6d5b]">
                  {servicio.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{servicio.titulo}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{servicio.texto}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8a6d5b]">
                  Más información
                  <ChevronRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Cómo trabajamos</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Un proceso claro, profesional y pensado para tu tranquilidad
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {proceso.map((item, index) => (
              <div
                key={item.titulo}
                className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#b59c88]/10 text-lg font-semibold text-[#8a6d5b]">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-semibold">{item.titulo}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{item.texto}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Dr. Khoury</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Experiencia, criterio clínico y una forma honesta de tratar al paciente
              </h2>
              <p className="mt-6 text-lg leading-8 text-neutral-600">
                La confianza de nuestros pacientes se construye con atención cercana, explicaciones claras y resultados
                bien planificados. Nuestro objetivo es ofrecer una odontología moderna, profesional y humana,
                evitando propuestas innecesarias y cuidando cada detalle.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.7rem] border border-black/5 bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold">5★</p>
                  <p className="mt-2 text-neutral-600">Valoraciones excelentes y pacientes satisfechos</p>
                </div>
                <div className="rounded-[1.7rem] border border-black/5 bg-white p-5 shadow-sm">
                  <p className="text-3xl font-semibold">Mataró</p>
                  <p className="mt-2 text-neutral-600">Ubicación céntrica y cómoda para tus visitas</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-white p-3 shadow-sm">
              <img
                src="/doctor-khoury.png"
                alt="Doctor Khoury en consulta"
                className="h-[560px] w-full rounded-[1.5rem] object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">La clínica por dentro</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Instalaciones modernas, luminosas y cuidadas al detalle
              </h2>
              <p className="mt-4 text-lg leading-8 text-neutral-600">
                Un entorno elegante y sereno para que cada visita resulte más cómoda y agradable.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {galeria.map((foto) => (
                <div
                  key={foto.src}
                  className="overflow-hidden rounded-[2rem] border border-black/5 bg-[#faf8f5] p-3 shadow-sm"
                >
                  <img
                    src={foto.src}
                    alt={foto.alt}
                    className="h-[280px] w-full rounded-[1.5rem] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="resenas" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Opiniones reales</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              La confianza de quienes ya se han tratado con nosotros
            </h2>
            <p className="mt-4 text-lg leading-8 text-neutral-600">
              Reseñas inspiradas en las opiniones que nos has compartido de Google.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setIsBookingOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Reservar cita online
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {resenas.map((resena) => (
              <div
                key={resena.nombre}
                className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-[0_18px_50px_rgba(0,0,0,0.05)]"
              >
                <div className="flex items-center gap-1 text-[#c79b1b]">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 leading-7 text-neutral-600">“{resena.texto}”</p>
                <div className="mt-5 border-t border-black/5 pt-4">
                  <p className="font-semibold text-neutral-900">{resena.nombre}</p>
                  <p className="text-sm text-neutral-500">{resena.fecha}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Preguntas frecuentes</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Resolvemos las dudas más habituales antes de tu visita
              </h2>
              <p className="mt-5 text-lg leading-8 text-neutral-600">
                Una web profesional también transmite claridad. Por eso añadimos una sección de preguntas frecuentes
                para mejorar la experiencia del paciente y reforzar la confianza.
              </p>
            </div>

            <div className="space-y-4">
              {faq.map((item) => (
                <div
                  key={item.pregunta}
                  className="rounded-[1.8rem] border border-black/5 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-lg font-semibold text-neutral-900">{item.pregunta}</h3>
                  <p className="mt-3 leading-7 text-neutral-600">{item.respuesta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-black/5 bg-white shadow-sm">
            <iframe
              title="Mapa Clínica Dental Dr. Khoury"
              src="https://www.google.com/maps?q=Avinguda%20de%20Jaume%20Recoder%202%20Mataro&z=16&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="rounded-[2rem] border border-black/5 bg-white p-8 shadow-sm lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#8a6d5b]">Reserva online</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Solicita tu cita online y te la confirmamos personalmente
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-600">
                  Como en las grandes clínicas, el paciente puede indicar cuándo le va mejor. Después, el equipo de la
                  clínica valida la franja y confirma la cita final.
                </p>

                <div className="mt-6 space-y-3 text-neutral-600">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-[#8a6d5b]" />
                    <span>Selección rápida de mañana o tarde.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-[#8a6d5b]" />
                    <span>Solicitud por email o WhatsApp con los datos ya preparados.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-[#8a6d5b]" />
                    <span>Confirmación posterior por parte de la clínica.</span>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.8rem] bg-[linear-gradient(135deg,#8a6d5b_0%,#b59c88_100%)] p-8 text-white shadow-sm">
                <p className="text-sm uppercase tracking-[0.3em] text-white/75">Experiencia premium</p>
                <h3 className="mt-3 text-2xl font-semibold">
                  Una web pensada para convertir visitas en pacientes
                </h3>
                <p className="mt-4 leading-7 text-white/85">
                  Diseño premium, argumentos de confianza, galería profesional, reseñas, contacto inmediato, mapa y
                  sistema de solicitud de cita con confirmación manual.
                </p>

                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-100"
                >
                  Abrir agenda online
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="contacto" className="bg-neutral-950 py-20 text-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#c8b1a0]">Contacto</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                  Pide tu cita y da el siguiente paso con confianza
                </h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">
                  Estamos en Mataró para ayudarte con una atención profesional, cercana y personalizada.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <a
                  href={`tel:+34${telefono}`}
                  className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                >
                  <Phone className="h-5 w-5 text-[#c8b1a0]" />
                  <p className="mt-4 text-lg font-semibold">Llamar a la clínica</p>
                  <p className="mt-2 text-white/70">937 57 86 15</p>
                </a>

                <a
                  href={`https://wa.me/${whatsapp}?text=Hola%20Cl%C3%ADnica%20Dental%20Dr.%20Khoury,%20me%20gustar%C3%ADa%20pedir%20cita.`}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.8rem] border border-white/10 bg-[#25D366] p-6 text-white transition hover:opacity-95"
                >
                  <MessageCircle className="h-5 w-5" />
                  <p className="mt-4 text-lg font-semibold">Escribir por WhatsApp</p>
                  <p className="mt-2 text-white/90">Respuesta rápida para pedir cita o resolver dudas</p>
                </a>

                <a
                  href={`mailto:${email}`}
                  className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                >
                  <Calendar className="h-5 w-5 text-[#c8b1a0]" />
                  <p className="mt-4 text-lg font-semibold">Enviar email</p>
                  <p className="mt-2 text-white/70">{email}</p>
                </a>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Avinguda+de+Jaume+Recoder+2+Mataro"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.8rem] border border-white/10 bg-white/5 p-6 transition hover:bg-white/10"
                >
                  <MapPin className="h-5 w-5 text-[#c8b1a0]" />
                  <p className="mt-4 text-lg font-semibold">Cómo llegar</p>
                  <p className="mt-2 text-white/70">{direccion}</p>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}