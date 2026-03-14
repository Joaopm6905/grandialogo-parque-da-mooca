import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Menu, X } from 'lucide-react';
import { motion } from 'motion/react';

export default function Plantas() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="font-sans text-gray-800 antialiased bg-gray-50"
    >
      {/* Navbar */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-sm shadow-sm py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="text-2xl font-serif font-bold text-gray-900 tracking-wider">
              GRAN DIÁLOGO
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors text-sm uppercase tracking-widest font-medium">Home</Link>
              <Link to="/plantas" className="text-gray-900 font-bold transition-colors text-sm uppercase tracking-widest">Plantas</Link>
              <Link to="/diferenciais" className="text-gray-600 hover:text-gray-900 transition-colors text-sm uppercase tracking-widest font-medium">Diferenciais</Link>
              <Link to="/contato" className="text-gray-600 hover:text-gray-900 transition-colors text-sm uppercase tracking-widest font-medium">Contato</Link>
              <Link to="/contato" className="bg-gray-900 text-white px-6 py-2 rounded-sm font-semibold hover:bg-gray-800 transition-colors uppercase text-sm tracking-wider">
                Agendar Visita
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-900"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col space-y-4 bg-white p-4 rounded-lg shadow-xl absolute top-full left-0 w-full">
              <Link to="/" className="text-gray-800 hover:text-gray-600 transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/plantas" className="text-gray-900 font-bold transition-colors text-sm uppercase tracking-widest block" onClick={() => setIsMenuOpen(false)}>Plantas</Link>
              <Link to="/diferenciais" className="text-gray-800 hover:text-gray-600 transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Diferenciais</Link>
              <Link to="/contato" className="text-gray-800 hover:text-gray-600 transition-colors text-sm uppercase tracking-widest block font-medium" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80" 
            alt="Interior de Luxo Residences" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/60 to-gray-900/90"></div>
        </div>
        
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10"
        >
          <span className="text-gray-300 font-semibold tracking-[0.2em] uppercase text-sm md:text-base mb-4 block">
            Plantas Inteligentes e Espaçosas
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6 leading-tight">
            Design e Conforto em Cada Detalhe
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Opções que variam de Studios para investimento a Residences espetaculares de 315m². Escolha o espaço ideal para o seu estilo de vida.
          </p>
        </motion.div>
      </section>

      {/* Navigation Tabs (Anchor Links) */}
      <div className="bg-white border-b border-gray-200 sticky top-[72px] z-40 shadow-sm">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex overflow-x-auto py-4 space-x-8 no-scrollbar justify-center">
            <a href="#residences" className="text-gray-600 hover:text-gray-900 font-medium uppercase tracking-wider text-sm whitespace-nowrap border-b-2 border-transparent hover:border-gray-900 pb-1 transition-all">Residences</a>
            <a href="#homespaces" className="text-gray-600 hover:text-gray-900 font-medium uppercase tracking-wider text-sm whitespace-nowrap border-b-2 border-transparent hover:border-gray-900 pb-1 transition-all">Home Spaces</a>
          </div>
        </div>
      </div>

      {/* Residences Section */}
      <section id="residences" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Residences (Residenciais)</h2>
            <div className="w-16 h-1 bg-gray-900 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Apartamentos de alto padrão com plantas generosas, varanda gourmet integrada e acabamentos premium. Ideal para famílias que buscam espaço e sofisticação.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {/* Planta 171m2 */}
            <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" alt="Residences 171m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-serif font-bold text-gray-900">171m²</h3>
                  <span className="bg-gray-900 text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">3 ou 4 Suítes</span>
                </div>
                <p className="text-gray-600 mb-6 text-sm">Living ampliado integrado ao terraço gourmet. Suíte master com closet espaçoso.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-sm flex items-center">
                  Solicitar Planta <ArrowRight className="ml-1" size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Planta 200m2 */}
            <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" alt="Residences 200m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-serif font-bold text-gray-900">200m²</h3>
                  <span className="bg-gray-900 text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">4 Suítes</span>
                </div>
                <p className="text-gray-600 mb-6 text-sm">Planta inteligente com hall privativo, dependência completa e varanda panorâmica.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-sm flex items-center">
                  Solicitar Planta <ArrowRight className="ml-1" size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Planta 250m2 */}
            <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Residences 250m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-serif font-bold text-gray-900">250m²</h3>
                  <span className="bg-gray-900 text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">4 Suítes</span>
                </div>
                <p className="text-gray-600 mb-6 text-sm">Espaços integrados, sala de jantar separada e suíte master com banheiros Sr. e Sra.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-sm flex items-center">
                  Solicitar Planta <ArrowRight className="ml-1" size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Planta 280m2 */}
            <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80" alt="Residences 280m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-serif font-bold text-gray-900">280m²</h3>
                  <span className="bg-gray-900 text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">4 Suítes</span>
                </div>
                <p className="text-gray-600 mb-6 text-sm">Living monumental, adega, terraço em "L" e acabamentos de altíssimo padrão.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-sm flex items-center">
                  Solicitar Planta <ArrowRight className="ml-1" size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Planta 315m2 */}
            <motion.div variants={itemVariants} className="bg-gray-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" alt="Residences 315m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-serif font-bold text-gray-900">315m²</h3>
                  <span className="bg-gray-900 text-white px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider">Penthouse</span>
                </div>
                <p className="text-gray-600 mb-6 text-sm">A exclusividade de uma mansão suspensa. Pé-direito duplo e piscina privativa opcional.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-sm flex items-center">
                  Solicitar Planta <ArrowRight className="ml-1" size={16} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Home Spaces Section */}
      <section id="homespaces" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Home Spaces (Studios para Investimento)</h2>
            <div className="w-16 h-1 bg-gray-900 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Projetos otimizados para investidores ou para quem busca praticidade sem abrir mão do luxo e da infraestrutura de um Urban Resort.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {/* Studio 24m2 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" alt="Studio 24m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-serif font-bold text-gray-900">24m²</h3>
                  <span className="bg-gray-900 text-white px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider">Studio</span>
                </div>
                <p className="text-gray-600 mb-4 text-xs">Ambiente integrado, perfeito para rentabilidade via locação short-stay.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-xs flex items-center">
                  Ver Condições <ArrowRight className="ml-1" size={14} />
                </Link>
              </div>
            </motion.div>

            {/* Studio 32m2 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=800&q=80" alt="Studio 32m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-serif font-bold text-gray-900">32m²</h3>
                  <span className="bg-gray-900 text-white px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider">Studio</span>
                </div>
                <p className="text-gray-600 mb-4 text-xs">Mais espaço e conforto, com varanda integrada e infraestrutura completa.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-xs flex items-center">
                  Ver Condições <ArrowRight className="ml-1" size={14} />
                </Link>
              </div>
            </motion.div>

            {/* Smart 43m2 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80" alt="Studio 43m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-serif font-bold text-gray-900">43m²</h3>
                  <span className="bg-gray-900 text-white px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider">1 Dorm</span>
                </div>
                <p className="text-gray-600 mb-4 text-xs">Planta inteligente com 1 dormitório separado e varanda espaçosa.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-xs flex items-center">
                  Ver Condições <ArrowRight className="ml-1" size={14} />
                </Link>
              </div>
            </motion.div>

            {/* Smart 60m2 */}
            <motion.div variants={itemVariants} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1502672260266-1c1e5250ce07?auto=format&fit=crop&w=800&q=80" alt="Studio 60m²" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-serif font-bold text-gray-900">60m²</h3>
                  <span className="bg-gray-900 text-white px-2 py-1 rounded-sm text-[10px] font-bold uppercase tracking-wider">2 Dorms</span>
                </div>
                <p className="text-gray-600 mb-4 text-xs">O equilíbrio perfeito entre espaço privativo e aproveitamento das áreas comuns.</p>
                <Link to="/contato" className="text-gray-900 font-bold hover:text-gray-600 transition-colors uppercase tracking-wider text-xs flex items-center">
                  Ver Condições <ArrowRight className="ml-1" size={14} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h3 className="text-2xl font-serif text-white mb-4 tracking-wider">GRAN DIÁLOGO</h3>
          <p className="text-sm mb-8 max-w-md mx-auto">O novo marco de luxo e sofisticação no coração da Mooca. Um projeto sem precedentes.</p>
          <div className="flex justify-center space-x-6 text-sm uppercase tracking-wider font-semibold">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/diferenciais" className="hover:text-white transition-colors">Diferenciais</Link>
            <Link to="/contato" className="hover:text-white transition-colors">Contato</Link>
          </div>
          <div className="text-xs border-t border-gray-800 pt-8 mt-8">
            <p>&copy; 2024 Gran Diálogo Parque da Mooca. Todos os direitos reservados. Imagens meramente ilustrativas.</p>
          </div>
        </div>
      </footer>
    </motion.div>
  );
}
