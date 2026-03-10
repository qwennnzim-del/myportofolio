import { motion } from 'motion/react';
import { X, ExternalLink, Github } from 'lucide-react';
import { playClickSound } from '../utils/audio';

interface Project {
  title: string;
  description: string;
  tags: string[];
  icon: any;
  longDescription?: string;
  githubUrl?: string;
  liveUrl?: string;
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => { playClickSound(); onClose(); }}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-white/10 rounded-3xl shadow-2xl flex flex-col"
      >
        <div className="sticky top-0 right-0 flex justify-end p-4 z-10">
          <button 
            onClick={() => { playClickSound(); onClose(); }}
            className="w-10 h-10 rounded-full bg-slate-800/80 backdrop-blur-md flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors border border-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pb-8 sm:px-10 sm:pb-10 -mt-6">
          <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/10">
            {project.icon}
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{project.title}</h2>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="px-3 py-1 text-sm font-medium rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p className="text-lg text-slate-200">{project.description}</p>
            
            {project.longDescription && (
              <div className="pt-4 border-t border-white/10">
                <h3 className="text-xl font-semibold text-white mb-3">Tentang Proyek</h3>
                <p>{project.longDescription}</p>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a 
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-500 text-white font-medium hover:bg-purple-600 transition-colors"
              >
                <ExternalLink className="w-5 h-5" />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a 
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClickSound()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors border border-white/5"
              >
                <Github className="w-5 h-5" />
                Source Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
