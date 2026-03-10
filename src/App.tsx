import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Github, Linkedin, Mail, ArrowRight, ExternalLink, Code2, Layout, Smartphone, Instagram, MessageCircle, Terminal, User, Target, Zap, Heart, Rocket, Globe, Menu, X, Gamepad2, Download, Send, Loader2, CheckCircle } from 'lucide-react';
import SOSGame from './components/SOSGame';
import ProjectModal from './components/ProjectModal';
import { playClickSound, playMenuOpenSound, playMenuCloseSound } from './utils/audio';

const codeSnippet = `import torch
import torch.nn as nn
import torch.optim as optim

class VisionTransformer(nn.Module):
    def __init__(self, num_classes=1000):
        super().__init__()
        self.patch_embed = PatchEmbedding()
        self.transformer = TransformerEncoder()
        self.head = nn.Linear(768, num_classes)

    def forward(self, x):
        x = self.patch_embed(x)
        x = self.transformer(x)
        return self.head(x[:, 0])

# Initialize model & optimizer
model = VisionTransformer().cuda()
optimizer = optim.AdamW(model.parameters(), lr=3e-4)

print("🚀 AI Model ready for training on GPU...")
# Training loop starting...`;

function TerminalWindow() {
  const [text, setText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(codeSnippet.slice(0, i));
      i++;
      if (i > codeSnippet.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 25);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto rounded-2xl bg-[#0d1117]/90 backdrop-blur-xl border border-white/10 overflow-hidden shadow-2xl">
      <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/5">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto flex items-center gap-2 text-xs font-mono text-slate-400">
          <Terminal className="w-3 h-3" />
          <span>train_model.py</span>
        </div>
      </div>
      <div className="p-6 overflow-x-auto text-sm font-mono leading-relaxed">
        <pre className="text-slate-300">
          <code>
            {text.split('\n').map((line, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell text-right pr-6 text-slate-600 select-none">{idx + 1}</span>
                <span className="table-cell whitespace-pre">
                  {line}
                  {isTyping && idx === text.split('\n').length - 1 && (
                    <span className="inline-block w-2 h-4 ml-1 align-middle bg-purple-400 animate-pulse" />
                  )}
                </span>
              </div>
            ))}
            {!isTyping && (
              <div className="table-row">
                <span className="table-cell text-right pr-6 text-slate-600 select-none">{text.split('\n').length + 1}</span>
                <span className="table-cell whitespace-pre">
                  <span className="inline-block w-2 h-4 ml-1 align-middle bg-purple-400 animate-pulse" />
                </span>
              </div>
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [activeFilter, setActiveFilter] = useState('Semua');
  
  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const skills = [
    "Python", "TensorFlow", "PyTorch", "React", "TypeScript", "Machine Learning", "NLP", "Computer Vision"
  ];

  const projects = [
    {
      title: "Sistem Visi AI",
      category: "AI/ML",
      description: "Deteksi dan klasifikasi objek secara real-time menggunakan model PyTorch kustom.",
      longDescription: "Proyek ini berfokus pada pengembangan model computer vision yang sangat efisien untuk mendeteksi objek secara real-time. Menggunakan arsitektur YOLOv8 yang dioptimalkan dengan PyTorch, sistem ini mampu memproses video dengan kecepatan 60 FPS pada perangkat keras standar. Sangat cocok untuk aplikasi pengawasan keamanan dan analitik ritel.",
      tags: ["Python", "PyTorch", "OpenCV", "YOLOv8"],
      icon: <Layout className="w-6 h-6 text-purple-400" />,
      githubUrl: "https://github.com",
      liveUrl: "https://example.com"
    },
    {
      title: "Chatbot NLP",
      category: "AI/ML",
      description: "Agen percakapan cerdas yang didukung oleh Large Language Models (LLM).",
      longDescription: "Membangun asisten virtual cerdas yang tidak hanya menjawab pertanyaan, tetapi juga memahami konteks percakapan sebelumnya. Dibangun menggunakan LangChain untuk orkestrasi LLM dan FastAPI untuk backend yang sangat cepat. Sistem ini juga terintegrasi dengan database vektor (Pinecone) untuk Retrieval-Augmented Generation (RAG).",
      tags: ["LLM", "LangChain", "FastAPI", "Pinecone"],
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      githubUrl: "https://github.com"
    },
    {
      title: "Analitik Prediktif",
      category: "Data Science",
      description: "Model peramalan deret waktu untuk tren pasar keuangan.",
      longDescription: "Aplikasi web full-stack yang menampilkan dasbor interaktif untuk memprediksi tren pasar saham. Menggunakan model LSTM (Long Short-Term Memory) yang dilatih dengan TensorFlow untuk menganalisis data historis dan memberikan prediksi harga di masa depan dengan tingkat akurasi yang kompetitif.",
      tags: ["TensorFlow", "Pandas", "Scikit-Learn", "React"],
      icon: <Smartphone className="w-6 h-6 text-pink-400" />,
      liveUrl: "https://example.com"
    }
  ];

  const categories = ["Semua", "AI/ML", "Web Dev", "Data Science"];
  const filteredProjects = activeFilter === 'Semua' ? projects : projects.filter(p => p.category === activeFilter);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playClickSound();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setToastMessage('Pesan berhasil dikirim! Saya akan segera membalasnya.');
      setContactForm({ name: '', email: '', message: '' });
      
      // Hide toast after 3 seconds
      setTimeout(() => setToastMessage(''), 3000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-purple-500/30 overflow-hidden relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Background Gradients (Animated) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2], x: [0, 30, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-600/20 blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2], x: [0, -40, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-600/20 blur-[120px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2], x: [0, 20, 0], y: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[40%] left-[60%] w-[30vw] h-[30vw] rounded-full bg-pink-600/20 blur-[100px]" 
        />
      </div>

      {/* Sticky Navigation Pill */}
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
          className="pointer-events-auto flex items-center gap-2 px-2 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg"
        >
          <button 
            onClick={() => playClickSound()}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Globe className="w-5 h-5" />
          </button>
          <div className="w-[1px] h-6 bg-white/10 mx-1" />
          <button 
            onClick={() => playClickSound()}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <User className="w-5 h-5" />
          </button>
          <div className="w-[1px] h-6 bg-white/10 mx-1" />
          <button 
            onClick={() => {
              playMenuOpenSound();
              setIsMenuOpen(true);
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </motion.div>
      </div>

      {/* Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-slate-950/90 backdrop-blur-2xl border-l border-white/10 z-[70] p-8 flex flex-col"
            >
              <div className="flex justify-end mb-12">
                <button 
                  onClick={() => {
                    playMenuCloseSound();
                    setIsMenuOpen(false);
                  }} 
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex flex-col gap-6">
                <a href="#home" onClick={() => { playClickSound(); setIsMenuOpen(false); }} className="text-2xl font-semibold text-slate-300 hover:text-white transition-colors">Beranda</a>
                <a href="#about" onClick={() => { playClickSound(); setIsMenuOpen(false); }} className="text-2xl font-semibold text-slate-300 hover:text-white transition-colors">Tentang Saya</a>
                <a href="#philosophy" onClick={() => { playClickSound(); setIsMenuOpen(false); }} className="text-2xl font-semibold text-slate-300 hover:text-white transition-colors">Filosofi</a>
                <a href="#projects" onClick={() => { playClickSound(); setIsMenuOpen(false); }} className="text-2xl font-semibold text-slate-300 hover:text-white transition-colors">Proyek</a>
                <a href="#contact" onClick={() => { playClickSound(); setIsMenuOpen(false); }} className="text-2xl font-semibold text-slate-300 hover:text-white transition-colors">Kontak</a>
                <div className="w-full h-[1px] bg-white/10 my-2" />
                <button 
                  onClick={() => {
                    playMenuCloseSound();
                    setIsMenuOpen(false);
                    setTimeout(() => setIsGameOpen(true), 300);
                  }} 
                  className="flex items-center gap-3 text-xl font-semibold text-purple-400 hover:text-purple-300 transition-colors text-left"
                >
                  <Gamepad2 className="w-6 h-6" />
                  Main Mini Game (SOS)
                </button>
              </nav>
              
              <div className="mt-auto pt-8 border-t border-white/10">
                <p className="text-sm text-slate-500 mb-4">Temukan di</p>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/yunzzhiiii?igsh=MXczZXI3eW1nbHdmMQ==" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
                  <a href="https://www.linkedin.com/in/m-fariz-alfauzi-19b2833b1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
                  <a href="https://github.com/qwennnzim-del" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-24 pt-32 md:pt-40">
        {/* Header / Nav (Removed since we have sticky nav, or keep as title) */}
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-center mb-16 md:mb-24"
        >
          <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
            Portofolio.
          </div>
          <div className="flex gap-4">
            <a href="#contact" className="px-5 py-2 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 transition-all text-sm font-medium flex items-center gap-2">
              Hubungi
            </a>
          </div>
        </motion.nav>

        {/* Hero Section with ID Card */}
        <motion.section 
          id="home"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-32 flex flex-col lg:flex-row items-center justify-between gap-16"
        >
          <div className="flex-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium tracking-wide uppercase text-slate-300">Terbuka untuk peluang baru</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Salam kenal, <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
                M Fariz Alfauzi
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              Menciptakan pengalaman digital cerdas yang memadukan AI mutakhir dengan rekayasa perangkat lunak yang tangguh. Berfokus pada Machine Learning, NLP, dan teknologi web modern.
            </p>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects"
                onClick={() => playClickSound()}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.4)] transition-all flex items-center gap-2"
              >
                Lihat Karya <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); playClickSound(); setToastMessage('CV sedang diunduh...'); setTimeout(() => setToastMessage(''), 3000); }}
                className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white font-semibold transition-all border border-white/10 flex items-center gap-2"
              >
                <Download className="w-5 h-5" /> Unduh CV
              </a>
            </div>
          </div>

          {/* Interactive ID Card */}
          <motion.div 
            whileHover={{ scale: 1.02, rotateY: -5, rotateX: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="w-full max-w-md relative group"
            style={{ perspective: 1000 }}
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
            
            {/* Card Content */}
            <div className="relative bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] p-8 shadow-2xl overflow-hidden">
              {/* Glass Reflection */}
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent opacity-50 pointer-events-none" />
              
              {/* Card Header */}
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div>
                  <div className="text-xs font-mono text-slate-400 mb-1">ID // 001</div>
                  <div className="text-sm font-semibold tracking-widest uppercase text-slate-300">Kartu Akses</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center shadow-lg">
                  <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 font-bold text-sm">FA</span>
                  </div>
                </div>
              </div>

              {/* Profile Info */}
              <div className="flex gap-6 items-center mb-8 relative z-10">
                <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-white/20 relative shadow-xl group-hover:border-purple-400/50 transition-colors duration-300">
                  <img 
                    src="https://picsum.photos/seed/fariz/200/200" 
                    alt="M Fariz Alfauzi"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">M Fariz Alfauzi</h2>
                  <p className="text-purple-400 font-medium mb-4 text-sm uppercase tracking-wider">AI Engineer</p>
                  <div className="flex gap-3">
                    <a href="https://www.instagram.com/yunzzhiiii?igsh=MXczZXI3eW1nbHdmMQ==" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 hover:text-white hover:scale-110 transition-all text-slate-300 shadow-lg">
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a href="https://github.com/qwennnzim-del" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-slate-700 hover:text-white hover:scale-110 transition-all text-slate-300 shadow-lg">
                      <Github className="w-4 h-4" />
                    </a>
                    <a href="https://www.linkedin.com/in/m-fariz-alfauzi-19b2833b1?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-500 hover:text-white hover:scale-110 transition-all text-slate-300 shadow-lg">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Barcode */}
              <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-[3px] h-12 opacity-80 flex-1">
                    {[...Array(35)].map((_, i) => {
                      // Generate deterministic-looking random widths for the barcode
                      const width = [1, 2, 3, 1, 4, 2, 1, 3][i % 8] + (i % 3 === 0 ? 1 : 0);
                      const opacity = 0.5 + ((i * 17) % 50) / 100;
                      return (
                        <div 
                          key={i} 
                          className="h-full bg-white rounded-sm" 
                          style={{ 
                            width: `${width}px`,
                            opacity: opacity
                          }} 
                        />
                      );
                    })}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 rotate-90 origin-right translate-x-2 tracking-widest">
                    AUTH-992
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* About Me Section */}
        <motion.section 
          id="about"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-pink-500/50" />
                Tentang
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Berdedikasi untuk mengubah data kompleks menjadi wawasan yang dapat ditindaklanjuti. Berawal dari rasa penasaran tentang bagaimana mesin belajar, hingga akhirnya berkembang menjadi perjalanan panjang dalam membangun sistem AI yang tangguh.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Peran</div>
                    <div className="font-semibold text-slate-200">AI Engineer</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-slate-400">Fokus</div>
                    <div className="font-semibold text-slate-200">Machine Learning & NLP</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Latar Belakang Profesional
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Berbekal fondasi kuat di bidang ilmu komputer dan matematika, keahlian utama mencakup pengembangan pipeline machine learning secara menyeluruh. Mulai dari prapemrosesan data, pelatihan model, hingga penerapan API inferensi yang skalabel menggunakan Python, PyTorch, dan teknologi cloud. Berbagai proyek di bidang computer vision dan natural language processing telah berhasil diselesaikan untuk berbagai industri.
                </p>
              </div>
              
              <div className="p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-400" />
                  Ketertarikan
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Sangat tertarik dengan titik temu antara kecerdasan buatan dan desain yang berpusat pada manusia. Mengeksplorasi arsitektur mutakhir seperti Transformers dan LLM, serta menemukan cara inovatif untuk menerapkannya dalam memecahkan masalah dunia nyata, selalu menjadi hal yang menyenangkan. Menulis kode bukan sekadar merangkai logika, melainkan merancang solusi cerdas yang memberikan dampak nyata.
                </p>
              </div>

              <div className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-blue-400" />
                  Visi ke Depan
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  Mendorong inisiatif AI yang menembus batas kemungkinan. Berkontribusi secara signifikan pada komunitas AI open-source, berbagi pengetahuan dengan talenta baru, serta membangun produk AI yang skalabel dan etis untuk memberdayakan pengguna dan mendorong kemajuan teknologi. Terus belajar dan beradaptasi untuk selalu berada di garis depan inovasi AI.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Terminal Section */}
        <motion.section 
          id="philosophy"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32 flex flex-col lg:flex-row items-center gap-12"
        >
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-cyan-500/50" />
              Filosofi Rekayasa
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              Menulis kode yang bersih, skalabel, dan efisien adalah sebuah prinsip. Baik dalam merancang jaringan saraf tiruan yang kompleks maupun membangun sistem backend yang tangguh, fokus utamanya selalu pada performa dan kemudahan pemeliharaan.
            </p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                Pipeline Machine Learning yang Optimal
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Arsitektur API yang Skalabel
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-pink-500" />
                Basis Kode yang Bersih & Mudah Dipelihara
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full">
            <TerminalWindow />
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-purple-500/50" />
            Teknologi & Alat
          </h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-slate-300 hover:bg-white/10 hover:border-purple-500/30 transition-colors cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Projects Section */}
        <motion.section 
          id="projects"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-32"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <h2 className="text-2xl font-semibold flex items-center gap-3">
              <span className="w-8 h-[1px] bg-blue-500/50" />
              Proyek Pilihan
            </h2>
            
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button 
                  key={cat} 
                  onClick={() => { playClickSound(); setActiveFilter(cat); }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeFilter === cat 
                      ? 'bg-purple-500 text-white shadow-[0_0_20px_-5px_rgba(168,85,247,0.5)]' 
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => { playClickSound(); setSelectedProject(project); }}
                  className="group relative p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 flex flex-col h-full cursor-pointer"
                >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-300">
                  {project.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-100">{project.title}</h3>
                <p className="text-slate-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-white/10 hover:bg-white/20">
                  <ExternalLink className="w-4 h-4 text-white" />
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Contact CTA */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          id="contact"
          className="relative rounded-[2.5rem] p-8 md:p-16 overflow-hidden text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-white/10" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Mari ciptakan sesuatu yang luar biasa bersama.</h2>
            <p className="text-slate-300 mb-10 text-lg">
              Saat ini terbuka untuk peluang baru dan proyek lepas. Jika ada pertanyaan atau sekadar ingin menyapa, jangan ragu untuk menghubungi!
            </p>
            
            <form onSubmit={handleContactSubmit} className="max-w-md mx-auto space-y-4 text-left">
              <div>
                <input 
                  type="text" 
                  placeholder="Nama Anda" 
                  required 
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all" 
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Email Anda" 
                  required 
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all" 
                />
              </div>
              <div>
                <textarea 
                  placeholder="Pesan Anda" 
                  required 
                  rows={4} 
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 focus:bg-white/10 transition-all resize-none" 
                />
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full px-8 py-4 rounded-xl bg-white text-slate-950 font-bold hover:bg-slate-200 transition-colors flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="mt-24 text-center text-slate-500 text-sm pb-8">
          <p>© {new Date().getFullYear()} M Fariz Alfauzi</p>
        </footer>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isGameOpen && <SOSGame onClose={() => setIsGameOpen(false)} />}
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[200] flex items-center gap-3 px-6 py-4 rounded-2xl bg-slate-800 border border-white/10 shadow-2xl text-white font-medium"
          >
            <CheckCircle className="w-5 h-5 text-green-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
