import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import specialtyImage0 from "@/assets/especialidade-quadrado-01-cardiologia.png.asset.json";
import specialtyImage1 from "@/assets/especialidade-quadrado-02-dermatologia.png.asset.json";
import specialtyImage2 from "@/assets/especialidade-quadrado-03-endocrinologia.png.asset.json";
import specialtyImage3 from "@/assets/especialidade-quadrado-04-endocrinologia-pediatrica.png.asset.json";
import specialtyImage4 from "@/assets/especialidade-quadrado-05-fisioterapia.png.asset.json";
import specialtyImage5 from "@/assets/especialidade-quadrado-06-gastroenterologia.png.asset.json";
import specialtyImage6 from "@/assets/especialidade-quadrado-07-ginecologia-e-obstetricia.png.asset.json";
import specialtyImage7 from "@/assets/especialidade-quadrado-08-nefrologia.png.asset.json";
import specialtyImage8 from "@/assets/especialidade-quadrado-09-neurologia.png.asset.json";
import specialtyImage9 from "@/assets/especialidade-quadrado-10-nutrologia.png.asset.json";
import specialtyImage10 from "@/assets/especialidade-quadrado-11-oncologia.png.asset.json";
import specialtyImage11 from "@/assets/especialidade-quadrado-12-ortopedia.png.asset.json";
import specialtyImage12 from "@/assets/especialidade-quadrado-13-otorrinolaringologia.png.asset.json";
import specialtyImage13 from "@/assets/especialidade-quadrado-14-reumatologia.png.asset.json";
import specialtyImage14 from "@/assets/especialidade-quadrado-15-urologia.png.asset.json";
import examImage0 from "@/assets/exame-quadrado-01-bioimpedancia.png.asset.json";
import examImage1 from "@/assets/exame-quadrado-02-colonoscopia.png.asset.json";
import examImage2 from "@/assets/exame-quadrado-03-densitometria-ossea.png.asset.json";
import examImage3 from "@/assets/exame-quadrado-04-dopplerfluxometria.png.asset.json";
import examImage4 from "@/assets/exame-quadrado-05-endoscopia-digestiva.png.asset.json";
import examImage5 from "@/assets/exame-quadrado-06-exames-laboratoriais.png.asset.json";
import examImage6 from "@/assets/exame-quadrado-07-manometria.png.asset.json";
import examImage7 from "@/assets/exame-quadrado-08-phmetria.png.asset.json";
import examImage8 from "@/assets/exame-quadrado-09-raio-x-digital.png.asset.json";
import examImage9 from "@/assets/exame-quadrado-10-tomografia-computadorizada.png.asset.json";
import examImage10 from "@/assets/exame-quadrado-11-ultrassonografia.png.asset.json";
import examImage11 from "@/assets/exame-quadrado-12-urofluxometria.png.asset.json";
import examImage12 from "@/assets/exame-quadrado-13-urodinamica.png.asset.json";
import clinicPhoto from "@/assets/fachada-centro-medico-alameda.png.asset.json";
import clinicGardenPhoto from "@/assets/fachada-alameda-jardim.png.asset.json";
import clinicShareImage from "@/assets/alameda-compartilhamento.jpg.asset.json";
import clinicLogo from "@/assets/logomarca-centro-medico-alameda.png.asset.json";
import whatsappImage from "@/assets/whatsapp-alameda.png.asset.json";
import {
  ArrowRight, CalendarDays, ChevronDown, Clock3, ClipboardCheck,
  FlaskConical, HeartPulse, MapPin, MessageCircle, Microscope, Phone, ScanLine,
  ShieldCheck, Stethoscope, Navigation, X, UserRound, Quote
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro Médico Alameda | Consultas e Exames em Goiânia" },
      { name: "description", content: "Consultas em diversas especialidades e exames clínicos e laboratoriais no Centro Médico Alameda, Setor Oeste, Goiânia." },
      { property: "og:title", content: "Centro Médico Alameda | Goiânia" },
      { property: "og:description", content: "Cuidado multidisciplinar, consultas e exames em um só endereço." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `https://centromedicoalameda.lovable.app${clinicShareImage.url}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logomarca do Centro Médico Alameda" },
      { name: "twitter:image", content: `https://centromedicoalameda.lovable.app${clinicShareImage.url}` },
      { name: "theme-color", content: "#f1f3f4" }
    ]
  }),
  component: Index
});

const PHONE = "tel:+556232857333";
const WHATSAPP = "https://wa.me/5562983098161";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Alameda+das+Rosas%2C+1429%2C+Setor+Oeste%2C+Goi%C3%A2nia%2C+GO";

const specialties = [
  ["Cardiologia", "Avalia o coração, a pressão arterial e a circulação, com foco na prevenção e no acompanhamento da saúde cardiovascular.", specialtyImage0.url],
  ["Dermatologia", "Investiga alterações da pele, cabelos e unhas, além de orientar cuidados e tratamentos para diferentes condições dermatológicas.", specialtyImage1.url],
  ["Endocrinologia", "Acompanha alterações hormonais e metabólicas, como as relacionadas à tireoide, diabetes, colesterol e metabolismo.", specialtyImage2.url],
  ["Endocrinologia Pediátrica", "Avalia crescimento, puberdade e alterações hormonais ou metabólicas em crianças e adolescentes.", specialtyImage3.url],
  ["Fisioterapia", "Ajuda na recuperação dos movimentos, da força e da mobilidade, além de contribuir para a reabilitação e a funcionalidade.", specialtyImage4.url],
  ["Gastroenterologia", "Investiga sintomas e condições do sistema digestivo, incluindo esôfago, estômago, intestinos, fígado e órgãos associados.", specialtyImage5.url],
  ["Ginecologia e Obstetrícia", "Cuida da saúde íntima e reprodutiva da mulher, da prevenção ginecológica e do acompanhamento durante a gestação.", specialtyImage6.url],
  ["Nefrologia", "Avalia a função dos rins e acompanha condições que podem afetar a filtragem do sangue, a pressão e o equilíbrio de líquidos.", specialtyImage7.url],
  ["Neurologia", "Investiga sintomas e condições que afetam o cérebro, a medula e os nervos, como dores de cabeça, tonturas e alterações neurológicas.", specialtyImage8.url],
  ["Nutrologia", "Avalia o estado nutricional e o metabolismo, orientando o cuidado médico relacionado à alimentação e à saúde geral.", specialtyImage9.url],
  ["Oncologia", "Realiza avaliação e acompanhamento especializado de condições oncológicas, com atenção às necessidades de cada paciente.", specialtyImage10.url],
  ["Ortopedia", "Avalia dores, lesões e alterações em ossos, articulações, músculos, tendões e estruturas responsáveis pelos movimentos.", specialtyImage11.url],
  ["Otorrinolaringologia", "Cuida de condições do ouvido, nariz e garganta, incluindo audição, respiração, voz e equilíbrio.", specialtyImage12.url],
  ["Reumatologia", "Investiga dores e inflamações que afetam articulações, músculos e tecidos conjuntivos, acompanhando doenças reumáticas.", specialtyImage13.url],
  ["Urologia", "Avalia o trato urinário de mulheres e homens e a saúde do sistema reprodutor masculino.", specialtyImage14.url]
] as const;

const exams = [
  ["Bioimpedância", examImage0.url, "Avaliação que estima a composição corporal, como proporções de massa muscular, gordura e água. A equipe orienta sobre as condições necessárias para realizar o exame."],
  ["Colonoscopia", examImage1.url, "Exame que permite visualizar o interior do intestino grosso por meio de um aparelho flexível com câmera. O preparo deve ser seguido conforme orientação médica."],
  ["Densitometria Óssea", examImage2.url, "Exame de imagem utilizado para avaliar a densidade mineral dos ossos e auxiliar na investigação de alterações como osteopenia e osteoporose."],
  ["Dopplerfluxometria", examImage3.url, "Ultrassonografia com Doppler que avalia o fluxo sanguíneo nos vasos, ajudando a observar a circulação em diferentes regiões do corpo."],
  ["Endoscopia Digestiva", examImage4.url, "Exame que utiliza uma câmera fina e flexível para observar o esôfago, o estômago e a parte inicial do intestino delgado."],
  ["Exames laboratoriais", examImage5.url, "Análises de amostras biológicas, como sangue e urina, que auxiliam na prevenção, investigação e acompanhamento de diversas condições de saúde."],
  ["Manometria", examImage6.url, "Exame funcional que mede a pressão e a coordenação das contrações em estruturas do sistema digestivo, conforme a região avaliada."],
  ["pHmetria", examImage7.url, "Exame que monitora a acidez e a ocorrência de refluxo ao longo de um período, contribuindo para a investigação de sintomas digestivos."],
  ["Raio-X Digital", examImage8.url, "Exame de imagem que utiliza raios X para produzir imagens de estruturas internas, apoiando a avaliação médica de diferentes regiões do corpo."],
  ["Tomografia Computadorizada", examImage9.url, "Exame de imagem que combina raios X e processamento computadorizado para gerar imagens detalhadas em cortes de órgãos e estruturas internas."],
  ["Ultrassonografia", examImage10.url, "Exame de imagem que utiliza ondas sonoras para observar órgãos, tecidos e estruturas internas, sem utilizar radiação ionizante."],
  ["Urofluxometria", examImage11.url, "Exame não invasivo que mede o fluxo da urina durante a micção e pode auxiliar na avaliação do funcionamento do trato urinário."],
  ["Urodinâmica", examImage12.url, "Conjunto de testes que avalia o funcionamento da bexiga e da uretra durante o enchimento e o esvaziamento da bexiga."]
] as const;

function detailSpecialty(name: string) {
  const summaries: Record<string,string> = {
    "Cardiologia":"Especialidade dedicada à prevenção, avaliação e acompanhamento da saúde do coração e do sistema cardiovascular.",
    "Dermatologia":"Área médica que cuida da pele, dos cabelos e das unhas, avaliando alterações, sintomas e condições dermatológicas.",
    "Endocrinologia":"Especialidade que investiga e acompanha alterações hormonais e metabólicas, incluindo condições relacionadas à tireoide, diabetes e metabolismo.",
    "Endocrinologia Pediátrica":"Área voltada à avaliação do crescimento, desenvolvimento e condições hormonais e metabólicas de crianças e adolescentes.",
    "Fisioterapia":"Atuação voltada à prevenção e reabilitação de alterações do movimento, da mobilidade e da funcionalidade.",
    "Gastroenterologia":"Especialidade que avalia o sistema digestivo, incluindo esôfago, estômago, intestinos, fígado e órgãos relacionados.",
    "Ginecologia e Obstetrícia":"Cuidado com a saúde reprodutiva e ginecológica da mulher, além do acompanhamento relacionado à gestação.",
    "Nefrologia":"Especialidade dedicada à prevenção, diagnóstico e acompanhamento de condições que afetam os rins.",
    "Neurologia":"Área médica que avalia o sistema nervoso, incluindo cérebro, medula, nervos e condições que afetam suas funções.",
    "Nutrologia":"Especialidade médica que avalia aspectos nutricionais e metabólicos e sua relação com a saúde e o bem-estar.",
    "Oncologia":"Área dedicada à avaliação e ao acompanhamento de pessoas com suspeita ou diagnóstico de câncer, com planejamento individualizado do cuidado.",
    "Ortopedia":"Especialidade que cuida de ossos, articulações, músculos, tendões e estruturas relacionadas ao movimento.",
    "Otorrinolaringologia":"Área médica que avalia e trata condições relacionadas ao ouvido, nariz, garganta e estruturas associadas.",
    "Reumatologia":"Especialidade que investiga e acompanha doenças inflamatórias e condições que afetam articulações, músculos e tecidos conjuntivos.",
    "Urologia":"Área médica dedicada à saúde do trato urinário de homens e mulheres e ao sistema reprodutor masculino."
  };
  const summary = summaries[name];
  return summary ? `${summary} Durante a consulta, o profissional considera os sintomas, o histórico de saúde e as necessidades de cada pessoa para orientar a avaliação e o acompanhamento. Quando necessário, pode indicar exames complementares e um plano de cuidado individualizado.` : "Área de atendimento médico. Fale com a equipe para confirmar os profissionais, horários e informações disponíveis.";
}

const faqItems = [
  ["Como faço para agendar uma consulta ou exame?", ""],
  ["Qual é o horário de funcionamento?", ""],
  ["Onde fica o Centro Médico Alameda?", ""],
  ["Posso fazer a consulta e os exames no mesmo lugar?", ""],
  ["Algum exame precisa de preparo antes?", ""]
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedDetail, setSelectedDetail] = useState<{title:string; description:string; type:"especialidade"|"exame"} | null>(null);
  const [countsVisible, setCountsVisible] = useState(false);
  const [specialtyCount, setSpecialtyCount] = useState(0);
  const [examCount, setExamCount] = useState(0);
  const numbersRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = numbersRef.current;
    if (!node || typeof IntersectionObserver === "undefined") { setCountsVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { setCountsVisible(true); observer.disconnect(); }
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!countsVisible) return;
    let currentSpecialty = 0;
    let currentExam = 0;
    const timer = window.setInterval(() => {
      currentSpecialty = Math.min(15, currentSpecialty + 1);
      currentExam = Math.min(13, currentExam + 1);
      setSpecialtyCount(currentSpecialty);
      setExamCount(currentExam);
      if (currentSpecialty === 15 && currentExam === 13) window.clearInterval(timer);
    }, 65);
    return () => window.clearInterval(timer);
  }, [countsVisible]);
  const contact = (message: string) => window.open(`${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  return (
    <main className="alameda-site">
      <header className="site-header">
        <div className="site-container header-content">
          <a className="brand" href="#inicio" aria-label="Centro Médico Alameda - início">
            <span className="brand-logo"><img src={clinicLogo.url} alt="Logomarca do Centro Médico Alameda" width={1536} height={1024}/></span>
            <span className="brand-copy"><strong>Centro Médico <b>Alameda</b></strong><small>POLICLÍNICA • GOIÂNIA</small></span>
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#sobre">A clínica</a><a href="#especialidades">Especialidades</a><a href="#exames">Exames</a><a href="#como-funciona">Como funciona</a><a href="#video">Vídeo</a><a href="#avaliacoes">Depoimentos</a><a href="#localizacao">Localização</a>
          </nav>
          <button className="button button-primary header-cta" onClick={() => contact("Olá! Gostaria de agendar uma consulta no Centro Médico Alameda.")}><CalendarDays size={17}/> Agendar consulta</button>
        </div>
      </header>

      <section className="hero hero-premium" id="inicio">

        <div className="site-container hero-inner hero-layout">
          <div className="hero-copy">
            <h1>Sua saúde merece <span className="hero-highlight">atenção</span> de verdade.</h1>
            <p>Encontre cuidado e praticidade em um só lugar. No Centro Médico Alameda, você conta com atendimento em diferentes especialidades e uma estrutura de exames para acompanhar cada etapa da sua saúde, no Setor Oeste, em Goiânia.</p>
            <div className="hero-photo-wrap">
              <img className="hero-photo" src={clinicPhoto.url} alt="Fachada do Centro Médico Alameda" width={640} height={640} fetchPriority="high"/>
            </div>
            <div className="hero-actions">
              <a className="button hero-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Agendar pelo WhatsApp</a>
              <a className="button hero-specialties" href="#especialidades">Ver especialidades <ArrowRight size={17}/></a>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-info quick-info-premium">
        <div className="site-container quick-info-grid">
          <div><span className="quick-premium-icon"><MapPin/></span><span><small>ENDEREÇO</small><strong>Alameda das Rosas, nº 1429, Setor Oeste, Goiânia</strong></span></div>
          <div><span className="quick-premium-icon"><Clock3/></span><span><small>HORÁRIO</small><strong>Seg a qui: 7h às 18h, Sex: 7h às 17h</strong></span></div>
          <div><span className="quick-premium-icon"><Phone/></span><span><small>TELEFONE</small><strong>(62) 3285-7333</strong></span></div>
          <div><span className="quick-premium-icon"><MessageCircle/></span><span><small>WHATSAPP</small><strong>(62) 98309-8161</strong></span></div>
        </div>
      </section>

      <section className="section about-section" id="sobre">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">CONHEÇA O CENTRO MÉDICO ALAMEDA</span>
            <h2>Um centro médico para cuidar de <em>você por inteiro.</em></h2>
            <p>Reunimos diferentes especialidades e serviços diagnósticos para tornar sua jornada de cuidado mais prática, organizada e acessível.</p>
          </div>
          <div className="about-feature">
            <div className="about-image">
              <img src={clinicGardenPhoto.url} alt="Fachada e jardim do Centro Médico Alameda" width={608} height={608} loading="lazy"/>
              
            </div>
            <div className="about-content">
              <span className="eyebrow">CUIDADO MULTIDISCIPLINAR</span>
              <h3>Mais possibilidades de cuidado em um único endereço.</h3>
              <p>O Centro Médico Alameda é uma policlínica localizada no Setor Oeste, em Goiânia. Oferece consultas em diferentes áreas médicas, além de exames clínicos, diagnósticos e laboratoriais.</p>
              <p>A proposta é facilitar o acesso aos cuidados de saúde, reunindo serviços que ajudam você a buscar orientação, prevenção, investigação e acompanhamento.</p>
              <div className="about-numbers" ref={numbersRef}>
                <div><strong>{specialtyCount}</strong><span>Especialidades médicas</span></div>
                <div><strong>{examCount}</strong><span>Tipos de exames</span></div>
              </div>
              <button className="button button-primary" onClick={() => contact("Olá! Gostaria de saber mais sobre o Centro Médico Alameda.")}><MessageCircle size={17}/> Fale com nossa equipe</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section specialties-section" id="especialidades">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">CUIDADO MULTIDISCIPLINAR</span>
            <h2>Especialidades médicas para cuidar de você em cada <em>necessidade.</em></h2>
            <p>Conheça as áreas de atendimento do Centro Médico Alameda. Nossa equipe pode orientar você sobre profissionais e horários disponíveis.</p>
          </div>
        </div>
        <div className="carousel-viewport">
          <div className="specialty-track">
            {[...specialties,...specialties].map(([name,summary,image],i)=><article className="specialty-card" key={name+i} aria-hidden={i>=specialties.length} inert={i>=specialties.length}>
              <img src={image} alt={`Imagem ilustrativa relacionada a ${name}`} width={1254} height={1254} loading="lazy"/>
              <div className="specialty-copy"><h3>{name}</h3><p>{summary}</p><button type="button" className="summary-button" onClick={() => setSelectedDetail({title:name,description:detailSpecialty(name),type:"especialidade"})} aria-label={`Ver resumo de ${name}`}>Ver resumo <ArrowRight size={16}/></button></div>
            </article>)}
          </div>
        </div>
        <div className="site-container carousel-action"><button className="button button-primary" onClick={() => contact("Olá! Gostaria de consultar os horários e a disponibilidade das especialidades médicas.")}><CalendarDays size={17}/> Agendar uma consulta</button></div>
      </section>

      <section className="section exams-section" id="exames">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">EXAMES E DIAGNÓSTICOS</span>
            <h2>Mais recursos para acompanhar sua <em>saúde.</em></h2>
            <p>Consulte os exames oferecidos e fale com nossa equipe para receber informações sobre disponibilidade, preparo e agendamento.</p>
          </div>
        </div>
        <div className="carousel-viewport">
          <div className="specialty-track exam-track">
            {[...exams,...exams].map(([name,image,description],i)=><article className="specialty-card exam-carousel-card" key={name+i} aria-hidden={i>=exams.length} inert={i>=exams.length}>
              <img src={image} alt={`Imagem ilustrativa de exame: ${name}`} width={1254} height={1254} loading="lazy"/>
              <div className="specialty-copy"><h3>{name}</h3><p>{description}</p><button type="button" className="summary-button" onClick={() => setSelectedDetail({title:name,description:`${description} A indicação e a interpretação dos resultados devem considerar o histórico de saúde e a avaliação do profissional responsável. Antes de agendar, confirme com a equipe se há preparo específico e quais documentos levar.`,type:"exame"})} aria-label={`Ver resumo do exame ${name}`}>Ver resumo <ArrowRight size={16}/></button></div>
            </article>)}
          </div>
        </div>
        <div className="site-container">
          <div className="exam-note"><ClipboardCheck/><p><strong>Precisa de orientação?</strong> O preparo e as recomendações variam conforme o exame. Confirme as instruções com nossa equipe antes do atendimento.</p></div>
          <div className="carousel-action"><button className="button button-primary" onClick={() => contact("Olá! Gostaria de agendar um exame e receber orientações sobre o preparo.")}><CalendarDays size={17}/> Agendar um exame</button></div>
        </div>
      </section>

      <section className="section care-section">
        <div className="site-container care-layout">
          <div className="care-copy"><span className="eyebrow eyebrow-light">PRATICIDADE NO SEU DIA A DIA</span><h2>Um lugar para dar os próximos passos no cuidado com a sua <em>saúde.</em></h2><p>Da consulta ao exame, conte com a orientação da equipe do Centro Médico Alameda para entender os serviços disponíveis e organizar seu atendimento.</p></div>
          <div className="care-points">
            <article><span><Stethoscope/></span><div><strong>Consultas médicas</strong><p>Diferentes especialidades para suas necessidades.</p></div></article>
            <article><span><ScanLine/></span><div><strong>Exames diagnósticos</strong><p>Serviços para auxiliar na investigação e acompanhamento.</p></div></article>
            <article><span><FlaskConical/></span><div><strong>Exames laboratoriais</strong><p>Mais praticidade para cuidar da sua saúde.</p></div></article>
            <article><span><HeartPulse/></span><div><strong>Acompanhamento</strong><p>Orientação para encontrar o atendimento adequado.</p></div></article>
          </div>
          <div className="care-action"><button className="button button-primary" onClick={() => contact("Olá! Gostaria de receber orientações para agendar atendimento.")}><MessageCircle size={18}/> Converse com a equipe</button></div>
        </div>
      </section>

      <section className="section reviews-section reviews-carousel-section" id="avaliacoes">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">NOSSO COMPROMISSO</span>
            <h2>O cuidado que faz a <em>diferença.</em></h2>
            <p>Uma experiência de atendimento organizada, com diferentes serviços de saúde em um só lugar.</p>
          </div>
          <div className="reviews-benefits">
            <article className="review-benefit"><span><Stethoscope/></span><h3>Atendimento multidisciplinar</h3><p>Diferentes especialidades para apoiar você em cada etapa do cuidado.</p></article>
            <article className="review-benefit"><span><ClipboardCheck/></span><h3>Orientação para seus exames</h3><p>Informações sobre preparo, disponibilidade e agendamento com nossa equipe.</p></article>
            <article className="review-benefit"><span><MessageCircle/></span><h3>Contato facilitado</h3><p>Fale com a clínica pelo WhatsApp para tirar dúvidas e organizar seu atendimento.</p></article>
          </div>
        </div>
      </section>

      <section className="section video-section" id="video">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">CONHEÇA NOSSO ESPAÇO</span>
            <h2>Um pouco mais sobre o Centro Médico <em>Alameda.</em></h2>
            <p>Conheça a proposta de atendimento, os serviços e a estrutura da clínica em uma apresentação institucional.</p>
          </div>
          <div className="video-showcase">
            <div className="video-poster">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1600&q=88" alt="Ambiente hospitalar moderno e acolhedor" loading="lazy"/>
              <div className="video-poster-overlay">
                <span className="video-play-mark"><span/></span>
                <strong>Vídeo institucional</strong>
                <small>Apresentação do Centro Médico Alameda</small>
              </div>
              <span className="video-coming-soon">ESPAÇO RESERVADO PARA O VÍDEO DA CLÍNICA</span>
            </div>
            <div className="video-caption">
              <div><span className="eyebrow">CONHEÇA DE PERTO</span><h3>Informação e acolhimento desde o primeiro contato.</h3><p>Esta área está preparada para receber o vídeo oficial da clínica, com imagens da estrutura, da equipe e dos serviços oferecidos.</p></div>
              <button className="button button-primary" onClick={() => contact("Olá! Gostaria de receber mais informações sobre a estrutura e os serviços do Centro Médico Alameda.")}><MessageCircle size={17}/> Fale com nossa equipe</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section how-section" id="como-funciona">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">COMO FUNCIONA</span>
            <h2>Cuidar da saúde pode ser mais <em>simples.</em></h2>
            <p>Entenda como entrar em contato, encontrar o atendimento adequado e se preparar para sua consulta ou exame.</p>
          </div>
          <div className="how-steps">
            <article className="how-step"><span className="how-number">01</span><span className="how-icon"><MessageCircle/></span><h3>Entre em contato</h3><p>Converse com a equipe pelo WhatsApp ou telefone e informe se procura uma consulta, exame ou orientação.</p></article>
            <article className="how-step"><span className="how-number">02</span><span className="how-icon"><ClipboardCheck/></span><h3>Receba as orientações</h3><p>A equipe informa sobre disponibilidade, profissionais, horários e possíveis preparos necessários para o atendimento.</p></article>
            <article className="how-step"><span className="how-number">03</span><span className="how-icon"><CalendarDays/></span><h3>Organize seu agendamento</h3><p>Confirme os detalhes do atendimento e as recomendações recebidas antes de comparecer à clínica.</p></article>
            <article className="how-step"><span className="how-number">04</span><span className="how-icon"><HeartPulse/></span><h3>Realize seu atendimento</h3><p>Compareça no dia e horário combinados. Em caso de dúvidas, entre em contato com a equipe.</p></article>
          </div>
          <div className="how-bottom how-bottom-button-only">
            <button className="button button-primary" onClick={() => contact("Olá! Gostaria de ajuda para entender como funciona o atendimento no Centro Médico Alameda.")}><MessageCircle size={17}/> Quero orientação</button>
          </div>
        </div>
      </section>

      <section className="section location-section" id="localizacao">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">LOCALIZAÇÃO E CONTATO</span>
            <h2>Estamos no Setor Oeste, em <em>Goiânia.</em></h2>
            <p>Será um prazer receber você no Centro Médico Alameda.</p>
          </div>
          <div className="location-layout">
            <div className="location-card">
              <div className="location-item"><span><MapPin/></span><div><small>ENDEREÇO</small><strong>Alameda das Rosas, nº 1429</strong><p>Setor Oeste, Goiânia – GO</p></div></div>
              <div className="location-item"><span><Clock3/></span><div><small>HORÁRIO DE FUNCIONAMENTO</small><strong>Segunda a quinta: 7h às 18h</strong><p>Sexta-feira: 7h às 17h</p></div></div>
              <div className="location-item"><span><Phone/></span><div><small>TELEFONE E WHATSAPP</small><strong>(62) 3285-7333</strong><p>WhatsApp: (62) 98309-8161</p></div></div>
              <a className="button button-primary location-button" href={MAPS} target="_blank" rel="noreferrer"><Navigation size={17}/> Como chegar</a>
            </div>
            <div className="map-frame"><iframe title="Mapa do Centro Médico Alameda em Goiânia" src="https://maps.google.com/maps?q=Alameda%20das%20Rosas%2C%201429%2C%20Setor%20Oeste%2C%20Goi%C3%A2nia%2C%20GO&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div>
          </div>
        </div>
      </section>

      <section className="section faq-section faq-premium" id="duvidas">
        <div className="site-container faq-layout">
          <div className="faq-intro"><span className="faq-kicker">DÚVIDAS FREQUENTES</span><h2>Perguntas e respostas</h2></div>
          <div className="faq-list">
            {faqItems.map(([q,a],i)=><article className={openFaq===i?"faq-item is-open":"faq-item"} key={q}>
              <button onClick={() => setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><b className="faq-toggle">{openFaq===i?"–":"+"}</b></button>
              {openFaq===i&&<p>{i===0?<>Pelo <a href={WHATSAPP} target="_blank" rel="noreferrer">(62) 98309-8161</a> ou pelo telefone <a href={PHONE}>(62) 3285-7333</a>. Você também pode usar o agendamento rápido aqui do site: a mensagem já vai pronta.</>:i===1?<>De segunda a quinta, das 7h às 18h. Às sextas-feiras, das 7h às 17h.</>:i===2?<>Na Alameda das Rosas, nº 1429, Setor Oeste, Goiânia. <a href={MAPS} target="_blank" rel="noreferrer">Abrir no mapa e traçar rota →</a></>:i===3?<>Sim. A clínica reúne 15 especialidades médicas e exames clínicos, laboratoriais e de imagem — como tomografia computadorizada, ultrassonografia, endoscopia e colonoscopia — tudo no mesmo endereço.</>:<>Alguns exames, como endoscopia, colonoscopia e exames laboratoriais, podem exigir preparo ou jejum. Ao agendar pelo <a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>, a equipe passa todas as orientações para o seu exame.</>}</p>}
            </article>)}
          </div>
        </div>
      </section>

      <section className="closing-cta"><div className="site-container closing-inner"><span className="eyebrow eyebrow-light">CENTRO MÉDICO ALAMEDA • GOIÂNIA</span><h2>Seu cuidado merece atenção em cada <em>etapa.</em></h2><p>Entre em contato para consultar horários, especialidades e exames disponíveis.</p><button className="button button-white" onClick={() => contact("Olá! Vim pelo site e gostaria de agendar uma consulta ou exame.")}><MessageCircle size={18}/> Agendar pelo WhatsApp</button></div></section>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <a className="brand footer-brand" href="#inicio"><span className="brand-logo"><img src={clinicLogo.url} alt="Logomarca do Centro Médico Alameda" width={1536} height={1024} loading="lazy"/></span><span className="brand-copy"><strong>Centro Médico <b>Alameda</b></strong><small>POLICLÍNICA • GOIÂNIA</small></span></a>
          <div className="footer-column"><strong>Contato</strong><a href={PHONE}><Phone size={15}/> (62) 3285-7333</a><a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={15}/> (62) 98309-8161</a></div>
          <div className="footer-column"><strong>Endereço</strong><span>Alameda das Rosas, nº 1429</span><span>Setor Oeste, Goiânia – GO</span></div>
          <div className="footer-column"><strong>Funcionamento</strong><span>Seg–Qui: 7h às 18h</span><span>Sexta: 7h às 17h</span></div>
        </div>
        <div className="site-container footer-bottom"><span>© {new Date().getFullYear()} Centro Médico Alameda. Todos os direitos reservados.</span><a href="#inicio">Voltar ao topo ↑</a></div>
      </footer>
      {selectedDetail && <div className="detail-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedDetail(null); }}>
        <section className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
          <button type="button" className="detail-close" onClick={() => setSelectedDetail(null)} aria-label="Fechar resumo"><X size={21}/></button>
          <span className="eyebrow">{selectedDetail.type === "especialidade" ? "ESPECIALIDADE MÉDICA" : "EXAME E DIAGNÓSTICO"}</span>
          <h2 id="detail-title">{selectedDetail.title}</h2>
          <p>{selectedDetail.description}</p>
          <div className="detail-actions">
            <button type="button" className="button button-primary" onClick={() => contact(`Olá! Gostaria de informações sobre ${selectedDetail.title} no Centro Médico Alameda.`)}><MessageCircle size={17}/> Consultar pelo WhatsApp</button>
            <button type="button" className="button button-secondary" onClick={() => setSelectedDetail(null)}>Voltar</button>
          </div>
        </section>
      </div>}
      <a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Falar com o Centro Médico Alameda pelo WhatsApp"><img src={whatsappImage.url} alt="" width={905} height={905}/></a>
    </main>
  );
}

