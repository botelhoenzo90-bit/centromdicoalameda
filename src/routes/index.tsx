import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity, ArrowRight, CalendarDays, Check, ChevronDown, Clock3, FlaskConical,
  HeartPulse, MapPin, MessageCircle, Microscope, Phone, ScanLine, ShieldCheck,
  Stethoscope, Syringe, Users, Building2, ClipboardList
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Centro Médico Alameda | Consultas e Exames em Goiânia" },
      { name: "description", content: "Centro Médico Alameda: consultas em diversas especialidades, exames clínicos e laboratoriais no Setor Oeste, em Goiânia." },
      { property: "og:title", content: "Centro Médico Alameda | Goiânia" },
      { property: "og:description", content: "Policlínica com consultas, exames clínicos e laboratoriais em Goiânia." },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#555b62" },
    ],
  }),
  component: Index,
});

const PHONE = "tel:+556232857333";
const WHATSAPP = "https://wa.me/5562983098161";
const specialties = [
  "Cardiologia", "Dermatologia", "Endocrinologia", "Endocrinologia Pediátrica",
  "Fisioterapia", "Gastroenterologia", "Ginecologia e Obstetrícia", "Nefrologia",
  "Neurologia", "Nutrologia", "Oncologia", "Ortopedia",
  "Otorrinolaringologia", "Reumatologia", "Urologia"
];
const exams = [
  "Bioimpedância", "Colonoscopia", "Densitometria Óssea", "Dopplerfluxometria",
  "Endoscopia Digestiva", "Exames laboratoriais", "Manometria", "pHmetria",
  "Raio-X Digital", "Tomografia Computadorizada", "Ultrassonografia",
  "Urofluxometria", "Urodinâmica"
];
const procedureSlides = [
  { title: "Consultas médicas", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85" },
  { title: "Procedimentos clínicos", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85" },
  { title: "Avaliações especializadas", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85" },
  { title: "Atendimento multiprofissional", image: "https://images.unsplash.com/photo-1579684385127-1a6c7e7f2b5b?auto=format&fit=crop&w=900&q=85" },
  { title: "Coleta e análises clínicas", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85" }
];
const specialtySlides = [
  { title: "Cardiologia", image: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=85" },
  { title: "Dermatologia", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85" },
  { title: "Endocrinologia", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85" },
  { title: "Endocrinologia Pediátrica", image: "https://images.unsplash.com/photo-1632053002928-191b2a7c4f4f?auto=format&fit=crop&w=900&q=85" },
  { title: "Fisioterapia", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85" },
  { title: "Gastroenterologia", image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=85" },
  { title: "Ginecologia e Obstetrícia", image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85" },
  { title: "Nefrologia", image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=900&q=85" },
  { title: "Neurologia", image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=900&q=85" },
  { title: "Nutrologia", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85" },
  { title: "Oncologia", image: "https://images.unsplash.com/photo-1579684385127-1a6c7e7f2b5b?auto=format&fit=crop&w=900&q=85" },
  { title: "Ortopedia", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" },
  { title: "Otorrinolaringologia", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=85" },
  { title: "Reumatologia", image: "https://images.unsplash.com/photo-1576091160501-bbe57469278b?auto=format&fit=crop&w=900&q=85" },
  { title: "Urologia", image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=85" }
];
const examImages = [
  "https://images.unsplash.com/photo-1579684385127-1a6c7e7f2b5b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1581595219315-a187dd40c322?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1511174511562-5f7f18b874f8?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85"
];
const reviewSlots = ["Avaliação de paciente 1", "Avaliação de paciente 2", "Avaliação de paciente 3", "Avaliação de paciente 4"];
const faqItems = [
  ["Quais especialidades estão disponíveis?", "O Centro Médico Alameda reúne diversas especialidades médicas. Consulte a lista nesta página e entre em contato para confirmar disponibilidade e horários."],
  ["Quais exames posso realizar na clínica?", "A clínica oferece exames de imagem, exames funcionais, procedimentos diagnósticos e exames laboratoriais. Fale com a equipe para confirmar preparo, agendamento e disponibilidade."],
  ["Como faço para agendar uma consulta ou exame?", "Entre em contato pelo WhatsApp ou telefone. A equipe poderá orientar sobre horários, especialidades, preparo e agendamento."],
  ["Onde fica o Centro Médico Alameda?", "Estamos na Alameda das Rosas, nº 1429, Setor Oeste, Goiânia – GO. O mapa e a rota estão disponíveis na seção de localização."],
  ["Qual é o horário de funcionamento?", "De segunda a quinta-feira, das 7h às 18h. Às sextas-feiras, das 7h às 17h."]
];

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const contact = (message: string) => window.open(`${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  return (
    <main className="alameda-site">
      <header className="alameda-header">
        <div className="alameda-container header-inner">
          <a className="alameda-brand" href="#inicio" aria-label="Centro Médico Alameda">
            <span className="brand-symbol"><PlusMark/></span>
            <span><strong>CENTRO MÉDICO <b>ALAMEDA</b></strong><small>POLICLÍNICA • GOIÂNIA</small></span>
          </a>
          <nav aria-label="Navegação principal">
            <a href="#sobre">A clínica</a><a href="#especialidades">Especialidades</a><a href="#exames">Exames</a><a href="#localizacao">Localização</a>
          </nav>
          <button className="alameda-btn small" onClick={() => contact("Olá! Gostaria de informações sobre consultas e agendamentos no Centro Médico Alameda.")}><CalendarDays size={17}/> Agendar atendimento</button>
        </div>
      </header>

      <section className="alameda-hero" id="inicio">
        <div className="alameda-container hero-layout">
          <div className="hero-content">
            <span className="alameda-kicker"><span/> SAÚDE, CUIDADO E CONFIANÇA EM GOIÂNIA</span>
            <h1>Seu cuidado com a saúde em um só <em>lugar.</em></h1>
            <p>Consultas em diversas especialidades, exames clínicos e laboratoriais com praticidade, atenção e uma equipe preparada para cuidar de você.</p>
            <div className="hero-buttons">
              <button className="alameda-btn" onClick={() => contact("Olá! Gostaria de agendar uma consulta no Centro Médico Alameda.")}><MessageCircle size={18}/> Agende pelo WhatsApp</button>
              <a className="alameda-btn outline" href="#especialidades">Conheça a clínica <ArrowRight size={17}/></a>
            </div>
            <div className="hero-points"><span><Check/> Diversas especialidades</span><span><Check/> Consultas e exames</span><span><Check/> Localização central</span></div>
          </div>
        </div>
      </section>

      <div className="alameda-ribbon"><div className="alameda-container ribbon-inner"><span><ShieldCheck/> Atendimento em diversas especialidades</span><span><Microscope/> Exames clínicos e laboratoriais</span><span><MapPin/> Setor Oeste • Goiânia</span></div></div>

      <section className="alameda-section about-section" id="sobre">
        <div className="alameda-container about-grid">
          <div className="about-photo-placeholder about-photo-real">
            <img src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1100&q=88" alt="Ambiente de atendimento em saúde" loading="lazy"/>
            <span className="about-image-caption">Cuidado, atenção e acolhimento em cada etapa.</span>
          </div>
          <div className="about-copy">
            <span className="alameda-kicker">CENTRO MÉDICO ALAMEDA</span>
            <h2>Um espaço completo para cuidar da sua <em>saúde.</em></h2>
            <p>O Centro Médico Alameda é uma policlínica em Goiânia que reúne consultas médicas, exames clínicos e laboratoriais em um só endereço.</p>
            <p>Com diferentes especialidades e serviços diagnósticos, oferecemos mais praticidade para quem busca acompanhamento e cuidado em saúde.</p>
            <div className="about-stats"><div><strong>15</strong><span>Especialidades</span></div><div><strong>13</strong><span>Tipos de exames</span></div><div><strong>GO</strong><span>Goiânia</span></div></div>
            <button className="alameda-btn" onClick={() => contact("Olá! Gostaria de conhecer os atendimentos do Centro Médico Alameda.")}><MessageCircle size={17}/> Fale com nossa equipe</button>
          </div>
        </div>
      </section>

      <section className="alameda-section clinic-story-section">
        <div className="alameda-container clinic-story-layout">
          <div className="clinic-story-copy">
            <span className="alameda-kicker">SAÚDE MAIS PERTO DE VOCÊ</span>
            <h2>Um centro médico pensado para tornar o cuidado mais <em>completo.</em></h2>
            <p>No Centro Médico Alameda, você encontra diferentes especialidades e serviços de diagnóstico em um único endereço. Essa integração ajuda a organizar sua jornada de saúde com mais praticidade.</p>
            <p>Seja para uma consulta, um exame de rotina ou uma avaliação especializada, nossa equipe está pronta para orientar você sobre os atendimentos disponíveis.</p>
            <button className="alameda-btn" onClick={() => contact("Olá! Gostaria de conhecer melhor o Centro Médico Alameda e os atendimentos disponíveis.")}><MessageCircle size={17}/> Converse com a equipe</button>
          </div>
          <div className="clinic-story-visual">
            <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=88" alt="Profissionais de saúde em ambiente clínico" loading="lazy"/>
            <div className="clinic-story-note"><HeartPulse/><span><strong>Cuidado em cada etapa</strong><small>Consultas • Exames • Acompanhamento</small></span></div>
          </div>
        </div>
      </section>

      <section className="alameda-section specialties-section specialty-showcase" id="especialidades">
        <div className="alameda-container">
          <div className="alameda-section-heading">
            <span className="alameda-kicker">CUIDADO MULTIDISCIPLINAR</span>
            <h2>Especialidades médicas para diferentes <em>necessidades.</em></h2>
            <p>Uma visão integrada da saúde, com diferentes áreas médicas para acompanhar você em cada fase da vida.</p>
          </div>
        </div>
        <div className="alameda-carousel-window specialty-carousel">
          <div className="alameda-carousel-track specialty-track">
            {[...specialtySlides,...specialtySlides].map((item,i)=><article className="specialty-image-card" key={item.title+i}>
              <img src={item.image} alt={item.title} loading="lazy"/>
              <div className="specialty-image-overlay"><small>CENTRO MÉDICO ALAMEDA</small><h3>{item.title}</h3><span>Conheça esta especialidade</span></div>
            </article>)}
          </div>
        </div>
        <div className="alameda-container section-center"><button className="alameda-btn" onClick={() => contact("Olá! Gostaria de informações sobre as especialidades e disponibilidade de consultas no Centro Médico Alameda.")}><CalendarDays size={17}/> Consulte as especialidades</button></div>
      </section>

      <section className="alameda-section exams-section" id="exames">
        <div className="alameda-container">
          <div className="alameda-section-heading">
            <span className="alameda-kicker">DIAGNÓSTICO E PREVENÇÃO</span>
            <h2>Exames para acompanhar sua <em>saúde.</em></h2>
            <p>Consulte os exames disponíveis e entre em contato para informações sobre agendamento e preparo.</p>
          </div>
        </div>
        <div className="alameda-carousel-window exams-window"><div className="alameda-carousel-track exams-track">{[...exams,...exams].map((item,i)=><article className="exam-image-card" key={item+i}><img className="exam-card-image" src={examImages[i % examImages.length]} alt={item} loading="lazy"/><div className="exam-card-copy"><small>EXAMES ALAMEDA</small><h3>{item}</h3></div></article>)}</div></div>
        <div className="alameda-container exams-note"><span><ClipboardList size={18}/> A necessidade de preparo varia conforme o exame. Confirme as orientações com nossa equipe.</span><button className="alameda-btn" onClick={() => contact("Olá! Gostaria de informações e agendamento de exames no Centro Médico Alameda.")}>Agendar um exame <ArrowRight size={17}/></button></div>
      </section>


      <section className="alameda-section reviews-section" id="avaliacoes">
        <div className="alameda-container">
          <div className="alameda-section-heading">
            <span className="alameda-kicker">A EXPERIÊNCIA DE QUEM NOS PROCURA</span>
            <h2>A sua confiança é parte do nosso <em>cuidado.</em></h2>
            <p>As avaliações dos pacientes ajudam outras pessoas a conhecer o atendimento do Centro Médico Alameda.</p>
          </div>
        </div>
        <div className="alameda-carousel-window reviews-window"><div className="alameda-carousel-track reviews-track">
          {[...reviewSlots,...reviewSlots].map((item,i)=><article className="review-placeholder-card" key={item+i}><div className="review-card-top"><span className="review-google-mark">G</span><span className="review-source-label">AVALIAÇÃO DE PACIENTE</span><span className="review-quote-mark">“</span></div><p>Este espaço será preenchido com uma avaliação real de quem já foi atendido no Centro Médico Alameda.</p><div className="review-placeholder-author"><span className="review-avatar"><Users size={18}/></span><div><strong>Depoimento verificado</strong><small>Inserir avaliação autorizada do paciente</small></div><span className="review-card-check"><Check size={15}/></span></div></article>)}
        </div></div>
        <div className="alameda-container section-center"><a className="alameda-btn outline" href="https://www.google.com/search?q=Centro+M%C3%A9dico+Alameda+Goi%C3%A2nia+avalia%C3%A7%C3%B5es" target="_blank" rel="noreferrer">Consultar avaliações no Google <ArrowRight size={17}/></a></div>
      </section>
      <section className="alameda-section care-section">
        <div className="alameda-container care-layout">
          <div><span className="alameda-kicker">MAIS PRATICIDADE PARA VOCÊ</span><h2>Consultas e exames com mais facilidade no mesmo <em>endereço.</em></h2><p>Conte com uma estrutura que reúne diferentes especialidades e serviços diagnósticos para facilitar sua jornada de cuidado.</p><button className="alameda-btn light" onClick={() => contact("Olá! Gostaria de receber orientações para agendar atendimento.")}><MessageCircle size={17}/> Converse com a equipe</button></div>
          <div className="care-feature-grid"><article><Stethoscope/><strong>Consultas</strong><span>Atendimento em diversas especialidades.</span></article><article><ScanLine/><strong>Exames</strong><span>Opções de exames clínicos e diagnósticos.</span></article><article><FlaskConical/><strong>Laboratório</strong><span>Exames laboratoriais.</span></article><article><HeartPulse/><strong>Cuidado</strong><span>Atenção à sua saúde em cada etapa.</span></article></div>
        </div>
      </section>

      <section className="alameda-section location-section" id="localizacao">
        <div className="alameda-container location-layout">
          <div className="location-copy"><span className="alameda-kicker">ONDE ESTAMOS</span><h2>Estamos no Setor Oeste, em <em>Goiânia.</em></h2><p>Venha conhecer o Centro Médico Alameda. Estamos em uma localização de fácil acesso na Alameda das Rosas.</p>
            <div className="location-detail"><MapPin/><div><small>ENDEREÇO</small><strong>Alameda das Rosas, nº 1429</strong><span>Setor Oeste, Goiânia – GO</span></div></div>
            <div className="location-detail"><Clock3/><div><small>HORÁRIO DE FUNCIONAMENTO</small><strong>Segunda a quinta: 7h às 18h</strong><span>Sexta-feira: 7h às 17h</span></div></div>
            <div className="location-detail"><Phone/><div><small>TELEFONES</small><strong>(62) 3285-7333</strong><span>WhatsApp: (62) 98309-8161</span></div></div>
            <a className="alameda-btn" href="https://www.google.com/maps/search/?api=1&query=Alameda+das+Rosas%2C+1429%2C+Setor+Oeste%2C+Goi%C3%A2nia%2C+GO" target="_blank" rel="noreferrer"><MapPin size={17}/> Abrir rota no Google Maps</a>
          </div>
          <div className="alameda-map"><iframe title="Localização do Centro Médico Alameda em Goiânia" src="https://maps.google.com/maps?q=Alameda%20das%20Rosas%2C%201429%2C%20Setor%20Oeste%2C%20Goi%C3%A2nia%2C%20GO&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div>
        </div>
      </section>

      <section className="alameda-section faq-section" id="duvidas">
        <div className="alameda-container faq-layout"><div className="faq-intro"><span className="alameda-kicker">PERGUNTAS FREQUENTES</span><h2>Estamos aqui para ajudar você.</h2><p>Confira algumas informações importantes sobre consultas, exames e funcionamento da clínica.</p><button className="alameda-btn" onClick={() => contact("Olá! Tenho uma dúvida sobre o Centro Médico Alameda.")}><MessageCircle size={17}/> Fale conosco</button></div>
          <div className="alameda-faq-list">{faqItems.map(([q,a],i)=><article className={openFaq===i?"alameda-faq active":"alameda-faq"} key={q}><button onClick={() => setOpenFaq(openFaq===i?null:i)} aria-expanded={openFaq===i}><span>{q}</span><ChevronDown size={19}/></button>{openFaq===i&&<p>{a}</p>}</article>)}</div>
        </div>
      </section>

      <section className="alameda-final"><div className="alameda-container"><span className="alameda-kicker">CENTRO MÉDICO ALAMEDA • GOIÂNIA</span><h2>Conte com a gente para cuidar da sua <em>saúde.</em></h2><p>Entre em contato e receba orientações para agendar sua consulta ou exame.</p><button className="alameda-btn light" onClick={() => contact("Olá! Vim pelo site e gostaria de agendar uma consulta ou exame.")}><MessageCircle size={18}/> Agendar pelo WhatsApp</button></div></section>

      <footer className="alameda-footer"><div className="alameda-container footer-layout"><div className="alameda-brand footer-brand"><span className="brand-symbol"><PlusMark/></span><span><strong>CENTRO MÉDICO <b>ALAMEDA</b></strong><small>POLICLÍNICA • GOIÂNIA</small></span></div><div className="footer-contact"><strong>Contato</strong><a href={PHONE}><Phone size={15}/> (62) 3285-7333</a><a href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle size={15}/> (62) 98309-8161</a></div><div className="footer-contact"><strong>Endereço</strong><span><MapPin size={15}/> Alameda das Rosas, nº 1429</span><span>Setor Oeste, Goiânia – GO</span></div></div><div className="alameda-container footer-bottom"><span>© {new Date().getFullYear()} Centro Médico Alameda. Todos os direitos reservados.</span><span>Seg–Qui: 7h às 18h • Sex: 7h às 17h</span></div></footer>
      <a className="alameda-floating-wa" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Falar com o Centro Médico Alameda pelo WhatsApp"><MessageCircle size={25}/></a>
    </main>
  );
}

function PlusMark() {
  return <span className="plus-mark" aria-hidden="true">+</span>;
}
