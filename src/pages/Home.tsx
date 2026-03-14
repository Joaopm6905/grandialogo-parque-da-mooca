import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, CheckCircle, ArrowRight, Menu, X, Send } from 'lucide-react';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        formRef.current!, 
        'YOUR_PUBLIC_KEY'
      );
      
      setIsSuccess(true);
      setFormData({ nome: '', email: '', telefone: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error('Failed to send email:', err);
      setError('Erro ao enviar. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="font-sans text-gray-800 antialiased bg-white"
    >
      {/* Navbar */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-mooca-navy/95 backdrop-blur-sm shadow-lg py-4">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-mooca-gold tracking-wider">
              GRAN DIÁLOGO
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest">Home</Link>
              <Link to="/plantas" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest">Plantas</Link>
              <Link to="/diferenciais" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest">Diferenciais</Link>
              <Link to="/contato" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest">Contato</Link>
              <Link to="/contato" className="bg-mooca-gold text-mooca-navy px-6 py-2 rounded-sm font-semibold hover:bg-white transition-colors uppercase text-sm tracking-wider">
                Agendar Visita
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col space-y-4">
              <Link to="/" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/plantas" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Plantas</Link>
              <Link to="/diferenciais" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Diferenciais</Link>
              <Link to="/contato" className="text-white hover:text-mooca-gold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80" 
            alt="Fachada Gran Diálogo Condominio" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-mooca-dark/80 via-mooca-dark/60 to-mooca-dark/90"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-left"
            >
              <span className="text-mooca-gold font-semibold tracking-[0.3em] uppercase text-sm md:text-base mb-4 block">
                Lançamento Exclusivo
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-white mb-6 leading-tight">
                O Novo Marco de <br/><span className="text-mooca-gold italic">Luxo na Mooca</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl font-light">
                Residences de 171m² e 315m² | Studios e Smart Apartments. Um verdadeiro Urban Resort em um terreno de 11.400m².
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/diferenciais" className="border border-white text-white px-8 py-4 rounded-sm font-bold hover:bg-white/10 transition-all duration-300 uppercase tracking-wider flex items-center justify-center">
                  Conhecer o Projeto
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="bg-white/95 backdrop-blur-sm p-8 rounded-sm shadow-2xl max-w-md mx-auto lg:mx-0 lg:ml-auto w-full"
            >
              <h3 className="text-2xl font-serif font-bold text-mooca-navy mb-2">Receba Material Exclusivo</h3>
              <p className="text-gray-600 mb-6 text-sm">Cadastre-se para receber as plantas, tabela de preços e condições especiais de lançamento.</p>
              
              {isSuccess ? (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-sm p-6 text-center">
                  <CheckCircle className="mx-auto text-green-500 mb-4" size={40} />
                  <h4 className="text-lg font-bold mb-2">Cadastro Realizado!</h4>
                  <p className="text-sm">Em breve um de nossos consultores entrará em contato.</p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-800 rounded-sm p-3 text-sm">
                      {error}
                    </div>
                  )}
                  <div>
                    <input 
                      type="text" 
                      name="nome"
                      value={formData.nome}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-mooca-gold focus:border-transparent outline-none transition-all" 
                      placeholder="Nome Completo *" 
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-mooca-gold focus:border-transparent outline-none transition-all" 
                      placeholder="E-mail *" 
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-mooca-gold focus:border-transparent outline-none transition-all" 
                      placeholder="Telefone / WhatsApp *" 
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full bg-mooca-gold text-mooca-navy font-bold py-4 rounded-sm hover:bg-mooca-navy hover:text-white transition-colors uppercase tracking-wider text-sm flex items-center justify-center group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? 'Enviando...' : (
                      <>
                        Quero Receber o Material
                        <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                      </>
                    )}
                  </button>
                  <p className="text-[10px] text-gray-400 text-center mt-2">
                    Ao enviar, você concorda em receber comunicações sobre o projeto.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights/Numbers */}
      <section className="py-16 bg-mooca-navy text-white relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-sm shadow-2xl">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <p className="text-4xl md:text-5xl font-serif text-mooca-gold mb-2">11.400</p>
              <p className="text-sm uppercase tracking-widest text-gray-300">m² de Terreno</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <p className="text-4xl md:text-5xl font-serif text-mooca-gold mb-2">171 a 315</p>
              <p className="text-sm uppercase tracking-widest text-gray-300">m² Privativos</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <p className="text-4xl md:text-5xl font-serif text-mooca-gold mb-2">3 a 4</p>
              <p className="text-sm uppercase tracking-widest text-gray-300">Suítes</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
              <p className="text-4xl md:text-5xl font-serif text-mooca-gold mb-2">100+</p>
              <p className="text-sm uppercase tracking-widest text-gray-300">Itens de Lazer</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section id="diferenciais" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-serif text-mooca-navy mb-4">O Conceito Urban Resort</h2>
            <div className="w-24 h-1 bg-mooca-gold mx-auto"></div>
            <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
              Uma infraestrutura de lazer sem precedentes na região, projetada para oferecer a experiência de um resort 5 estrelas sem sair de casa.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow group border-b-4 border-transparent hover:border-mooca-gold">
              <div className="w-16 h-16 bg-mooca-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-mooca-gold/10 transition-colors">
                <CheckCircle className="text-mooca-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-mooca-navy mb-3">Complexo Aquático</h3>
              <p className="text-gray-600">Piscina coberta aquecida com raia de 25m, piscina descoberta adulto e infantil com deck molhado e bar.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow group border-b-4 border-transparent hover:border-mooca-gold">
              <div className="w-16 h-16 bg-mooca-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-mooca-gold/10 transition-colors">
                <CheckCircle className="text-mooca-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-mooca-navy mb-3">Sports Arena</h3>
              <p className="text-gray-600">Quadra de Beach Tennis, Quadra de Tênis oficial e Quadra Poliesportiva coberta. Estrutura completa para atletas.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="bg-white p-8 shadow-lg hover:shadow-xl transition-shadow group border-b-4 border-transparent hover:border-mooca-gold">
              <div className="w-16 h-16 bg-mooca-navy/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-mooca-gold/10 transition-colors">
                <CheckCircle className="text-mooca-gold" size={32} />
              </div>
              <h3 className="text-xl font-serif font-bold text-mooca-navy mb-3">Wellness Center</h3>
              <p className="text-gray-600">Fitness center com equipamentos de última geração, sala de pilates, yoga, saunas e salas de massagem.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Galeria Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div className="relative group overflow-hidden h-[400px]">
              <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" alt="Residences Living" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                <h3 className="text-2xl font-serif text-white">Residences</h3>
              </div>
            </div>
            <div className="grid grid-rows-2 gap-4 h-[400px]">
              <div className="relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" alt="Studio Living" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <h3 className="text-xl font-serif text-white">Studios</h3>
                </div>
              </div>
              <div className="relative group overflow-hidden">
                <img src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80" alt="Condominio Piscina" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <h3 className="text-xl font-serif text-white">Condomínio Club</h3>
                </div>
              </div>
            </div>
          </motion.div>
          <div className="text-center mt-12">
            <Link to="/diferenciais" className="inline-flex items-center text-mooca-navy font-bold hover:text-mooca-gold transition-colors uppercase tracking-wider">
              Ver Diferenciais <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Localização */}
      <section id="localizacao" className="py-24 bg-mooca-navy text-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-mooca-gold font-semibold tracking-widest uppercase text-sm mb-4 block">Localização Privilegiada</span>
              <h2 className="text-3xl md:text-5xl font-serif mb-6">O Melhor da Mooca ao Seu Redor</h2>
              <p className="text-gray-300 mb-8 text-lg font-light leading-relaxed">
                Localizado em um dos bairros mais tradicionais e valorizados de São Paulo, o Gran Diálogo oferece acesso rápido às principais vias da cidade e está cercado por uma infraestrutura completa de serviços, gastronomia e lazer.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-300">
                  <MapPin className="text-mooca-gold mr-4" size={24} />
                  <span>A 5 min do Mooca Plaza Shopping</span>
                </li>
                <li className="flex items-center text-gray-300">
                  <MapPin className="text-mooca-gold mr-4" size={24} />
                  <span>Próximo à Av. Paes de Barros</span>
                </li>
                <li className="flex items-center text-gray-300">
                  <MapPin className="text-mooca-gold mr-4" size={24} />
                  <span>Fácil acesso à Av. do Estado</span>
                </li>
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative h-[400px] rounded-sm overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" alt="Mapa da Região" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-mooca-navy/20"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-16 h-16 bg-mooca-gold rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <MapPin className="text-mooca-navy" size={32} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mooca-dark text-gray-400 py-12 border-t border-white/10">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-serif text-mooca-gold mb-4 tracking-wider">GRAN DIÁLOGO</h3>
              <p className="text-sm">O novo marco de luxo e sofisticação no coração da Mooca. Um projeto sem precedentes.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contato</h4>
              <p className="flex items-center mb-2"><Phone size={16} className="mr-2 text-mooca-gold" /> (11) 4000-0000</p>
              <p className="flex items-center"><MapPin size={16} className="mr-2 text-mooca-gold" /> Stand de Vendas: Rua da Mooca, 000</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/plantas" className="hover:text-mooca-gold transition-colors">Plantas e Preços</Link></li>
                <li><Link to="/diferenciais" className="hover:text-mooca-gold transition-colors">Diferenciais</Link></li>
                <li><Link to="/contato" className="hover:text-mooca-gold transition-colors">Localização</Link></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-xs border-t border-white/10 pt-8 mt-8">
            <p>&copy; 2024 Gran Diálogo Parque da Mooca. Todos os direitos reservados. Imagens meramente ilustrativas.</p>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
