"use client";
import { useState } from "react";
import { motion } from "framer-motion";

// ── Animation helpers ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" as const, delay },
  }),
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const VIEWPORT = { once: true, margin: "-80px" };

// ── SVG icons ────────────────────────────────────────────────────────────────
const IconTooth = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C9.5 2 7 3.5 6 6c-.8 2-1 4-.5 6 .4 1.5.8 3 1 4.5.2 1.2.5 2.5 1.5 3 .7.3 1.5 0 2-1 .3-.7.5-1.5 1-2 .3-.3.7-.5 1-.5s.7.2 1 .5c.5.5.7 1.3 1 2 .5 1 1.3 1.3 2 1 1-.5 1.3-1.8 1.5-3 .2-1.5.6-3 1-4.5.5-2 .3-4-.5-6C17 3.5 14.5 2 12 2z" />
  </svg>
);
const IconBraces = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
    <rect x="3" y="8" width="18" height="8" rx="2" />
    <line x1="8" y1="8" x2="8" y2="16" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="16" y1="8" x2="16" y2="16" />
    <line x1="3" y1="12" x2="21" y2="12" />
  </svg>
);
const IconVeneer = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
    <path strokeLinecap="round" d="M8 4h8c1 0 2 .8 2 2v2c0 4-2 8-6 9-4-1-6-5-6-9V6c0-1.2 1-2 2-2z" />
    <path strokeLinecap="round" d="M9 4v10M15 4v10" />
  </svg>
);
const IconWhiten = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="2" x2="12" y2="4" /><line x1="12" y1="20" x2="12" y2="22" />
    <line x1="2" y1="12" x2="4" y2="12" /><line x1="20" y1="12" x2="22" y2="12" />
    <line x1="4.9" y1="4.9" x2="6.3" y2="6.3" /><line x1="17.7" y1="17.7" x2="19.1" y2="19.1" />
    <line x1="4.9" y1="19.1" x2="6.3" y2="17.7" /><line x1="17.7" y1="6.3" x2="19.1" y2="4.9" />
  </svg>
);
const IconCaries = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6l1.5 3H7.5L9 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 6v5c0 5 1.5 8 4.5 9 3-1 4.5-4 4.5-9V6" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 10l1.5 2L13 9" />
  </svg>
);
const IconKid = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
    <circle cx="12" cy="8" r="4" />
    <path strokeLinecap="round" d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <path strokeLinecap="round" d="M9 15l1 2h4l1-2" />
  </svg>
);
const IconDoctor = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
    <circle cx="12" cy="7" r="4" />
    <path strokeLinecap="round" d="M6 21v-2a6 6 0 0112 0v2" />
    <path strokeLinecap="round" d="M12 13v5M9.5 15.5h5" />
  </svg>
);
const IconEquip = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path strokeLinecap="round" d="M8 21h8M12 17v4" />
    <path strokeLinecap="round" d="M7 8h2l2 5 2-8 2 5h2" />
  </svg>
);
const IconPain = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const IconGuarantee = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v5c0 4.5-3.5 8.7-8 10-4.5-1.3-8-5.5-8-10V7l8-4z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
  </svg>
);
const IconStar = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 inline" fill="#C9A84C" stroke="#C9A84C" strokeWidth="1.5">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);
const IconLocation = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
    <circle cx="12" cy="12" r="10" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
  </svg>
);
const IconWhatsApp = ({ size = "w-6 h-6" }: { size?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={size}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);
const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

// ── Data ─────────────────────────────────────────────────────────────────────
const services = [
  { icon: <IconTooth />, title: "Имплантация", desc: "Установка зубных имплантов из высококачественного титана. Пожизненная гарантия на имплант." },
  { icon: <IconBraces />, title: "Брекеты и элайнеры", desc: "Исправление прикуса с помощью металлических, керамических брекетов или прозрачных элайнеров." },
  { icon: <IconVeneer />, title: "Виниры", desc: "Фарфоровые и керамические виниры для идеальной улыбки. Эстетическая реставрация за 2 визита." },
  { icon: <IconWhiten />, title: "Отбеливание", desc: "Профессиональное отбеливание Zoom 4 до 12 тонов. Безопасно для эмали, результат сразу." },
  { icon: <IconCaries />, title: "Лечение кариеса", desc: "Современные пломбировочные материалы, безболезненное лечение с анестезией нового поколения." },
  { icon: <IconKid />, title: "Детская стоматология", desc: "Дружелюбный подход к детям. Лечение молочных и постоянных зубов в комфортной атмосфере." },
];

const advantages = [
  { icon: <IconDoctor />, title: "Опытные врачи", desc: "Наша команда — врачи с опытом от 10 лет и международными сертификатами." },
  { icon: <IconEquip />, title: "Современное оборудование", desc: "3D-томограф, цифровой слепок, лазерное лечение — технологии мирового уровня." },
  { icon: <IconPain />, title: "Безболезненное лечение", desc: "Анестезия нового поколения и седация делают лечение полностью комфортным." },
  { icon: <IconGuarantee />, title: "Гарантия качества", desc: "Гарантия на все виды работ. Мы несём ответственность за каждый результат." },
];

const reviews = [
  { name: "Айгерим М.", date: "Март 2025", text: "Поставила виниры — результат превзошёл все ожидания! Врачи очень внимательные и профессиональные. Теперь я улыбаюсь не стесняясь. Рекомендую всем!", stars: 5 },
  { name: "Данияр К.", date: "Февраль 2025", text: "Долго боялся стоматологов, но здесь всё иначе. Поставили имплант абсолютно безболезненно. Очень доволен результатом и отношением персонала.", stars: 5 },
  { name: "Самал Н.", date: "Январь 2025", text: "Привожу сюда детей уже второй год. Дочь раньше плакала у стоматолога, а теперь с удовольствием идёт на приём. Огромное спасибо команде!", stars: 5 },
];

const serviceOptions = [
  "Выберите услугу", "Имплантация", "Брекеты и элайнеры", "Виниры",
  "Отбеливание", "Лечение кариеса", "Детская стоматология", "Другое",
];

// ── Section header helper ─────────────────────────────────────────────────────
function SectionHeader({ label, title, light = false }: { label: string; title: string; light?: boolean }) {
  return (
    <motion.div
      className="text-center mb-16"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      <div className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "#C9A84C" }}>{label}</div>
      <h2 className="text-3xl md:text-4xl font-bold" style={{ color: light ? "white" : "#0A1628" }}>{title}</h2>
      <div className="mt-4 mx-auto w-16 h-0.5" style={{ background: "#C9A84C" }} />
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Home() {
  const [formData, setFormData] = useState({ name: "", phone: "", service: "", time: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const fieldStyle = {
    border: "1.5px solid #e5e7eb",
    color: "#0A1628",
    background: "#f9f9f9",
  };

  return (
    <div className="font-sans antialiased" style={{ color: "#0A1628" }}>

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: "rgba(10,22,40,0.92)", backdropFilter: "blur(16px)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "#C9A84C", color: "#0A1628" }}>HD</div>
          <span className="text-white font-semibold tracking-wide text-lg">Hayat Dental</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>
          {[["services","Услуги"],["why","О нас"],["booking","Запись"],["reviews","Отзывы"],["contacts","Контакты"]].map(([id, label]) => (
            <button key={id} onClick={() => scrollTo(id)} className="hover:text-white transition-colors cursor-pointer">{label}</button>
          ))}
        </div>

        <button
          onClick={() => scrollTo("booking")}
          className="hidden md:block text-sm font-semibold px-5 py-2 rounded-full transition-all hover:opacity-90 hover:scale-105"
          style={{ background: "#C9A84C", color: "#0A1628" }}
        >
          Записаться
        </button>

        <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

        {menuOpen && (
          <div className="absolute top-full left-0 right-0 py-4 flex flex-col gap-1" style={{ background: "rgba(10,22,40,0.98)" }}>
            {[["services","Услуги"],["why","О нас"],["booking","Запись"],["reviews","Отзывы"],["contacts","Контакты"]].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)} className="text-white px-6 py-3 text-left hover:bg-white/10 transition-colors">{label}</button>
            ))}
            <div className="px-6 pt-2">
              <button onClick={() => scrollTo("booking")} className="w-full py-3 rounded-full font-semibold text-sm" style={{ background: "#C9A84C", color: "#0A1628" }}>
                Записаться
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-6 text-center overflow-hidden"
        style={{
          backgroundImage: "url(/clinic.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,22,40,0.88) 0%, rgba(10,22,40,0.75) 60%, rgba(15,34,68,0.82) 100%)" }} />

        {/* Decorative circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-10" style={{ background: "#C9A84C" }} />
          <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full opacity-5" style={{ background: "#C9A84C" }} />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div
              className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6"
              style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.35)" }}
            >
              Премиальная стоматология в Алматы
            </div>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
          >
            Hayat <span style={{ color: "#C9A84C" }}>Dental</span>
            <br />Clinic
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl font-light mb-4"
            style={{ color: "rgba(255,255,255,0.85)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Ваша улыбка — наша гордость
          </motion.p>

          <motion.p
            className="text-base md:text-lg mb-10 max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.55)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Современная стоматология европейского уровня. Безболезненное лечение, гарантия качества, результат на всю жизнь.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button
              onClick={() => scrollTo("booking")}
              className="px-8 py-4 rounded-full font-semibold text-base transition-all hover:scale-105"
              style={{ background: "#C9A84C", color: "#0A1628", boxShadow: "0 4px 28px rgba(201,168,76,0.45)" }}
            >
              Записаться на приём
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="px-8 py-4 rounded-full font-semibold text-base transition-all hover:bg-white/10"
              style={{ border: "2px solid rgba(255,255,255,0.35)", color: "white" }}
            >
              Наши услуги
            </button>
          </motion.div>

          <motion.div
            className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            {[["1500+","довольных пациентов"],["10+","лет опыта"],["20+","врачей-специалистов"]].map(([num, label]) => (
              <div key={num} className="text-center">
                <div className="text-2xl md:text-3xl font-bold" style={{ color: "#C9A84C" }}>{num}</div>
                <div className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" style={{ color: "rgba(255,255,255,0.4)" }}>
          <span className="text-xs tracking-widest uppercase">Листайте</span>
          <motion.div
            className="w-px h-10"
            style={{ background: "rgba(255,255,255,0.3)" }}
            animate={{ scaleY: [1, 0.4, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────────────────────── */}
      <section id="services" className="py-24 px-6" style={{ background: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Что мы предлагаем" title="Наши услуги" />

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {services.map((s) => (
              <motion.div
                key={s.title}
                variants={cardVariant}
                className="group bg-white rounded-2xl p-8 cursor-default"
                style={{ boxShadow: "0 2px 16px rgba(10,22,40,0.06)" }}
                whileHover={{ y: -6, boxShadow: "0 12px 32px rgba(10,22,40,0.12)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C" }}>
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ color: "#0A1628" }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{s.desc}</p>
                <button onClick={() => scrollTo("booking")} className="mt-5 text-sm font-semibold transition-colors" style={{ color: "#C9A84C" }}>
                  Записаться →
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHY US ─────────────────────────────────────────────────────────── */}
      <section id="why" className="py-24 px-6" style={{ background: "#0A1628" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left: text + advantage cards */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              <div className="text-xs font-semibold tracking-[0.2em] uppercase mb-3" style={{ color: "#C9A84C" }}>
                Наши преимущества
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Почему выбирают нас</h2>
              <div className="w-16 h-0.5 mb-8" style={{ background: "#C9A84C" }} />
              <p className="text-sm leading-relaxed mb-10" style={{ color: "rgba(255,255,255,0.55)" }}>
                Hayat Dental Clinic — это команда профессионалов, которые заботятся о вашей улыбке с первого визита. Мы сочетаем передовые технологии с индивидуальным подходом к каждому пациенту.
              </p>

              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
              >
                {advantages.map((a) => (
                  <motion.div
                    key={a.title}
                    variants={cardVariant}
                    className="rounded-2xl p-6"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.15)" }}
                    whileHover={{ y: -3, background: "rgba(201,168,76,0.07)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="mb-3" style={{ color: "#C9A84C" }}>{a.icon}</div>
                    <h3 className="text-sm font-bold text-white mb-2">{a.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>{a.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: dentist photo */}
            <motion.div
              className="relative"
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {/* Gold accent frame */}
              <div
                className="absolute -top-4 -right-4 w-full h-full rounded-3xl"
                style={{ border: "2px solid rgba(201,168,76,0.25)", zIndex: 0 }}
              />
              <div className="relative overflow-hidden rounded-3xl" style={{ zIndex: 1 }}>
                <img
                  src="/dentist.jpg"
                  alt="Наш врач-стоматолог"
                  className="w-full object-cover"
                  style={{ height: "520px", borderRadius: "1.5rem", display: "block" }}
                />
                {/* Subtle gradient bottom overlay */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-32 rounded-b-3xl"
                  style={{ background: "linear-gradient(to top, rgba(10,22,40,0.6) 0%, transparent 100%)" }}
                />
                {/* Badge */}
                <div
                  className="absolute bottom-6 left-6 px-4 py-3 rounded-xl"
                  style={{ background: "rgba(10,22,40,0.85)", backdropFilter: "blur(8px)", border: "1px solid rgba(201,168,76,0.3)" }}
                >
                  <div className="text-xs font-semibold" style={{ color: "#C9A84C" }}>Опыт работы</div>
                  <div className="text-white font-bold text-lg leading-tight">10+ лет</div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── BOOKING FORM ───────────────────────────────────────────────────── */}
      <section id="booking" className="py-24 px-6" style={{ background: "#f8f6f1" }}>
        <div className="max-w-2xl mx-auto">
          <SectionHeader label="Онлайн-запись" title="Записаться на приём" />

          <motion.p
            className="text-sm text-center -mt-10 mb-10"
            style={{ color: "#6b7280" }}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            Мы перезвоним в течение 15 минут для подтверждения
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {status === "success" ? (
              <div className="rounded-2xl p-12 text-center" style={{ background: "white", boxShadow: "0 4px 32px rgba(10,22,40,0.08)" }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: "rgba(201,168,76,0.15)" }}
                >
                  <svg className="w-8 h-8" style={{ color: "#C9A84C" }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "#0A1628" }}>Спасибо!</h3>
                <p style={{ color: "#6b7280" }}>Мы перезвоним в течение 15 минут</p>
                <button onClick={() => { setStatus("idle"); setFormData({ name: "", phone: "", service: "", time: "" }); }} className="mt-6 text-sm font-semibold" style={{ color: "#C9A84C" }}>
                  Отправить ещё раз
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl p-8 md:p-10"
                style={{ background: "white", boxShadow: "0 4px 32px rgba(10,22,40,0.08)" }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: "#0A1628" }}>Ваше имя *</label>
                    <input
                      type="text" required placeholder="Айгерим"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={fieldStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: "#0A1628" }}>Номер телефона *</label>
                    <input
                      type="tel" required placeholder="+7 (___) ___ __ __"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                      style={fieldStyle}
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: "#0A1628" }}>Услуга</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all appearance-none"
                      style={{ ...fieldStyle, color: formData.service ? "#0A1628" : "#9ca3af" }}
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt === "Выберите услугу" ? "" : opt} disabled={opt === "Выберите услугу"}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-semibold" style={{ color: "#0A1628" }}>Удобное время</label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all appearance-none"
                      style={{ ...fieldStyle, color: formData.time ? "#0A1628" : "#9ca3af" }}
                      onFocus={(e) => (e.target.style.borderColor = "#C9A84C")}
                      onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                    >
                      <option value="" disabled>Выберите время</option>
                      <option>Утром (9:00 – 12:00)</option>
                      <option>Днём (12:00 – 16:00)</option>
                      <option>Вечером (16:00 – 20:00)</option>
                      <option>Любое</option>
                    </select>
                  </div>
                </div>

                {status === "error" && (
                  <p className="mt-4 text-sm text-red-500 text-center">Ошибка отправки. Пожалуйста, позвоните нам напрямую.</p>
                )}

                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-7 w-full py-4 rounded-xl font-bold text-base transition-all disabled:opacity-70"
                  style={{ background: "#C9A84C", color: "#0A1628", boxShadow: "0 4px 20px rgba(201,168,76,0.35)" }}
                  whileHover={{ scale: 1.01, opacity: 0.95 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === "loading" ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Отправляем...
                    </span>
                  ) : "Записаться на приём"}
                </motion.button>

                <p className="mt-4 text-xs text-center" style={{ color: "#9ca3af" }}>
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── REVIEWS ────────────────────────────────────────────────────────── */}
      <section id="reviews" className="py-24 px-6" style={{ background: "#0A1628" }}>
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Истории пациентов" title="Отзывы" light />

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {reviews.map((r) => (
              <motion.div
                key={r.name}
                variants={cardVariant}
                className="rounded-2xl p-8 flex flex-col gap-4"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.15)" }}
                whileHover={{ y: -4, background: "rgba(255,255,255,0.08)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <div className="flex gap-0.5">{Array.from({ length: r.stars }).map((_, i) => <IconStar key={i} />)}</div>
                <p className="text-sm leading-relaxed flex-1" style={{ color: "rgba(255,255,255,0.75)" }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0" style={{ background: "rgba(201,168,76,0.2)", color: "#C9A84C" }}>
                    {r.name[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{r.name}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{r.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CONTACTS ───────────────────────────────────────────────────────── */}
      <section id="contacts" className="py-24 px-6" style={{ background: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Мы рядом" title="Контакты" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              className="rounded-2xl p-8 md:p-10 flex flex-col gap-6"
              style={{ background: "white", boxShadow: "0 4px 32px rgba(10,22,40,0.08)" }}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              <h3 className="text-xl font-bold" style={{ color: "#0A1628" }}>Hayat Dental Clinic</h3>

              <div className="flex flex-col gap-5">
                {[
                  { icon: <IconLocation />, title: "Адрес", content: <span>г. Алматы, ул. Назарбаева 123,<br />офис 45, БЦ «Премиум»</span> },
                  { icon: <IconPhone />, title: "Телефон", content: <a href="tel:+77770443335" className="hover:underline" style={{ color: "#6b7280" }}>+7 (777) 044-33-35</a> },
                  { icon: <IconClock />, title: "Часы работы", content: <span>Пн–Пт: 9:00 – 20:00<br />Сб: 10:00 – 18:00<br />Вс: выходной</span> },
                ].map(({ icon, title, content }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="mt-0.5 flex-shrink-0" style={{ color: "#C9A84C" }}>{icon}</div>
                    <div>
                      <div className="text-sm font-semibold mb-0.5" style={{ color: "#0A1628" }}>{title}</div>
                      <div className="text-sm" style={{ color: "#6b7280" }}>{content}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <a href="https://wa.me/77770443335" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm transition-all hover:opacity-90 flex-1"
                  style={{ background: "#25D366", color: "white" }}
                >
                  <IconWhatsApp size="w-5 h-5" /> WhatsApp
                </a>
                <a href="https://instagram.com/hayatdental_almaty" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-semibold text-sm transition-all hover:opacity-90 flex-1"
                  style={{ background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", color: "white" }}
                >
                  <IconInstagram /> Instagram
                </a>
              </div>
            </motion.div>

            <motion.div
              className="rounded-2xl overflow-hidden min-h-72 flex items-center justify-center"
              style={{ background: "#e8e4db", boxShadow: "0 4px 32px rgba(10,22,40,0.08)" }}
              variants={fadeUp}
              custom={0.15}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              <div className="text-center p-8">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(10,22,40,0.08)" }}>
                  <IconLocation />
                </div>
                <p className="font-semibold mb-1" style={{ color: "#0A1628" }}>г. Алматы</p>
                <p className="text-sm mb-4" style={{ color: "#6b7280" }}>ул. Назарбаева 123</p>
                <a href="https://maps.google.com/?q=Almaty" target="_blank" rel="noopener noreferrer"
                  className="text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:opacity-90 inline-block"
                  style={{ background: "#C9A84C", color: "#0A1628" }}
                >
                  Открыть в картах
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="py-8 px-6 text-center" style={{ background: "#0A1628" }}>
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#C9A84C", color: "#0A1628" }}>HD</div>
          <span className="text-white font-semibold">Hayat Dental Clinic</span>
        </div>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>© 2025 Hayat Dental Clinic. Все права защищены. г. Алматы</p>
      </footer>

      {/* ── FIXED WHATSAPP BUTTON ───────────────────────────────────────────── */}
      <motion.a
        href="https://wa.me/77770443335"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center text-white"
        style={{ background: "#25D366", boxShadow: "0 4px 20px rgba(37,211,102,0.5)" }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 15 }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Написать в WhatsApp"
      >
        <IconWhatsApp size="w-7 h-7" />
      </motion.a>
    </div>
  );
}
