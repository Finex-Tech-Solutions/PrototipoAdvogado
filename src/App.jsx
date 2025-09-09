import React, { useState, useEffect } from 'react';
import {
  Scale,
  Shield,
  Users,
  Award,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Building,
  Briefcase,
  UserCheck,
  FileText,
  Gavel,
  Home,
  Sun,
  Moon
} from 'lucide-react';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import './App.css';

import FotoGrupo from './assets/fotos-membros/AALV-1.jpeg'
import logoNoText from './assets/logomarcas/PNG-SEM-FUNDO.png'
import HeroEscritorio from './assets/hero-background.jpg'
import SorrisoTelefone from './assets/fotos-membros/AALV-10.jpg'
import PoseAdvogada from './assets/fotos-membros/AALV-11.jpg'
import { ArrowLeft } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "light";
  });

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const services = [
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Direito Civil",
      description: "Contratos, responsabilidade civil, direito de família"
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "Direito Empresarial",
      description: "Constituição de empresas, contratos comerciais"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Direito Trabalhista",
      description: "Rescisões, processos trabalhistas, consultoria"
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Direito Previdenciário",
      description: "Aposentadorias, benefícios, revisões"
    },
    {
      icon: <Gavel className="w-8 h-8" />,
      title: "Direito Criminal",
      description: "Defesa criminal, habeas corpus, recursos"
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Direito Imobiliário",
      description: "Compra, venda, financiamentos, regularizações"
    }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      profession: "Empresária",
      text: "Excelente atendimento e resultados surpreendentes. Recomendo a todos que precisam de assessoria jurídica de qualidade."
    },
    {
      name: "João Santos",
      profession: "Contador",
      text: "Profissionais competentes e dedicados. Resolveram meu caso com agilidade e transparência total."
    },
    {
      name: "Ana Costa",
      profession: "Médica",
      text: "Equipe muito preparada e atenciosa. Senti-me segura durante todo o processo jurídico."
    }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className={`min-h-screen smooth-scroll ${theme}`}>
      {/* Header */}
      {/* Header */}
      <header className=" fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src={logoNoText} alt="logo advocacia moderna" className="w-16 h-16" />
              <span className="text-xl font-bold text-gray-900">Advocacia Moderna</span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection("inicio")} className="text-gray-600 hover:text-gray-800 cursor-pointer transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection("sobre1")} className="text-gray-600 hover:text-gray-800 cursor-pointer  transition-colors">
                Sobre
              </button>
              <button onClick={() => scrollToSection("servicos")} className="text-gray-600 hover:text-gray-800 cursor-pointer  transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection("contato")} className="text-gray-600  hover:text-gray-800 cursor-pointer transition-colors">
                Contato
              </button>
              <Button className="btn-primary px-6 py-2 rounded-lg">
                Consulta Gratuita
              </Button>
              <button onClick={toggleTheme} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition-colors">
                {theme === "light" ? <Moon className="w-5 h-5 text-gray-800" /> : <Sun className="w-5 h-5 text-yellow-500" />}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-4">
                <button onClick={() => scrollToSection("inicio")} className="text-left text-gray-600 hover:text-gray-800 transition-colors">
                  Início
                </button>
                <button onClick={() => scrollToSection("sobre")} className="text-left text-gray-600 hover:text-gray-800 transition-colors">
                  Sobre
                </button>
                <button onClick={() => scrollToSection("servicos")} className="text-left text-gray-600 hover:text-gray-800 transition-colors">
                  Serviços
                </button>
                <button onClick={() => scrollToSection("contato")} className="text-left text-gray-600 hover:text-gray-800 transition-colors">
                  Contato
                </button>
                <Button className="btn-primary w-full mt-4">
                  Consulta Gratuita
                </Button>
                <button onClick={toggleTheme} className="w-full p-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors flex items-center justify-center space-x-2">
                  {theme === "light" ? (
                    <><Moon className="w-5 h-5 text-gray-800" /><span>Modo Escuro</span></>
                  ) : (
                    <><Sun className="w-5 h-5 text-yellow-500" /><span>Modo Claro</span></>
                  )}
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HeroEscritorio})` }}
        />
        <div className="absolute inset-0 hero-gradient" />

        <div className="relative container mx-auto px-4 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Advocacia Moderna e Confiável
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Soluções jurídicas personalizadas com excelência e transparência
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="btn-primary px-8 py-3 text-lg rounded-lg"
              onClick={() => scrollToSection('contato')}
            >
              Agende sua Consulta Gratuita
            </Button>
            <Button
              className="btn-secondary px-8 py-3 text-lg rounded-lg"
              onClick={() => scrollToSection('servicos')}
            >
              Conheça Nossos Serviços
            </Button>
          </div>
        </div>
      </section>

      {/* Por Que Nos Escolher */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Por Que Somos Sua Melhor Escolha
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Combinamos experiência, dedicação e resultados para oferecer o melhor serviço jurídico
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="card-hover bg-white p-8 text-center">
              <CardContent className="pt-6">
                <Award className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Experiência Comprovada</h3>
                <p className="text-gray-600">Mais de 15 anos no mercado jurídico com resultados consistentes</p>
              </CardContent>
            </Card>

            <Card className="card-hover bg-white p-8 text-center">
              <CardContent className="pt-6">
                <Users className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Atendimento Personalizado</h3>
                <p className="text-gray-600">Cada caso é único e recebe atenção dedicada da nossa equipe</p>
              </CardContent>
            </Card>

            <Card className="card-hover bg-white p-8 text-center">
              <CardContent className="pt-6">
                <Shield className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-800 mb-4">Resultados Efetivos</h3>
                <p className="text-gray-600">95% de casos bem-sucedidos com total transparência</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Nossos Serviços */}
      <section id="servicos" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Áreas de Atuação
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Oferecemos serviços especializados em diversas áreas do direito
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="card-hover bg-white p-6">
                <CardContent className="pt-6">
                  <div className="text-gray-700 mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre nós 1 */}
      <section id="sobre1" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Sobre a equipe
              </h2>
              <p className="text-md text-gray-600 mb-6">
                O Araújo, Azevedo, Leal & Vieira – Advocacia Especializada, carinhosamente
                conhecido como 2ALV, é um escritório sediado em Salvador/BA, com atuação em todo
                o território nacional. Fundado por quatro advogados, o escritório nasceu do encontro
                entre trajetórias individuais já consolidadas e de um propósito comum: oferecer
                soluções jurídicas de excelência, com estratégia, sensibilidade e visão integrada.
                que trabalham com ética, transparência e foco nos resultados.
              </p>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-gray-700">15+</div>
                  <div className="text-gray-600">Anos de Experiência</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-700">500+</div>
                  <div className="text-gray-600">Clientes Atendidos</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-700">95%</div>
                  <div className="text-gray-600">Casos Bem-sucedidos</div>
                </div>
              </div>
            </div>
            <div>
              <img
                src={FotoGrupo}
                alt="Escritório moderno"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sobre nós 2 */}
      <section id="sobre2" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={SorrisoTelefone}
                alt="Escritório moderno"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Nossa história
              </h2>
              <p className="text-md text-gray-600 mb-6">
                Antes da fundação da 2ALV, cada sócio já atuava de forma especializada em sua
                respectiva área do Direito. A partir da escuta dos próprios clientes e da vivência prática
                da advocacia, perceberam que o mercado demandava mais do que especialidades
                isoladas — demandava conexão entre saberes jurídicos e soluções completas para
                problemas complexos e interligados.
              </p>
                <p className="text-md text-gray-600 mb-6">

                Afinal, a vida não é compartimentalizada. Um conflito tributário pode ter origem em
                uma questão trabalhista, que se desdobra em implicações criminais e afeta diretamente
                consumidores ou parceiros comerciais.
              </p>

            </div>

          </div>
        </div>
      </section>
      {/* Sobre nós 3 */}
      <section id="sobre1" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Nossos propósitos
              </h2>
              <p className="text-md text-gray-600 mb-6">
                Foi com esse olhar atento à fluidez da vida real
                que a 2ALV se estruturou como um escritório multiespecializado, capaz de reunir
                diferentes áreas do Direito para atuar de forma coordenada, estratégica e eficaz.
              </p>
                  <p className="text-md text-gray-600 mb-6">
         Na 2ALV, cada sócio mantém atuação técnica aprofundada na sua área, acompanhando
diariamente as atualizações legislativas, jurisprudenciais e normativas. No entanto,
nenhum caso é tratado de forma isolada: as demandas são analisadas em conjunto, por
diferentes perspectivas, o que permite entregas mais completas, personalizadas e
assertivas.
              </p>

              <p className="text-md font-bold text-gray-600 mb-6">
                Assim, mais do que um escritório de advocacia, a 2ALV é um ecossistema jurídico
colaborativo, que une técnica, estratégia e humanidade para entregar resultados
sustentáveis e estabelecer relações duradouras com seus clientes, parceiros, equipe e
com a sociedade.
              </p>
            </div>
            <div>
              <img
                src={PoseAdvogada}
                alt="Escritório moderno"
                className="rounded-lg shadow-lg w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A satisfação dos nossos clientes é nossa maior conquista
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="bg-white p-8 text-center">
              <CardContent className="pt-6">
                <p className="text-lg text-gray-600 mb-6 italic">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="font-bold text-gray-800">
                  {testimonials[currentTestimonial].name}
                </div>
                <div className="text-gray-600">
                  {testimonials[currentTestimonial].profession}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${index === currentTestimonial ? 'bg-blue-950' : 'bg-gray-300'
                    }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Precisa de Ajuda Jurídica?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Entre em contato conosco e agende sua consulta gratuita
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Card className="bg-white p-8">
                <CardContent className="pt-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Envie sua Mensagem</h3>
                  <form className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <Input placeholder="Nome completo" />
                      <Input placeholder="E-mail" type="email" />
                    </div>
                    <Input placeholder="Telefone" />
                    <Input placeholder="Área de interesse" />
                    <Textarea placeholder="Descreva seu caso" rows={4} />
                    <Button className="btn-primary w-full py-3">
                      Enviar Mensagem
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Phone className="w-6 h-6 text-gray-700" />
                    <div>
                      <div className="font-semibold text-gray-800">Telefone</div>
                      <div className="text-gray-600">(11) 9999-9999</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Mail className="w-6 h-6 text-gray-700" />
                    <div>
                      <div className="font-semibold text-gray-800">E-mail</div>
                      <div className="text-gray-600">contato@advocaciamoderna.com.br</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <MapPin className="w-6 h-6 text-gray-700" />
                    <div>
                      <div className="font-semibold text-gray-800">Endereço</div>
                      <div className="text-gray-600">Av. Paulista, 1000 - São Paulo/SP</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 p-6 rounded-lg">
                <h4 className="text-lg font-bold text-gray-800 mb-2">Horário de Atendimento</h4>
                <div className="text-gray-600">
                  <div>Segunda a Sexta: 8h às 18h</div>
                  <div>Sábado: 8h às 12h</div>
                  <div>Domingo: Fechado</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Scale className="w-8 h-8 text-gray-400" />
                <span className="text-xl font-bold">Advocacia Moderna</span>
              </div>
              <p className="text-gray-400">
                Soluções jurídicas modernas e confiáveis para você e sua empresa.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Links Úteis</h4>
              <div className="space-y-2">
                <div><a href="#" className="text-gray-400 hover:text-white transition-colors">Política de Privacidade</a></div>
                <div><a href="#" className="text-gray-400 hover:text-white transition-colors">Termos de Uso</a></div>
                <div><a href="#" className="text-gray-400 hover:text-white transition-colors">FAQ</a></div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Redes Sociais</h4>
              <div className="space-y-2">
                <div><a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a></div>
                <div><a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a></div>
                <div><a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a></div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Advocacia Moderna. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
