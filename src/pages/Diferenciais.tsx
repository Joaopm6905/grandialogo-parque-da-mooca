import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Menu, X, Zap, VolumeX, Car, BatteryCharging, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export default function Diferenciais() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="font-sans text-brand-dark antialiased bg-brand-gray"
    >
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
              <Link to="/diferenciais" className="text-brand-dark font-bold transition-colors text-sm uppercase tracking-widest">Diferenciais</Link>
              <Link to="/contato" className="text-gray-500 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest font-medium">Contato</Link>
              <Link to="/contato" className="bg-brand-dark text-white px-6 py-2 rounded-sm font-semibold hover:bg-gray-800 transition-colors uppercase text-sm tracking-wider">
                Agendar Visita
              </Link>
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
              <Link to="/diferenciais" className="text-brand-dark font-bold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Diferenciais</Link>
              <Link to="/contato" className="text-gray-600 hover:text-brand-dark transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80" 
            alt="Fachada Gran Diálogo" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/60 to-brand-dark/90"></div>
        </div>
        
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10"
        >
          <span className="text-brand-gold font-semibold tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">
            Exclusividade e Inovação
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight">
            Diferenciais do Projeto
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Descubra os detalhes que fazem do Gran Diálogo um empreendimento único, pensado para o seu máximo conforto e segurança.
          </p>
        </motion.div>
      </section>

      {/* Diferenciais Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {/* Gerador Full */}
            <motion.div variants={itemVariants} className="bg-brand-gray p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-t-4 border-brand-gold group">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Zap className="text-brand-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">Gerador Full</h3>
              <p className="text-gray-600 leading-relaxed">
                Energia ininterrupta para 100% do empreendimento, incluindo áreas comuns, elevadores e todos os pontos dentro dos apartamentos.
              </p>
            </motion.div>

            {/* Manta Acústica */}
            <motion.div variants={itemVariants} className="bg-brand-gray p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-t-4 border-brand-gold group">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <VolumeX className="text-brand-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">Manta Acústica</h3>
              <p className="text-gray-600 leading-relaxed">
                Aplicação de manta acústica entre os pavimentos da Torre 1, garantindo privacidade e conforto sonoro absoluto para sua família.
              </p>
            </motion.div>

            {/* 4 Vagas */}
            <motion.div variants={itemVariants} className="bg-brand-gray p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-t-4 border-brand-gold group">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Car className="text-brand-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">Unidades com 4 Vagas</h3>
              <p className="text-gray-600 leading-relaxed">
                Espaço e comodidade garantidos com unidades residenciais oferecendo até 4 vagas de garagem demarcadas e espaçosas.
              </p>
            </motion.div>

            {/* Carros Elétricos */}
            <motion.div variants={itemVariants} className="bg-brand-gray p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-t-4 border-brand-gold group">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <BatteryCharging className="text-brand-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">Infra para Carros Elétricos</h3>
              <p className="text-gray-600 leading-relaxed">
                Preparado para o futuro com infraestrutura completa para carregamento de veículos elétricos nas vagas de garagem.
              </p>
            </motion.div>

            {/* Condominio Club */}
            <motion.div variants={itemVariants} className="bg-brand-gray p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-t-4 border-brand-gold group md:col-span-2 lg:col-span-1">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Trophy className="text-brand-gold" size={28} />
              </div>
              <h3 className="text-xl font-serif font-bold text-brand-dark mb-3">Condomínio Club Completo</h3>
              <p className="text-gray-600 leading-relaxed">
                Mais de 100 itens de lazer, incluindo complexo aquático, sports arena, wellness center e espaços gourmet de altíssimo padrão.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-dark text-white text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 max-w-4xl"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-6">Vivencie a Exclusividade</h2>
          <p className="text-gray-300 mb-8 text-lg">Agende uma visita ao nosso decorado e surpreenda-se com cada detalhe do Gran Diálogo.</p>
          <Link to="/contato" className="inline-flex items-center bg-brand-gold text-brand-dark px-8 py-4 rounded-sm font-bold hover:bg-white transition-colors uppercase tracking-wider">
            Agendar Visita Agora <ArrowRight className="ml-2" size={20} />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h3 className="text-2xl font-serif text-brand-gold mb-4 tracking-wider">GRAN DIÁLOGO</h3>
          <p className="text-sm mb-8 max-w-md mx-auto">O novo marco de luxo e sofisticação no coração da Mooca. Um projeto sem precedentes.</p>
          <div className="flex justify-center space-x-6 text-sm uppercase tracking-wider font-semibold">
            <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
            <Link to="/plantas" className="hover:text-brand-gold transition-colors">Plantas</Link>
            <Link to="/contato" className="hover:text-brand-gold transition-colors">Contato</Link>
          </div>
          <div className="text-xs border-t border-gray-800 pt-8 mt-8">
            <p>&copy; 2024 Gran Diálogo Parque da Mooca. Todos os direitos reservados. Imagens meramente ilustrativas.</p>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
