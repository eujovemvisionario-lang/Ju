import React, { useState } from "react";
import { 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin, 
  Copy, 
  Check, 
  ExternalLink, 
  UserCheck, 
  ChevronRight, 
  Clock, 
  Building
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types
interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  category: "Gestão" | "Operações" | "Administrativo" | "Logística";
  description: string[];
  skills: string[];
}

const experiencesData: Experience[] = [
  {
    id: 1,
    role: "Gerente de Recrutamento e Seleção",
    company: "IBMEC JR SOLUÇÕES",
    period: "Out. 2022 – Jan. 2023",
    category: "Gestão",
    description: [
      "Condução e organização de processos seletivos de ponta a ponta.",
      "Delegação estratégica e acompanhamento das atividades da equipe operacional.",
      "Organização rigorosa de todas as etapas de admissão e desligamento de membros."
    ],
    skills: ["Liderança", "Processos Seletivos", "Admissão", "Gestão de Equipes"]
  },
  {
    id: 2,
    role: "Analista de Operações",
    company: "IBMEC JR SOLUÇÕES",
    period: "Mai. 2022 – Out. 2022",
    category: "Operações",
    description: [
      "Controle minucioso de frequência e acompanhamento de participação dos membros.",
      "Aplicação de notificações administrativas, pareceres e advertências formais.",
      "Emissão de certificados corporativos e relatórios operacionais.",
      "Organização e estruturação lógica de e-mails e toda a documentação no Drive corporativo."
    ],
    skills: ["Gestão de Documentos", "Organização Corporativa", "Google Drive", "Controle Operacional"]
  },
  {
    id: 3,
    role: "Auxiliar de Escritório",
    company: "RQG Alimentos Comércio e Serviços EIRELI",
    period: "Fev. 2019 – Jun. 2019",
    category: "Administrativo",
    description: [
      "Faturamento com emissão de Notas Fiscais eletrônicas e conferência de cadastros.",
      "Realização de pedidos de compra, cotações e controle sistemático de solicitações.",
      "Atendimento direto com suporte humanizado ao cliente via e-mail, WhatsApp e de forma telefônica."
    ],
    skills: ["Faturamento / NFe", "Suporte ao Cliente", "Gestão de Estoque", "Comunicação Escrita"]
  },
  {
    id: 4,
    role: "Jovem Aprendiz de Auxiliar em Logística",
    company: "DEMILLUS S.A.",
    period: "Jun. 2017 – Jun. 2018",
    category: "Logística",
    description: [
      "Apoio operacional tático e organização das rotinas diárias da linha de produção.",
      "Conferência física e acompanhamento de fluxos e processos logísticos internos."
    ],
    skills: ["Logística Interna", "Organização Industrial", "Rotinas de Produção", "Trabalho em Equipe"]
  }
];

const skillsDetails: Record<string, { desc: string; level: string; percent: string }> = {
  "Pacote Office": {
    desc: "Domínio prático de ferramentas de comunicação e produtividade profissional: Word para produção de relatórios e relatórios operacionais, PowerPoint para apresentações corporativas de alto impacto e Outlook para comunicação corporativa.",
    level: "Intermediário",
    percent: "75%"
  },
  "Excel": {
    desc: "Excelente habilidade no desenvolvimento de planilhas de controle empresarial. Uso frequente de PROCV/PROCH, tabelas dinâmicas, validação de dados, gráficos analíticos e fórmulas essenciais para controle de fluxo físico e financeiro administrativo.",
    level: "Intermediário",
    percent: "80%"
  },
  "Python": {
    desc: "Noções básicas aplicadas à automação de rotinas administrativas simples. Compreensão de lógica de programação, manipulação de dados básicos, loops e leitura de arquivos estruturados (.csv,txt), ideal para agilizar tarefas repetitivas.",
    level: "Básico",
    percent: "40%"
  },
  "Inglês": {
    desc: "Leitura técnica de documentações empresariais internacionais, e-mails comerciais e conteúdos online em desenvolvimento ativo. Capacidade de compreensão geral e aplicação a termos do ambiente administrativo global.",
    level: "Em Desenvolvimento",
    percent: "55%"
  }
};

export default function App() {
  const [filter, setFilter] = useState<string>("Todos");
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const copyToClipboard = (text: string, type: "email" | "phone") => {
    navigator.clipboard.writeText(text);
    if (type === "email") {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const filteredExperiences = filter === "Todos" 
    ? experiencesData 
    : experiencesData.filter(exp => exp.category === filter);

  // Framer Motion presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="min-h-screen font-sans bg-[#f3f7fb] text-slate-800 antialiased relative selection:bg-sky-200 overflow-x-hidden min-w-[320px]">
      
      {/* Dynamic Animated Glass Ambient Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-sky-300/35 rounded-full blur-[110px] pointer-events-none animate-pulse duration-[6000ms]" />
      <div className="absolute bottom-[20%] left-[-15%] w-[450px] h-[450px] bg-indigo-300/30 rounded-full blur-[130px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute top-[40%] right-[10%] w-[350px] h-[350px] bg-rose-200/25 rounded-full blur-[100px] pointer-events-none animate-pulse duration-[7000ms]" />

      {/* Main glass wrapper container */}
      <main className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8 relative z-10">
        
        {/* Availability Badge & Status header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-between items-center mb-8"
        >
          <div className="backdrop-blur-xl bg-white/45 border border-white/60 px-4 py-1.5 rounded-full shadow-sm flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider font-mono">
              Disponível para Oportunidades
            </span>
          </div>
          
          <div className="text-xs font-medium text-slate-400 font-mono hidden sm:block">
            São João de Meriti, RJ
          </div>
        </motion.div>

        {/* HERO / PROFILE CARD - Frosted Glass */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-3xl p-6 sm:p-10 shadow-xl shadow-sky-900/5 mb-8 relative overflow-hidden group"
        >
          {/* Top colored aesthetic bar representing professional admin flow */}
          <div className="absolute top-0 left-0 right-0 h-[5px] bg-gradient-to-r from-sky-400 via-sky-600 to-indigo-500" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-sky-500/10 text-sky-700 rounded-full text-xs font-bold tracking-wide uppercase border border-sky-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500 animate-pulse" />
                Administração & Gestão
              </div>
              
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display leading-tight">
                Juliana Vitória Menezes
              </h1>
              
              <p className="text-lg font-medium text-slate-600 max-w-2xl leading-relaxed">
                Administradora com perfil focado em excelência operacional, soluções estratégicas de processos e desenvolvimento de resultados.
              </p>
              
              <div className="flex flex-wrap items-center gap-y-2.5 gap-x-5 text-sm text-slate-500/90 pt-1">
                <span className="flex items-center gap-1.5 bg-sky-50/50 px-3 py-1 rounded-full border border-sky-100/50">
                  <Briefcase size={15} className="text-sky-500" />
                  <span className="font-medium text-slate-700">Administradora</span>
                </span>
                <span className="flex items-center gap-1.5 bg-slate-50/50 px-3 py-1 rounded-full border border-slate-200/50">
                  <MapPin size={15} className="text-sky-500" />
                  <span className="font-medium text-slate-755">São João de Meriti, RJ</span>
                </span>
                <span className="flex items-center gap-1.5 bg-indigo-50/50 px-3 py-1 rounded-full border border-indigo-100/50">
                  <GraduationCap size={15} className="text-sky-500" />
                  <span className="font-medium text-slate-700">Bacharel em Administração</span>
                </span>
              </div>
            </div>

            {/* Premium quick action links - Glass effect */}
            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0 self-start md:self-center">
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/5521977022940?text=Olá%20Juliana,%20vi%20seu%20portfólio%20profissional%20e%20gostaria%20de%20conversar%20sobre%20oportunidades." 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm shadow-md shadow-emerald-700/10 transition-all font-display cursor-pointer"
              >
                <span>Falar via WhatsApp</span>
                <ExternalLink size={15} />
              </motion.a>
              
              <motion.a 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:Julianavmenezess@gmail.com"
                className="flex items-center justify-center gap-2.5 px-6 py-3.5 backdrop-blur-md bg-slate-900/90 hover:bg-slate-900 text-white rounded-xl font-bold text-sm shadow-md shadow-slate-950/10 transition-all font-display cursor-pointer"
              >
                <Mail size={16} className="text-sky-300" />
                <span>Enviar E-mail</span>
              </motion.a>
            </div>
          </div>
        </motion.section>

        {/* TWO COLUMN GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* MAIN TIMELINE & OBJECTIVE Column (Takes 2 blocks) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* SOBRE MIM & OBJETIVO - Glass styled */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-3xl p-6 sm:p-8 shadow-lg shadow-sky-900/5 relative overflow-hidden"
            >
              <div className="flex items-center gap-3.5 mb-5">
                <div className="p-2.5 bg-sky-500/10 border border-sky-500/20 text-sky-600 rounded-2xl">
                  <UserCheck size={20} />
                </div>
                <h2 className="text-2xl font-bold font-display text-slate-900">Sobre Mim &amp; Objetivo</h2>
              </div>
              
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg font-light">
                Atuar na área administrativa, contribuindo para a organização de processos, apoio operacional e melhoria das rotinas internas, visando o desenvolvimento profissional e a geração de resultados para a empresa.
              </p>
              
              {/* Process Pillars - Glass subelements */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-6 border-t border-slate-100/10 text-left text-xs">
                <div className="p-4 rounded-2xl backdrop-blur-md bg-sky-50/40 border border-sky-100/50 hover:bg-sky-50/85 transition duration-350 flex flex-col gap-1.5 group cursor-default">
                  <span className="font-bold text-slate-800 tracking-wider uppercase font-display text-[10px] text-sky-600 group-hover:text-sky-700">
                    Organização Eficiente
                  </span>
                  <p className="text-slate-500 leading-relaxed text-xs">
                    Estruturação de fluxos operacionais, arquivos lógicos e banco de dados corporativos.
                  </p>
                </div>
                <div className="p-4 rounded-2xl backdrop-blur-md bg-indigo-50/40 border border-indigo-100/50 hover:bg-indigo-50/85 transition duration-350 flex flex-col gap-1.5 group cursor-default">
                  <span className="font-bold text-slate-800 tracking-wider uppercase font-display text-[10px] text-indigo-600 group-hover:text-indigo-700">
                    Faturamento &amp; NFes
                  </span>
                  <p className="text-slate-500 leading-relaxed text-xs">
                    Emissão de notas fiscais eletrônicas, conferências sistemáticas e cotações.
                  </p>
                </div>
                <div className="p-4 rounded-2xl backdrop-blur-md bg-emerald-50/40 border border-emerald-100/50 hover:bg-emerald-50/85 transition duration-350 flex flex-col gap-1.5 group cursor-default">
                  <span className="font-bold text-slate-800 tracking-wider uppercase font-display text-[10px] text-emerald-600 group-hover:text-emerald-700">
                    Comunicação e Suporte
                  </span>
                  <p className="text-slate-500 leading-relaxed text-xs">
                    Atendimento corporativo e relatórios diretos com empatia e comunicação ágil.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* EXPERIÊNCIAS - Premium Glass Section */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-3xl p-6 sm:p-8 shadow-lg shadow-sky-900/5 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 bg-sky-500/10 border border-sky-500/20 text-sky-600 rounded-2xl">
                    <Briefcase size={20} />
                  </div>
                  <h2 className="text-2xl font-bold font-display text-slate-900">Iniciativas e Experiência</h2>
                </div>
                
                {/* TIMELINE FILTERS CONTAINER WITH GLASS EFFECT */}
                <div className="flex flex-wrap gap-1.5 bg-slate-100/80 backdrop-blur-md border border-slate-200/50 p-1.5 rounded-2xl self-start sm:self-auto">
                  {["Todos", "Gestão", "Operações", "Administrativo", "Logística"].map((tab) => {
                    const isActive = filter === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setFilter(tab)}
                        className={`relative px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all duration-300 cursor-pointer ${
                          isActive 
                            ? "bg-sky-600 text-white shadow-sm"
                            : "text-slate-500 hover:bg-slate-200/10 hover:text-slate-800"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STAGGERED LIST OF EXPERIENCES */}
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                key={filter} // Forces animation replay when filter changes
                className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-sky-500/60 before:to-indigo-500/20"
              >
                {filteredExperiences.map((exp) => (
                  <motion.div
                    key={exp.id}
                    variants={itemVariants}
                    className="relative pl-8 group"
                  >
                    {/* Glowing active indicator dot */}
                    <div className="absolute left-[1.5px] top-1.5 w-5 h-5 rounded-full bg-white border-4 border-sky-600 shadow-sm flex items-center justify-center transition-all duration-300 group-hover:border-indigo-600 group-hover:scale-110">
                      <div className="w-1 h-1 rounded-full bg-sky-400 group-hover:bg-indigo-400" />
                    </div>

                    {/* Inside Glassy Box */}
                    <div className="p-5 rounded-2xl bg-white/40 border border-white/50 backdrop-blur-sm group-hover:bg-white/80 transition-all duration-350 shadow-sm hover:shadow-md hover:border-white">
                      
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 mb-3.5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-extrabold text-slate-800 text-base sm:text-lg tracking-tight group-hover:text-sky-950 transition-colors">
                              {exp.role}
                            </h3>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-sky-500/10 text-sky-800 uppercase tracking-wider font-mono border border-sky-500/10">
                              {exp.category}
                            </span>
                          </div>
                          
                          <p className="text-xs sm:text-sm font-semibold text-slate-500 flex items-center gap-1.5">
                            <Building size={14} className="text-slate-400" />
                            <span className="hover:text-indigo-600 transition-colors">{exp.company}</span>
                          </p>
                        </div>

                        <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100/80 px-2.5 py-1.5 rounded-xl shrink-0 self-start sm:self-auto flex items-center gap-1.5 border border-slate-200/40">
                          <Clock size={12} className="text-slate-400" />
                          {exp.period}
                        </span>
                      </div>

                      {/* Job responsibilities list */}
                      <ul className="space-y-2 text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                        {exp.description.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <ChevronRight size={14} className="text-sky-500 mt-1 shrink-0 group-hover:translate-x-1 transition-transform" />
                            <span className="group-hover:text-slate-800 transition-colors">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technical skill tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.skills.map((skill) => (
                          <span 
                            key={skill}
                            className="text-[10px] font-bold px-2.5 py-1 rounded bg-white/70 text-slate-600 border border-slate-200/40 hover:border-sky-400/40 hover:text-sky-850 transition duration-200 cursor-default"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </motion.div>
                ))}

                {filteredExperiences.length === 0 && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-10 text-slate-400 text-sm font-light"
                  >
                    Nenhuma experiência encontrada para a categoria selecionada.
                  </motion.div>
                )}
              </motion.div>
            </motion.section>

          </div>

          {/* SIDEBAR BLOCK (Takes 1 column): CONTACT, EDUCATION & COMPETENCIES */}
          <div className="space-y-8">
            
            {/* INFORMATION & GLASS CONTACTS CONTAINER */}
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-3xl p-6 sm:p-7 shadow-lg shadow-sky-900/5 relative overflow-hidden"
            >
              <h2 className="text-xl font-bold font-display text-slate-900 mb-5 flex items-center gap-2">
                <span className="h-5 w-1 bg-gradient-to-b from-sky-400 to-indigo-600 rounded-full inline-block" />
                Informações de Contato
              </h2>
              
              <div className="space-y-4">
                
                {/* Email Item */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/45 border border-white/60 hover:bg-white/95 hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2 bg-gradient-to-br from-sky-50 to-indigo-50 text-slate-600 rounded-xl shadow-sm border border-slate-150">
                      <Mail size={16} className="text-sky-600" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">E‑mail</span>
                      <a href="mailto:Julianavmenezess@gmail.com" className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-sky-700 transition block truncate">
                        Julianavmenezess@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard("Julianavmenezess@gmail.com", "email")}
                    className="p-2 hover:bg-sky-100/40 rounded-xl text-slate-400 hover:text-sky-700 transition shrink-0 cursor-pointer"
                    title="Copiar e‑mail"
                  >
                    {copiedEmail ? <Check size={16} className="text-emerald-600 font-bold" /> : <Copy size={16} />}
                  </motion.button>
                </div>

                {/* Phone Item */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/45 border border-white/60 hover:bg-white/95 hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2 bg-gradient-to-br from-sky-50 to-indigo-50 text-slate-600 rounded-xl shadow-sm border border-slate-150">
                      <Phone size={16} className="text-sky-600" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Telefone</span>
                      <a href="tel:+5521977022940" className="text-xs sm:text-sm font-semibold text-slate-800 hover:text-sky-700 transition block whitespace-nowrap">
                        (21) 97702-2940
                      </a>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard("(21) 97702-2940", "phone")}
                    className="p-2 hover:bg-sky-100/40 rounded-xl text-slate-400 hover:text-sky-700 transition shrink-0 cursor-pointer"
                    title="Copiar telefone"
                  >
                    {copiedPhone ? <Check size={16} className="text-emerald-600 font-bold" /> : <Copy size={16} />}
                  </motion.button>
                </div>

                {/* Location Item */}
                <div className="flex items-center p-3.5 rounded-2xl bg-white/45 border border-white/60">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-sky-50 to-indigo-50 text-slate-600 rounded-xl shadow-sm border border-slate-150">
                      <MapPin size={16} className="text-sky-600" />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Localidade</span>
                      <span className="text-xs sm:text-sm font-semibold text-slate-800">São João de Meriti, RJ</span>
                    </div>
                  </div>
                </div>

              </div>
            </motion.section>

            {/* FORMACAO - Glass Styled */}
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-3xl p-6 sm:p-7 shadow-lg shadow-sky-900/5 relative overflow-hidden"
            >
              <h2 className="text-xl font-bold font-display text-slate-900 mb-5 flex items-center gap-2">
                <span className="h-5 w-1 bg-gradient-to-b from-sky-400 to-indigo-600 rounded-full inline-block" />
                Formação Acadêmica
              </h2>
              
              <div className="p-4.5 rounded-2xl bg-gradient-to-br from-sky-50/50 to-white border border-white shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow duration-300">
                <div className="p-2.5 bg-sky-100/70 text-sky-800 rounded-xl shrink-0">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                    Bacharelado em Administração
                  </h3>
                  <p className="text-xs font-semibold text-sky-700 mt-1 uppercase tracking-wide">IBMEC</p>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">Concluído em 2025</p>
                </div>
              </div>
            </motion.section>

            {/* COMPETENCIES / SKILLS GRID & DETAILED DRAWER */}
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="backdrop-blur-xl bg-white/70 border border-white/80 rounded-3xl p-6 sm:p-7 shadow-lg shadow-sky-900/5 relative overflow-hidden"
            >
              <h2 className="text-xl font-bold font-display text-slate-900 mb-2 flex items-center gap-2">
                <span className="h-5 w-1 bg-gradient-to-b from-sky-400 to-indigo-600 rounded-full inline-block" />
                Competências
              </h2>
              <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                Toque em uma competência abaixo para visualizar os detalhes de domínio e aplicação corporativa.
              </p>

              <div className="space-y-4">
                {Object.entries(skillsDetails).map(([key, data]) => {
                  const isCurSelected = selectedSkill === key;
                  return (
                    <motion.div 
                      key={key}
                      onClick={() => setSelectedSkill(isCurSelected ? null : key)}
                      className={`p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                        isCurSelected 
                          ? "bg-slate-900 border-slate-950 text-white shadow-lg shadow-slate-950/20" 
                          : "bg-white/45 border-white/60 hover:bg-white/80"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-xs sm:text-sm tracking-tight">{key}</span>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono ${
                          isCurSelected ? "bg-slate-800 text-sky-300" : "bg-sky-500/10 text-sky-700 border border-sky-500/10"
                        }`}>
                          {data.level}
                        </span>
                      </div>
                      
                      {/* Dominance Progress metric bar with spring animation */}
                      <div className="w-full h-1.5 bg-slate-200/50 rounded-full overflow-hidden mb-1 relative">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: data.percent }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className={`h-full rounded-full ${isCurSelected ? "bg-sky-400" : "bg-sky-600"}`}
                        />
                      </div>

                      <AnimatePresence>
                        {isCurSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="text-xs text-slate-300 mt-2.5 pt-2.5 border-t border-slate-800 leading-relaxed font-light">
                              {data.desc}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

          </div>

        </div>

        {/* BOTTOM PROFESSIONAL SIGNATURE / FOOTER */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center text-xs text-slate-400 pt-8 border-t border-slate-200/40 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono"
        >
          <p>© 2026 Juliana Vitória Menezes. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4 text-slate-500 font-medium">
            <span>São João de Meriti, RJ, Brasil</span>
            <span className="text-slate-300 select-none">|</span>
            <span>Administradora</span>
          </div>
        </motion.footer>

      </main>

    </div>
  );
}
