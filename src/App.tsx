import React, { useState } from 'react';
import { ArrowRight, BarChart2, BookOpen, CheckCircle, DollarSign, LineChart, PieChart, Shield, Star, TrendingUp, Wallet, Clock, Send } from 'lucide-react';

function App() {
  const [email, setEmail] = useState('');
  const [inscrito, setInscrito] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInscrito(true);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f')] bg-cover bg-center opacity-10"></div>
        </div>
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-8">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-medium">93% dos alunos aumentaram sua renda em 6 meses</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Domine suas Finanças<br />e Construa seu Patrimônio
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/80 max-w-3xl mx-auto">
            Aprenda investimentos, gestão financeira e construção de riqueza com os melhores especialistas do mercado
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12">
            <a
              href="#matricula"
              className="inline-flex items-center px-8 py-4 bg-green-500 text-black rounded-full text-lg font-semibold hover:bg-green-400 transition-colors"
            >
              Começar Agora
              <ArrowRight className="ml-2" />
            </a>
            <div className="flex items-center gap-2 text-white/80">
              <Star className="w-5 h-5 text-yellow-400" />
              <span>4.9/5 de avaliação média</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2 text-green-400">50+</h3>
              <p className="text-white/80">Aulas Práticas</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2 text-green-400">12</h3>
              <p className="text-white/80">Módulos Completos</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2 text-green-400">5k+</h3>
              <p className="text-white/80">Alunos Ativos</p>
            </div>
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-2 text-green-400">100%</h3>
              <p className="text-white/80">Garantia de Satisfação</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-green-600 font-medium mb-4">METODOLOGIA EXCLUSIVA</h4>
            <h2 className="text-4xl font-bold mb-4 text-black">O que você vai aprender</h2>
            <p className="text-xl text-black/70 max-w-2xl mx-auto">
              Um programa completo que vai te ensinar desde o básico até estratégias avançadas de investimento
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-black text-white hover:scale-105 transition-transform">
              <Wallet className="w-12 h-12 mb-6 text-green-400" />
              <h3 className="text-2xl font-bold mb-4">Gestão Financeira</h3>
              <p className="text-white/70">Aprenda a organizar suas finanças, criar orçamentos eficientes e eliminar dívidas</p>
            </div>
            <div className="p-8 rounded-2xl bg-black text-white hover:scale-105 transition-transform">
              <LineChart className="w-12 h-12 mb-6 text-green-400" />
              <h3 className="text-2xl font-bold mb-4">Análise de Mercado</h3>
              <p className="text-white/70">Domine as técnicas de análise fundamentalista e técnica para tomar melhores decisões</p>
            </div>
            <div className="p-8 rounded-2xl bg-black text-white hover:scale-105 transition-transform">
              <PieChart className="w-12 h-12 mb-6 text-green-400" />
              <h3 className="text-2xl font-bold mb-4">Diversificação</h3>
              <p className="text-white/70">Construa um portfólio diversificado e aprenda a gerenciar riscos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h4 className="text-green-400 font-medium mb-4">GRADE CURRICULAR</h4>
            <h2 className="text-4xl font-bold mb-4">Conteúdo do Curso</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Fundamentos Financeiros</h3>
                  <p className="text-white/70">Conceitos básicos, planejamento e educação financeira</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Investimentos</h3>
                  <p className="text-white/70">Renda fixa, variável e análise de investimentos</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Gestão de Riscos</h3>
                  <p className="text-white/70">Estratégias de proteção e diversificação</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-black font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Construção de Patrimônio</h3>
                  <p className="text-white/70">Estratégias avançadas e planejamento de longo prazo</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Benefícios Inclusos:</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Planilhas exclusivas de controle financeiro</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Simulador de investimentos</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Mentoria individual mensal</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Comunidade VIP no Discord</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Certificado de conclusão</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Acesso vitalício ao conteúdo</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                  <span>Atualizações gratuitas</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="matricula" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full mb-8">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-medium">Matrículas abertas por tempo limitado</span>
          </div>
          <h2 className="text-4xl font-bold mb-6 text-black">Invista no Seu Futuro</h2>
          <p className="text-xl mb-8 text-black/70">
            Transforme sua vida financeira com o melhor curso do mercado
          </p>
          <div className="bg-black text-white p-8 rounded-2xl mb-8">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-4xl font-bold">12x</span>
              <div className="text-left">
                <span className="block text-4xl font-bold">R$ 197,00</span>
                <span className="text-white/60">ou R$ 1.997 à vista</span>
              </div>
            </div>
            <ul className="text-left mb-8 space-y-3">
              <li className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span>7 dias de garantia incondicional</span>
              </li>
              <li className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-green-400" />
                <span>Acesso imediato a todo conteúdo</span>
              </li>
              <li className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-green-400" />
                <span>+50 horas de conteúdo em vídeo</span>
              </li>
              <li className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-400" />
                <span>Mentoria individual mensal</span>
              </li>
            </ul>
            <button className="w-full bg-green-500 text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-400 transition-colors">
              Garantir Minha Vaga
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 bg-black">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h4 className="text-green-400 font-medium mb-4">NEWSLETTER</h4>
            <h2 className="text-3xl font-bold mb-4 text-white">Receba Conteúdo Gratuito</h2>
            <p className="text-white/70">
              Inscreva-se para receber dicas de investimentos e educação financeira
            </p>
          </div>
          {inscrito ? (
            <p className="bg-white text-black px-6 py-4 rounded-full font-semibold" role="status">
              Inscrição recebida! Fique de olho no seu e-mail.
            </p>
          ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor e-mail"
                className="w-full px-6 py-4 rounded-full bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-green-500"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-green-500 text-black p-3 rounded-full hover:bg-green-400 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;