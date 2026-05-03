'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Shield, Clock, Award } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,200,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Premium Fleet Available Now
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Experience the{' '}
              <span className="text-primary">Freedom</span>{' '}
              of Premium Mobility
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-pretty">
              From sleek economy cars to exhilarating sports vehicles, Aeroglide delivers an aviation-grade rental experience with precision, reliability, and style.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="gap-2 text-base" asChild>
                <Link href="/cars">
                  Browse Our Fleet
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base" asChild>
                <Link href="/auth/register">
                  Create Account
                </Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-5 w-5 text-primary" />
                <span>Fully Insured</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-5 w-5 text-primary" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Award className="h-5 w-5 text-primary" />
                <span>Top Rated Service</span>
              </div>
            </div>
          </div>

          {/* Visual element - Abstract car representation */}
          <div className="flex-1 relative w-full max-w-lg lg:max-w-none">
            <div className="aspect-square relative">
              {/* Glowing rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[80%] h-[80%] rounded-full border border-primary/20 animate-pulse" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[60%] h-[60%] rounded-full border border-primary/30" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[40%] h-[40%] rounded-full bg-primary/10 border border-primary/40" />
              </div>
              
              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center glow-cyan">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-12 h-12 text-primary"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M8 17h8M8 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm8 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm0 0H8m0 0V7a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v10m-8 0a3 3 0 1 1-6 0m14 0a3 3 0 1 0 6 0" />
                  </svg>
                </div>
              </div>

              {/* Stats floating cards */}
              <div className="absolute top-10 left-0 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-xs text-muted-foreground">Premium Vehicles</div>
              </div>
              
              <div className="absolute bottom-20 right-0 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
                <div className="text-2xl font-bold text-primary">4.9</div>
                <div className="text-xs text-muted-foreground">Customer Rating</div>
              </div>

              <div className="absolute top-1/2 right-10 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-3 shadow-lg">
                <div className="text-2xl font-bold text-aero-amber">4</div>
                <div className="text-xs text-muted-foreground">Locations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
