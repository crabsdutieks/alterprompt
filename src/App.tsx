import { useState } from 'react';
import { Header } from './components/layout/Header';
import { Hero } from './components/layout/Hero';
import { Footer } from './components/layout/Footer';
import { CreatePrompts } from './components/features/CreatePrompts';
import { ImprovePrompt } from './components/features/ImprovePrompt';
import { Library } from './components/features/Library';
import { Tutorials } from './components/features/Tutorials';
import { Toast } from './components/ui/Toast';

type Tab = 'create' | 'improve' | 'library' | 'tutorials';

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'info';
  id: number;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('create');
  const [showHero, setShowHero] = useState(true);
  const [toasts, setToasts] = useState<ToastState[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { message, type, id }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setShowHero(false);
  };

  const handleNewPrompt = () => {
    setActiveTab('create');
    setShowHero(false);
  };

  const handleStartCreating = () => {
    setActiveTab('create');
    setShowHero(false);
  };

  const handleImproveExisting = () => {
    setActiveTab('improve');
    setShowHero(false);
  };

  const handleLearnMore = () => {
    setActiveTab('tutorials');
    setShowHero(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Enhanced Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(139,92,246,0.05),transparent_50%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(168,85,247,0.05),transparent_50%)]" />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative">
        <Header 
          activeTab={activeTab}
          onTabChange={handleTabChange}
          onNewPrompt={handleNewPrompt}
        />

        <main className="min-h-[calc(100vh-4rem)]">
          {showHero ? (
            <Hero 
              onStartCreating={handleStartCreating}
              onImproveExisting={handleImproveExisting}
              onLearnMore={handleLearnMore}
            />
          ) : (
            <>
              {activeTab === 'create' && <CreatePrompts onShowToast={showToast} />}
              {activeTab === 'improve' && <ImprovePrompt onShowToast={showToast} />}
              {activeTab === 'library' && <Library onShowToast={showToast} />}
              {activeTab === 'tutorials' && <Tutorials onShowToast={showToast} />}
            </>
          )}
        </main>

        <Footer />
      </div>

      {/* Toasts */}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
}
