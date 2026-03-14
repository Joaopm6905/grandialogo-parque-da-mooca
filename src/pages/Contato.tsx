import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ArrowRight, Menu, X, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contato() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    interesse: 'Residences (171m² a 315m²)',
    mensagem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Replace these with your actual EmailJS credentials
      // YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY
      await emailjs.sendForm(
        'YOUR_SERVICE_ID', 
        'YOUR_TEMPLATE_ID', 
        formRef.current!, 
        'YOUR_PUBLIC_KEY'
      );
      
      setIsSuccess(true);
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        interesse: 'Residences (171m² a 315m²)',
        mensagem: ''
      });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      console.error('Failed to send email:', err);
      setError('Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente mais tarde ou contate-nos por telefone.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-sans text-brand-dark antialiased bg-brand-gray min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm py-4 border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-brand-dark tracking-wider">
              GRAN DIÁLOGO
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-gray-500 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest font-medium">Home</Link>
              <Link to="/plantas" className="text-gray-500 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest font-medium">Plantas</Link>
              <Link to="/resort" className="text-gray-500 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest font-medium">Resort</Link>
              <Link to="/contato" className="text-brand-dark font-bold transition-colors text-sm uppercase tracking-widest">Contato</Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-brand-dark"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col space-y-4 bg-white p-4 rounded-lg shadow-xl absolute top-full left-0 w-full">
              <Link to="/" className="text-gray-600 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/plantas" className="text-gray-600 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Plantas</Link>
              <Link to="/resort" className="text-gray-600 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Resort</Link>
              <Link to="/contato" className="text-brand-dark font-bold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          
          <div className="text-center mb-16">
            <span className="text-brand-gold font-semibold tracking-[0.2em] uppercase text-sm mb-4 block">
              Atendimento Exclusivo
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">
              Agende sua Visita
            </h1>
            <div className="w-16 h-1 bg-brand-gold mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-light">
              Nossa equipe de especialistas está à disposição para apresentar todos os detalhes do Gran Diálogo Parque da Mooca.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            
            {/* Informações de Contato */}
            <div className="space-y-10">
              <div className="bg-white p-8 rounded-sm shadow-lg border-l-4 border-brand-gold">
                <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6">Stand de Vendas & Decorado</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <MapPin className="text-brand-gold" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-lg mb-1">Endereço</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Rua da Mooca, 0000<br />
                        Mooca - São Paulo, SP<br />
                        CEP: 03103-000
                      </p>
                      <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-brand-gold font-semibold hover:text-brand-dark transition-colors mt-2 text-sm uppercase tracking-wider">
                        Ver no Mapa <ArrowRight className="ml-1" size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <Clock className="text-brand-gold" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-lg mb-1">Horário de Funcionamento</h4>
                      <p className="text-gray-600 leading-relaxed">
                        Segunda a Sábado: 09h às 19h<br />
                        Domingos e Feriados: 09h às 18h
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <Phone className="text-brand-gold" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-lg mb-1">Telefone / WhatsApp</h4>
                      <p className="text-gray-600 leading-relaxed">
                        (11) 4000-0000<br />
                        (11) 90000-0000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-brand-gray rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                      <Mail className="text-brand-gold" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-brand-dark text-lg mb-1">E-mail</h4>
                      <p className="text-gray-600 leading-relaxed">
                        contato@grandialogomooca.com.br
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mapa Estático/Imagem */}
              <div className="h-64 rounded-sm overflow-hidden shadow-lg relative group">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" alt="Mapa da Região" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-brand-dark/30 group-hover:bg-brand-dark/10 transition-colors duration-500"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center shadow-2xl animate-bounce">
                    <MapPin className="text-white" size={28} />
                  </div>
                </div>
              </div>
            </div>

            {/* Formulário de Contato */}
            <div className="bg-white p-8 md:p-10 rounded-sm shadow-xl border-t-4 border-brand-dark h-fit">
              <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">Fale Conosco</h3>
              <p className="text-gray-500 mb-8 text-sm">Preencha os dados abaixo e um de nossos corretores entrará em contato em breve.</p>

              {isSuccess ? (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-sm p-6 text-center animate-fade-in">
                  <CheckCircle className="mx-auto text-green-500 mb-4" size={48} />
                  <h4 className="text-xl font-bold mb-2">Mensagem Enviada!</h4>
                  <p>Agradecemos o seu interesse. Em breve nossa equipe entrará em contato.</p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-800 rounded-sm p-4 text-sm">
                      {error}
                    </div>
                  )}
                  <div>
                    <label htmlFor="nome" className="block text-sm font-bold text-gray-700 mb-2">Nome Completo *</label>
                    <input 
                      type="text" 
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-brand-gray/50" 
                      placeholder="Seu nome" 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">E-mail *</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-brand-gray/50" 
                        placeholder="seu@email.com" 
                      />
                    </div>
                    <div>
                      <label htmlFor="telefone" className="block text-sm font-bold text-gray-700 mb-2">Telefone / WhatsApp *</label>
                      <input 
                        type="tel" 
                        id="telefone"
                        name="telefone"
                        value={formData.telefone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-brand-gray/50" 
                        placeholder="(11) 90000-0000" 
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interesse" className="block text-sm font-bold text-gray-700 mb-2">Interesse Principal</label>
                    <select 
                      id="interesse"
                      name="interesse"
                      value={formData.interesse}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-white"
                    >
                      <option value="Residences (171m² a 315m²)">Residences (171m² a 315m²)</option>
                      <option value="Studios e Smart Apartments">Studios e Smart Apartments</option>
                      <option value="Lojas Comerciais">Lojas Comerciais</option>
                      <option value="Dúvida Geral">Dúvida Geral</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="mensagem" className="block text-sm font-bold text-gray-700 mb-2">Mensagem (Opcional)</label>
                    <textarea 
                      id="mensagem"
                      name="mensagem"
                      value={formData.mensagem}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-sm focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition-all bg-brand-gray/50 resize-none" 
                      placeholder="Como podemos ajudar?" 
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className={`w-full bg-brand-dark text-white font-bold py-4 rounded-sm hover:bg-brand-gold transition-colors uppercase tracking-wider text-lg flex items-center justify-center group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Enviando...
                      </span>
                    ) : (
                      <>
                        Enviar Mensagem
                        <Send className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-gray-400 text-center mt-4">
                    Ao enviar este formulário, você concorda com nossa Política de Privacidade. Seus dados estão seguros.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12 border-t border-gray-800 mt-auto">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h3 className="text-2xl font-serif text-brand-gold mb-4 tracking-wider">GRAN DIÁLOGO</h3>
          <p className="text-sm mb-8 max-w-md mx-auto">O novo marco de luxo e sofisticação no coração da Mooca. Um projeto sem precedentes.</p>
          <div className="flex justify-center space-x-6 text-sm uppercase tracking-wider font-semibold">
            <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <Link to="/plantas" className="hover:text-brand-gold transition-colors">Plantas</Link>
            <Link to="/resort" className="hover:text-brand-gold transition-colors">Resort</Link>
          </div>
          <div className="text-xs border-t border-gray-800 pt-8 mt-8">
            <p>&copy; 2024 Gran Diálogo Parque da Mooca. Todos os direitos reservados. Imagens meramente ilustrativas.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
