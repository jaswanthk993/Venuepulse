import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Map as MapIcon, 
  Zap, 
  Clock, 
  ChevronRight, 
  Utensils, 
  Search,
  Bell,
  Star,
  Flame,
  Coffee
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { mockVenueData, mockUserPoints } from '@/lib/data';

const getCongestionColor = (val: number) => {
  if (val < 40) return 'bg-emerald-500';
  if (val < 75) return 'bg-amber-500';
  return 'bg-rose-500';
};

const getCongestionText = (val: number) => {
  if (val < 40) return 'Clear';
  if (val < 75) return 'Busy';
  return 'Crowded';
};

export default function FanView() {
  return (
    <div className="container mx-auto max-w-md px-4 py-6 md:max-w-xl">
      {/* User Status Card */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="mb-6 overflow-hidden border-none bg-secondary text-secondary-foreground shadow-xl">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                <span className="text-sm font-medium tracking-wide uppercase opacity-80">{mockUserPoints.tier} Member</span>
              </div>
              <Badge variant="secondary" className="bg-white/10 text-white hover:bg-white/20">
                {mockUserPoints.total} pts
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mt-2 space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="opacity-70">Progress to Gold</span>
                  <span>{mockUserPoints.nextTierProgress}%</span>
                </div>
                <Progress value={mockUserPoints.nextTierProgress} className="h-1.5 bg-white/10" />
              </div>
              <div className="flex gap-2">
                <Button size="sm" className="w-full bg-white text-[#1A1A1A] hover:bg-white/90">
                  Redeem Rewards
                </Button>
                <Button size="sm" variant="outline" className="w-full border-white/20 text-white hover:bg-white/10">
                  Earn Points
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommended for You */}
      <section className="mb-8">
        <div className="mb-4 flex items-center justify-between px-1">
          <h2 className="text-lg font-bold tracking-tight text-foreground">Smart Routing</h2>
          <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 gap-1.5">
            <Zap className="h-3 w-3 fill-amber-600" /> 2x Points Active
          </Badge>
        </div>
        <div className="space-y-3">
          {mockVenueData.filter(z => z.congestion < 60).slice(0, 2).map((zone, idx) => (
            <motion.div
              key={zone.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
            >
              <Card className="cursor-pointer border-none shadow-sm transition-all hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${zone.type === 'f&b' ? 'bg-orange-500/10 text-orange-400' : 'bg-primary/10 text-primary'}`}>
                      {zone.type === 'f&b' ? <Coffee className="h-6 w-6" /> : <MapIcon className="h-6 w-6" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-[#1A1A1A]">{zone.name}</h3>
                        <Badge variant="outline" className={`border-none ${getCongestionColor(zone.congestion)} text-white`}>
                          {getCongestionText(zone.congestion)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Smart path via North Ramp • 4 mins away</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-muted-foreground opacity-50" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hot Zones Grid */}
      <section className="mb-8">
        <h2 className="mb-4 px-1 text-lg font-bold tracking-tight text-foreground">Live Venue Pulse</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {mockVenueData.map((zone, idx) => (
            <Card key={zone.id} className="border-none bg-card p-3 shadow-sm border-white/5">
              <div className="mb-3 flex flex-col gap-2">
                <div className={`h-1.5 w-10 rounded-full ${getCongestionColor(zone.congestion)}`} />
                <div>
                  <h4 className="line-clamp-1 text-sm font-bold">{zone.name}</h4>
                  <p className="text-[10px] font-medium text-muted-foreground uppercase">{zone.type}</p>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-xl font-bold">{zone.congestion}%</span>
                <span className="text-[10px] opacity-40">FULL</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Rewards & Offers */}
      <section>
        <div className="mb-4 flex items-center justify-between px-1">
          <h2 className="text-lg font-bold tracking-tight text-foreground">Personalized Offers</h2>
          <Button variant="link" className="h-auto p-0 text-sm font-semibold text-foreground">View All</Button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          <Card className="min-w-[240px] border-none bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg">
            <CardHeader className="pb-2">
              <Badge className="w-fit bg-white/20 text-white">LIMITED TIME</Badge>
              <CardTitle className="text-xl">Fast-Lane Pass</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">Avoid Gateway East bottleneck. Secure your priority path for only 500 pts.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm" className="w-full bg-white text-indigo-600 hover:bg-white/90">Claim Access</Button>
            </CardFooter>
          </Card>

          <Card className="min-w-[240px] border-none bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg">
            <CardHeader className="pb-2">
              <Badge className="w-fit bg-white/20 text-white">FAN REWARD</Badge>
              <CardTitle className="text-xl">25% F&B Discount</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90">Order now at Beer Garden East to skip the 15-minute peak queue.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm" className="w-full bg-white text-orange-600 hover:bg-white/90">Pre-Order</Button>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
