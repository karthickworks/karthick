import React from 'react';
import { motion } from 'framer-motion';
import { 
  WifiOff, AlertTriangle, AlertCircle, XOctagon, RefreshCw 
} from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  const getIcon = () => {
    const msg = message.toLowerCase();
    if (msg.includes('internet') || msg.includes('network') || msg.includes('offline')) {
      return <WifiOff className="w-12 h-12 text-blue-500 dark:text-blue-400" />;
    }
    if (msg.includes('not found') || msg.includes('spelling') || msg.includes('city')) {
      return <AlertTriangle className="w-12 h-12 text-amber-500 dark:text-amber-400" />;
    }
    if (msg.includes('key') || msg.includes('credentials') || msg.includes('unauthorized')) {
      return <XOctagon className="w-12 h-12 text-rose-500 dark:text-rose-400" />;
    }
    return <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400" />;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="glass-panel p-8 md:p-12 text-center max-w-xl mx-auto flex flex-col items-center justify-center space-y-6 shadow-xl border border-red-200/20 dark:border-red-500/10"
    >
      <div className="p-4 bg-slate-100/80 dark:bg-slate-800/50 rounded-full shadow-inner">
        {getIcon()}
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100">
          Something went wrong
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
          {message}
        </p>
      </div>

      {onRetry && (
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onRetry}
          className="glass-button-primary flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </motion.button>
      )}
    </motion.div>
  );
};
