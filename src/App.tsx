import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Map as MapIcon, 
  Smartphone, 
  Settings, 
  Menu, 
  X,
  Bell,
  Navigation2,
  Users,
  AlertTriangle,
  Zap,
  TrendingDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Toaster } from 'sonner';
import FanView from './components/FanApp/FanView';
import OpsDashboard from './components/OpsDashboard/OpsDashboard';

export default function App() {
  const [view, setView] = useState<'fan' | 'ops'>('ops');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans antialiased text-foreground">
      <Toaster position="top-right" expand={true} richColors />
      {/* Top Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <Navigation2 className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">VenuePulse</span>
              <Badge variant="outline" className="ml-2 font-mono text-[10px] uppercase tracking-wider opacity-60">
                v1.0.0-beta
              </Badge>
            </div>
          </div>

          <div className="hidden items-center gap-6 md:flex">
            <nav className="flex items-center gap-1 font-medium">
              <Button 
                variant={view === 'fan' ? 'secondary' : 'ghost'} 
                onClick={() => setView('fan')}
                className="gap-2"
              >
                <Smartphone className="h-4 w-4" />
                Fan App
              </Button>
              <Button 
                variant={view === 'ops' ? 'secondary' : 'ghost'} 
                onClick={() => setView('ops')}
                className="gap-2"
              >
                <BarChart3 className="h-4 w-4" />
                Ops Dashboard
              </Button>
            </nav>
            <div className="h-6 w-[1px] bg-border" />
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-red-500" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <AnimatePresence mode="wait">
          {view === 'fan' ? (
            <motion.div
              key="fan-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <FanView />
            </motion.div>
          ) : (
            <motion.div
              key="ops-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <OpsDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 z-50 w-[80%] bg-card p-6 shadow-2xl border-l border-border md:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xl font-bold">VenuePulse</span>
                <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                  <X />
                </Button>
              </div>
              <div className="flex flex-col gap-4">
                <Button 
                  variant={view === 'fan' ? 'secondary' : 'ghost'} 
                  onClick={() => { setView('fan'); setSidebarOpen(false); }}
                  className="w-full justify-start gap-3 py-6"
                >
                  <Smartphone className="h-5 w-5" />
                  Fan Experience
                </Button>
                <Button 
                  variant={view === 'ops' ? 'secondary' : 'ghost'} 
                  onClick={() => { setView('ops'); setSidebarOpen(false); }}
                  className="w-full justify-start gap-3 py-6"
                >
                  <BarChart3 className="h-5 w-5" />
                  Ops Dashboard
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
