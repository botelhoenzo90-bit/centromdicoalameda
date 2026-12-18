import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight, CalendarDays, ChevronDown, Clock3, ClipboardCheck,
  FlaskConical, HeartPulse, MapPin, MessageCircle, Microscope, Phone, ScanLine,
  ShieldCheck, Stethoscope, Navigation
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro Médico Alameda | Consultas e Exames em Goiânia" },
      { name: "description", content: "Consultas em diversas especialidades e exames clínicos e laboratoriais no Centro Médico Alameda, Setor Oeste, Goiânia." },
      { property: "og:title", content: "Centro Médico Alameda | Goiânia" },
      { property: "og:description", content: "Cuidado multidisciplinar, consultas e exames em um só endereço." },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#f1f3f4" }
    ]
  }),
  component: Index
});

const PHONE = "tel:+556232857333";
const WHATSAPP = "https://wa.me/5562983098161";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Alameda+das+Rosas%2C+1429%2C+Setor+Oeste%2C+Goi%C3%A2nia%2C+GO";

const specialties = [
  ["Cardiologia", "Acompanhamento da saúde cardiovascular.", "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=760&q=85"],
  ["Dermatologia", "Cuidados e avaliação da saúde da pele.", "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=760&q=85"],
  ["Endocrinologia", "Avaliação hormonal e metabólica.", "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=760&q=85"],
  ["Endocrinologia Pediátrica", "Atenção à saúde hormonal na infância.", "https://images.unsplash.com/photo-1632053002928-191b2a7c4f4f?auto=format&fit=crop&w=760&q=85"],
  ["Fisioterapia", "Reabilitação, movimento e funcionalidade.", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=760&q=85"],
  ["Gastroenterologia", "Avaliação do sistema digestivo.", "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=760&q=85"],
  ["Ginecologia e Obstetrícia", "Cuidado integral à saúde da mulher.", "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=760&q=85"],
  ["Nefrologia", "Acompanhamento da saúde dos rins.", "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=760&q=85"],
  ["Neurologia", "Avaliação do sistema nervoso.", "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=760&q=85"],
  ["Nutrologia", "Orientação clínica sobre nutrição e metabolismo.", "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=760&q=85"],
  ["Oncologia", "Acompanhamento especializado em oncologia.", "https://images.unsplash.com/photo-1579684385127-1a6c7e7f2b5b?auto=format&fit=crop&w=760&q=85"],
  ["Ortopedia", "Avaliação de ossos, articulações e movimento.", "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=760&q=85"],
  ["Otorrinolaringologia", "Cuidados com ouvido, nariz e garganta.", "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=760&q=85"],
  ["Reumatologia", "Avaliação de articulações e doenças reumáticas.", "https://images.unsplash.com/photo-1576091160501-bbe57469278b?auto=format&fit=crop&w=760&q=85"],
  ["Urologia", "Atenção à saúde do trato urinário.", "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=760&q=85"]
] as const;

const exams = [
  ["Bioimpedância", "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=760&q=85"],
  ["Colonoscopia", "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=760&q=85"],
  ["Densitometria Óssea", "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=760&q=85"],
  ["Dopplerfluxometria", "https://images.unsplash.com/photo-1579684385127-1a6c7e7f2b5b?auto=format&fit=crop&w=760&q=85"],
  ["Endoscopia Digestiva", "https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=760&q=85"],
  ["Exames laboratoriais", "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=760&q=85"],
  ["Manometria", "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=760&q=85"],
  ["pHmetria", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=760&q=85"],
  ["Raio-X Digital", "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=760&q=85"],
  ["Tomografia Computadorizada", "https://images.unsplash.com/photo-1530497610245-342a8f9f4a6a?auto=format&fit=crop&w=760&q=85"],
  ["Ultrassonografia", "https://images.unsplash.com/photo-1579684385127-1a6c7e7f2b5b?auto=format&fit=crop&w=760&q=85"],
  ["Urofluxometria", "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=760&q=85"],
  ["Urodinâmica", "https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=760&q=85"]
] as const;

const faqItems = [
  ["Quais especialidades estão disponíveis?", "O Centro Médico Alameda reúne 15 especialidades médicas. Consulte a lista nesta página e fale com nossa equipe para confirmar profissionais, horários e disponibilidade."],
  ["Quais exames posso realizar na clínica?", "Entre os exames disponíveis estão exames de imagem, exames funcionais e laboratoriais. Nossa equipe pode orientar sobre disponibilidade, preparo e agendamento."],
  ["Como faço para agendar uma consulta ou exame?", "Entre em contato pelo WhatsApp ou telefone. A equipe poderá orientar sobre horários, especialidades, preparo e agendamento."],
  ["Onde fica o Centro Médico Alameda?", "Estamos na Alameda das Rosas, nº 1429, Setor Oeste, Goiânia – GO. Você pode abrir a rota diretamente pelo mapa desta página."],
  ["Qual é o horário de funcionamento?", "De segunda a quinta-feira, das 7h às 18h. Às sextas-feiras, das 7h às 17h."]
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  useEffect(() => {
    if (!numbersVisible) return;
    let specialty = 0;
    let exam = 0;
    const timer = window.setInterval(() => {
      specialty = Math.min(15, specialty + 1);
      exam = Math.min(13, exam + 1);
      setSpecialtyCount(specialty);
      setExamCount(exam);
      if (specialty === 15 && exam === 13) window.clearInterval(timer);
    }, 95);
    return () => window.clearInterval(timer);
  }, [numbersVisible]);
  const contact = (message: string) => window.open(`${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  return (
    <main className="alameda-site">
      <header className="site-header">
        <div className="site-container header-content">
          <a className="brand" href="#inicio" aria-label="Centro Médico Alameda - início">
            <span className="brand-icon"><PlusMark/></span>
            <span className="brand-copy"><strong>Centro Médico <b>Alameda</b></strong><small>POLICLÍNICA • GOIÂNIA</small></span>
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#sobre">A clínica</a><a href="#especialidades">Especialidades</a><a href="#exames">Exames</a><a href="#avaliacoes">Avaliações</a><a href="#localizacao">Localização</a>
          </nav>
          <button className="button button-primary header-cta" onClick={() => contact("Olá! Gostaria de agendar uma consulta no Centro Médico Alameda.")}><CalendarDays size={17}/> Agendar consulta</button>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-shape hero-shape-one"/><div className="hero-shape hero-shape-two"/>
        <div className="site-container hero-inner">
          <span className="eyebrow"><i/> CENTRO MÉDICO ALAMEDA • GOIÂNIA</span>
          <h1>Saúde e cuidado em um só <em>lugar.</em></h1>
          <p>Consultas em diversas especialidades e exames clínicos e laboratoriais, com praticidade e atenção para acompanhar você em cada fase da vida.</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => contact("Olá! Gostaria de agendar uma consulta no Centro Médico Alameda.")}><MessageCircle size={18}/> Agende pelo WhatsApp</button>
            <a className="button button-secondary" href="#especialidades">Conheça nossos atendimentos <ArrowRight size={17}/></a>
          </div>
          <div className="hero-trust">
            <span><ShieldCheck/> Atendimento multidisciplinar</span><span><Microscope/> Consultas e exames</span><span><MapPin/> Setor Oeste, Goiânia</span>
          </div>
        </div>
      </section>

      <section className="quick-info">
        <div className="site-container quick-info-grid">
          <div><span className="quick-icon"><Clock3/></span><span><small>HORÁRIO DE ATENDIMENTO</small><strong>Seg–Qui: 7h às 18h • Sex: 7h às 17h</strong></span></div>
          <div><span className="quick-icon"><Phone/></span><span><small>FALE COM A CLÍNICA</small><strong>(62) 3285-7333</strong></span></div>
          <div><span className="quick-icon"><MapPin/></span><span><small>ONDE ESTAMOS</small><strong>Setor Oeste • Goiânia – GO</strong></span></div>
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
              <img src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1200&q=88" alt="Ambiente de atendimento em uma clínica de saúde" loading="lazy"/>
              <div className="image-label"><Building2/><span><strong>Centro Médico Alameda</strong><small>Policlínica em Goiânia</small></span></div>
            </div>
            <div className="about-content">
              <span className="eyebrow">CUIDADO MULTIDISCIPLINAR</span>
              <h3>Mais possibilidades de cuidado em um único endereço.</h3>
              <p>O Centro Médico Alameda é uma policlínica localizada no Setor Oeste, em Goiânia. Oferece consultas em diferentes áreas médicas, além de exames clínicos, diagnósticos e laboratoriais.</p>
              <p>A proposta é facilitar o acesso aos cuidados de saúde, reunindo serviços que ajudam você a buscar orientação, prevenção, investigação e acompanhamento.</p>
              <div className="about-numbers"><div><strong>15</strong><span>Especialidades</span></div><div><strong>13</strong><span>Tipos de exames</span></div><div><strong>1</strong><span>Endereço para cuidar de você</span></div></div>
              <button className="button button-primary" onClick={() => contact("Olá! Gostaria de saber mais sobre o Centro Médico Alameda.")}><MessageCircle size={17}/> Fale com nossa equipe</button>
            </div>
          </div>
        </div>
      </section>

      <section className="section specialties-section" id="especialidades">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">CUIDADO MULTIDISCIPLINAR</span>
            <h2>Especialidades médicas para diferentes <em>necessidades.</em></h2>
            <p>Conheça as áreas de atendimento do Centro Médico Alameda. Nossa equipe pode orientar você sobre profissionais e horários disponíveis.</p>
          </div>
        </div>
        <div className="carousel-viewport">
          <div className="specialty-track">
            {[...specialties,...specialties].map(([name,description,image],i)=><article className="specialty-card" key={name+i}>
              <img src={image} alt={`Imagem ilustrativa relacionada a ${name}`} loading="lazy"/>
              <div className="specialty-shade"/>
              <div className="specialty-copy"><span>ESPECIALIDADE MÉDICA</span><h3>{name}</h3><p>{description}</p></div>
            </article>)}
          </div>
        </div>
        <div className="site-container carousel-action"><button className="button button-primary" onClick={() => contact("Olá! Gostaria de consultar os horários e a disponibilidade das especialidades médicas.")}><CalendarDays size={17}/> Consultar disponibilidade</button></div>
      </section>

      <section className="section exams-section" id="exames">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">EXAMES E DIAGNÓSTICOS</span>
            <h2>Mais recursos para acompanhar sua <em>saúde.</em></h2>
            <p>Consulte os exames oferecidos e fale com nossa equipe para receber informações sobre disponibilidade, preparo e agendamento.</p>
          </div>
          <div className="exam-grid">
            {exams.map(([name,image],i)=><article className="exam-card" key={name}>
              <div className="exam-image"><img src={image} alt={`Imagem ilustrativa de exame: ${name}`} loading="lazy"/><span>{String(i+1).padStart(2,"0")}</span></div>
              <div className="exam-name"><h3>{name}</h3><ArrowRight size={17}/></div>
            </article>)}
          </div>
          <div className="exam-note"><ClipboardCheck/><p><strong>Precisa de orientação?</strong> O preparo e as recomendações variam conforme o exame. Confirme as instruções com nossa equipe antes do atendimento.</p><button className="button button-primary" onClick={() => contact("Olá! Gostaria de informações sobre agendamento e preparo de exames.")}>Informações sobre exames</button></div>
        </div>
      </section>

      <section className="section care-section">
        <div className="site-container care-layout">
          <div className="care-copy"><span className="eyebrow eyebrow-light">PRATICIDADE NO SEU DIA A DIA</span><h2>Um lugar para dar os próximos passos no cuidado com a sua <em>saúde.</em></h2><p>Da consulta ao exame, conte com a orientação da equipe do Centro Médico Alameda para entender os serviços disponíveis e organizar seu atendimento.</p><button className="button button-white" onClick={() => contact("Olá! Gostaria de receber orientações para agendar atendimento.")}><MessageCircle size={18}/> Converse com a equipe</button></div>
          <div className="care-points">
            <article><span><Stethoscope/></span><div><strong>Consultas médicas</strong><p>Diferentes especialidades para suas necessidades.</p></div></article>
            <article><span><ScanLine/></span><div><strong>Exames diagnósticos</strong><p>Serviços para auxiliar na investigação e acompanhamento.</p></div></article>
            <article><span><FlaskConical/></span><div><strong>Exames laboratoriais</strong><p>Mais praticidade para cuidar da sua saúde.</p></div></article>
            <article><span><HeartPulse/></span><div><strong>Acompanhamento</strong><p>Orientação para encontrar o atendimento adequado.</p></div></article>
          </div>
        </div>
      </section>

      <section className="section reviews-section" id="avaliacoes">
        <div className="site-container">
          <div className="section-heading centered">
            <span className="eyebrow">AVALIAÇÕES E EXPERIÊNCIAS</span>
            <h2>Conheça a experiência de outros <em>pacientes.</em></h2>
            <p>Veja as avaliações publicadas por pacientes e conheça relatos reais sobre o atendimento do Centro Médico Alameda.</p>
          </div>
          <div className="review-panels">
            <article className="review-panel review-panel-main"><span className="review-google">G</span><div><strong>Opiniões de quem já esteve aqui</strong><p>Consulte as avaliações públicas do Centro Médico Alameda no Google.</p><a href="https://www.google.com/search?q=Centro+M%C3%A9dico+Alameda+Goi%C3%A2nia+avalia%C3%A7%C3%B5es" target="_blank" rel="noreferrer">Ver avaliações no Google <ArrowRight size={16}/></a></div></article>
            <article className="review-panel"><span className="review-panel-icon"><Users/></span><strong>Experiências reais</strong><p>Leia comentários publicados por pessoas que conhecem a clínica.</p></article>
            <article className="review-panel"><span className="review-panel-icon"><BadgeCheck/></span><strong>Mais transparência</strong><p>Acesse a fonte original para conferir os relatos e as informações.</p></article>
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

      <section className="section faq-section" id="duvidas">
        <div className="site-container faq-layout">
          <div className="faq-intro"><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Informações para ajudar você.</h2><p>Se ainda precisar de ajuda, nossa equipe está à disposição para orientar seu atendimento.</p><button className="button button-primary" onClick={() => contact("Olá! Tenho uma dúvida sobre o Centro Médico Alameda.")}><MessageCircle size={17}/> Fale conosco</button></div>
          <div className="faq-list">{faqItems.map(([q,a],i)=><article className={openFaq===i?"faq-item is-open":"faq-item"} key={q}><button onClick={() => setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{a}</p>}</article>)}</div>
        </div>
      </section>

      <section className="closing-cta"><div className="site-container closing-inner"><span className="eyebrow eyebrow-light">CENTRO MÉDICO ALAMEDA • GOIÂNIA</span><h2>Seu cuidado merece atenção em cada <em>etapa.</em></h2><p>Entre em contato para consultar horários, especialidades e exames disponíveis.</p><button className="button button-white" onClick={() => contact("Olá! Vim pelo site e gostaria de agendar uma consulta ou exame.")}><MessageCircle size={18}/> Agendar pelo WhatsApp</button></div></section>

      <footer className="site-footer">
        <div className="site-container footer-main">
          <a className="brand footer-brand" href="#inicio"><span className="brand-icon"><PlusMark/></span><span className="brand-copy"><strong>Centro Médico <b>Alameda</b></strong><small>POLICLÍNICA • GOIÂNIA</small></span></a>
          <div className="footer-column"><strong>Contato</strong><a href={PHONE}><Phone size={15}/> (62) 3285-7333</a><a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={15}/> (62) 98309-8161</a></div>
          <div className="footer-column"><strong>Endereço</strong><span>Alameda das Rosas, nº 1429</span><span>Setor Oeste, Goiânia – GO</span></div>
          <div className="footer-column"><strong>Funcionamento</strong><span>Seg–Qui: 7h às 18h</span><span>Sexta: 7h às 17h</span></div>
        </div>
        <div className="site-container footer-bottom"><span>© {new Date().getFullYear()} Centro Médico Alameda. Todos os direitos reservados.</span><a href="#inicio">Voltar ao topo ↑</a></div>
      </footer>
      <a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Falar com o Centro Médico Alameda pelo WhatsApp"><MessageCircle size={25}/></a>
    </main>
  );
}

function PlusMark() {
  return <span className="plus-mark" aria-hidden="true">+</span>;
}
