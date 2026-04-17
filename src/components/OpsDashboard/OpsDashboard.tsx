import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { 
  Users, 
  Map as MapIcon, 
  AlertTriangle, 
  Zap, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  Activity,
  Box,
  Brain
} from 'lucide-react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { mockVenueData } from '@/lib/data';

const data = [
  { time: '12:00', fans: 4500, congestion: 30 },
  { time: '13:00', fans: 8200, congestion: 55 },
  { time: '14:00', fans: 12500, congestion: 80 },
  { time: '15:00', fans: 14200, congestion: 92 },
  { time: '16:00', fans: 11000, congestion: 65 },
  { time: '17:00', fans: 9500, congestion: 45 },
];

const agentStatus = [
  { name: 'CrowdFlow AI', status: 'Optimal', load: 42, lastAction: 'Rerouted West Gate' },
  { name: 'Reward Engine', status: 'Active', load: 28, lastAction: 'Issued 1.2k vouchers' },
  { name: 'Personalization AI', status: 'Scaling', load: 85, lastAction: 'Pushing F&B offers' },
  { name: 'Incident Monitor', status: 'Optimal', load: 12, lastAction: 'No events detected' },
];

export default function OpsDashboard() {
  const [liveData, setLiveData] = useState(mockVenueData);
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);
  const warnedZones = useRef<Set<string>>(new Set());
  const alertCount = liveData.filter(h => h.congestion > 80).length;

  const activeZone = selectedZoneId ? liveData.find(z => z.id === selectedZoneId) : null;

  // Simulate real-time data fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData(prev => prev.map(zone => {
        // Randomly fluctuate congestion by -2% to +2%
        const fluctuation = Math.floor(Math.random() * 5) - 2;
        const newCongestion = Math.min(100, Math.max(0, zone.congestion + fluctuation));
        // Keep fan count in sync with congestion: Fans = (Congestion / 100) * Capacity
        const newFans = Math.round((newCongestion / 100) * zone.capacity);
        return { ...zone, congestion: newCongestion, currentFans: newFans };
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Monitor for alerts
  useEffect(() => {
    liveData.forEach(zone => {
      if (zone.congestion >= 85) {
        if (!warnedZones.current.has(zone.id)) {
          toast.error(`Critical Congestion: ${zone.name}`, {
            description: `${zone.name} has reached ${zone.congestion}% capacity. Deploying routing agents.`,
            icon: <AlertTriangle className="h-4 w-4" />,
            duration: 8000,
          });
          warnedZones.current.add(zone.id);
        }
      } else if (zone.congestion < 80) {
        // Reset warning if it clears significantly
        warnedZones.current.delete(zone.id);
      }
    });
  }, [liveData]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Metrics Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard 
          title="Total Fans" 
          value="24,512" 
          change="+12.5%" 
          trend="up" 
          icon={<Users className="h-6 w-6" />} 
          subtitle="92% Venue Capacity"
        />
        <MetricCard 
          title="Avg. Congestion" 
          value={`${Math.round(liveData.reduce((acc, z) => acc + z.congestion, 0) / liveData.length)}%`} 
          change="+4.2%" 
          trend="up" 
          icon={<Activity className="h-6 w-6" />} 
          subtitle="Live telemetry aggregate"
        />
        <MetricCard 
          title="Loyalty Uplift" 
          value="$14.2k" 
          change="+24%" 
          trend="up" 
          icon={<Zap className="h-6 w-6" />} 
          subtitle="Reward Redemption Rate: 18%"
        />
        <MetricCard 
          title="Active Alerts" 
          value={alertCount.toString()} 
          change={alertCount > 2 ? "+15%" : "-30%"} 
          trend={alertCount > 2 ? "up" : "down"} 
          icon={<AlertTriangle className="h-6 w-6" />} 
          subtitle={alertCount > 0 ? `Urgent action in ${alertCount} zones` : "All systems nominal"}
        />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Main Chart */}
        <Card className="border-none shadow-sm lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <div>
              <CardTitle className="text-xl font-bold">Venue Load Trends</CardTitle>
              <CardDescription>Real-time occupancy vs predictive modeling</CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="h-8">LAST 6H</Badge>
              <Button size="sm" variant="outline" className="h-8">Download CSV</Button>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorFans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'var(--secondary)', boxShadow: '0 4px 12px rgba(0,0,0,0.5)', color: 'var(--foreground)' }}
                  itemStyle={{ fontSize: '13px', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="fans" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorFans)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Security / Agent Status */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Agent Pipeline
            </CardTitle>
            <CardDescription>AI Autonomous Operations Status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {agentStatus.map((agent) => (
              <div key={agent.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">{agent.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase">{agent.lastAction}</span>
                  </div>
                  <Badge className={agent.status === 'Optimal' ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'}>
                    {agent.status}
                  </Badge>
                </div>
                <Progress value={agent.load} className="h-1" />
              </div>
            ))}
            <div className="pt-4">
              <Button className="w-full gap-2">
                <ShieldCheck className="h-4 w-4" />
                Run Pipeline Audit
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Performance Table */}
      <Card className="mt-8 border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Zone Breakdown</CardTitle>
            <CardDescription>Live telemetry from all venue sectors</CardDescription>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider opacity-60">
              <span>Heatmap Scale:</span>
              <div className="flex gap-1">
                <div className="h-3 w-3 rounded-sm bg-emerald-500" title="Low" />
                <div className="h-3 w-3 rounded-sm bg-amber-500" title="Moderate" />
                <div className="h-3 w-3 rounded-sm bg-orange-500" title="High" />
                <div className="h-3 w-3 rounded-sm bg-red-500" title="Critical" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary/40 hover:bg-secondary/40">
                <TableHead className="font-bold">Zone Name</TableHead>
                <TableHead className="font-bold">Congestion</TableHead>
                <TableHead className="font-bold">Capacity</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="text-right font-bold">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {liveData.map((zone) => {
                const getHeatmapBg = (val: number) => {
                  if (val >= 85) return 'bg-red-500/20 text-red-200 border-red-500/30 shadow-[inset_0_0_20px_rgba(239,68,68,0.1)]';
                  if (val >= 70) return 'bg-orange-500/20 text-orange-200 border-orange-500/30';
                  if (val >= 50) return 'bg-amber-500/20 text-amber-200 border-amber-500/30';
                  if (val >= 30) return 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30';
                  return 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30';
                };

                const getHeatmapIndicator = (val: number) => {
                  if (val >= 85) return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
                  if (val >= 70) return 'bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]';
                  if (val >= 50) return 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]';
                  if (val >= 30) return 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]';
                  return 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]';
                };

                return (
                  <TableRow 
                    key={zone.id} 
                    className="group border-b border-border/50 transition-colors hover:bg-white/[0.04] cursor-pointer"
                    onClick={() => setSelectedZoneId(zone.id)}
                  >
                    <TableCell className="font-medium text-foreground/90">{zone.name}</TableCell>
                    <TableCell className={`relative border-l-4 transition-all duration-300 ${getHeatmapIndicator(zone.congestion).split(' ')[0].replace('bg-', 'border-')} ${getHeatmapBg(zone.congestion)}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-12 text-sm font-mono font-bold tracking-tighter">{zone.congestion}%</div>
                        <Progress 
                          value={zone.congestion} 
                          className={`h-1.5 w-24 overflow-hidden bg-white/10 ${getHeatmapIndicator(zone.congestion).split(' ')[0].replace('bg-', '[&>div]:bg-')}`} 
                        />
                      </div>
                      {zone.congestion >= 85 && (
                        <div className="absolute top-1 right-2">
                           <span className="flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
                          </span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-foreground/70">{zone.currentFans.toLocaleString()} / {zone.capacity.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={zone.congestion > 80 ? 'destructive' : 'secondary'} className="rounded-full font-bold tracking-wider text-[10px]">
                        {zone.congestion > 80 ? 'CRITICAL' : zone.congestion > 50 ? 'BUSY' : 'OPTIMAL'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" className="opacity-0 transition-opacity group-hover:opacity-100 h-8 px-3">Manage</Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Zone Detail Modal */}
      <Dialog open={!!selectedZoneId} onOpenChange={(open) => !open && setSelectedZoneId(null)}>
        <DialogContent className="max-w-2xl border-border bg-card shadow-2xl backdrop-blur-3xl">
          {activeZone && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <div className={`h-3 w-3 rounded-full shadow-[0_0_10px] ${
                    activeZone.congestion >= 85 ? 'bg-red-500 shadow-red-500/50' : 
                    activeZone.congestion >= 50 ? 'bg-amber-500 shadow-amber-500/50' : 
                    'bg-emerald-500 shadow-emerald-500/50'
                  }`} />
                  <DialogTitle className="text-2xl font-bold tracking-tight">{activeZone.name}</DialogTitle>
                </div>
                <DialogDescription className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">
                  {activeZone.type} sector • Telemetry Feed Active
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-3 gap-4 py-6">
                <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 text-center">
                  <span className="text-xs font-medium text-muted-foreground uppercase">Congestion</span>
                  <div className="mt-1 text-2xl font-bold transition-all duration-300">{activeZone.congestion}%</div>
                </div>
                <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 text-center">
                  <span className="text-xs font-medium text-muted-foreground uppercase">Current Fans</span>
                  <div className="mt-1 text-2xl font-bold transition-all duration-300">{activeZone.currentFans.toLocaleString()}</div>
                </div>
                <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 text-center">
                  <span className="text-xs font-medium text-muted-foreground uppercase">Capacity</span>
                  <div className="mt-1 text-2xl font-bold">{activeZone.capacity.toLocaleString()}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold flex items-center gap-2">
                    <Activity className="h-4 w-4 text-primary" />
                    Load Trend (Last 30m)
                  </h4>
                  <Badge variant="outline" className="text-[10px] opacity-60">LIVE UPDATING</Badge>
                </div>
                <div className="h-[200px] w-full rounded-xl border border-border/50 bg-black/20 p-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart 
                      data={Array.from({ length: 12 }).map((_, i) => ({ 
                        time: i, 
                        val: Math.max(0, Math.min(100, activeZone.congestion + (Math.random() * 6 - 3))) 
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)', borderRadius: '8px' }}
                        labelStyle={{ display: 'none' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="val" 
                        stroke="var(--primary)" 
                        strokeWidth={2} 
                        fill="var(--primary)" 
                        fillOpacity={0.1} 
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setSelectedZoneId(null)} className="h-9">Close Monitor</Button>
                <Button className="h-9 gap-2 shadow-lg shadow-primary/20">
                  <Box className="h-4 w-4" />
                  Override Routing
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function MetricCard({ title, value, change, trend, icon, subtitle }: any) {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium opacity-70">{title}</CardTitle>
        <div className="rounded-lg bg-secondary p-2">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className="mt-1 flex items-center gap-1">
          <span className={`flex items-center text-xs font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
            {change}
          </span>
          <span className="text-xs text-muted-foreground">{subtitle}</span>
        </div>
      </CardContent>
    </Card>
  );
}
