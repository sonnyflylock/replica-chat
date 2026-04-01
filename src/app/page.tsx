"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Inbox,
  Bot,
  Cable,
  Globe,
  Smartphone,
  Mail,
  ArrowRight,
  Check,
  Zap,
} from "lucide-react";
import { brand, features, channels, pricing } from "@/lib/config";
import { cn } from "@/lib/utils";

const featureIcons = { Inbox, Bot, Cable };
const channelIcons = { Globe, Smartphone, Mail };

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-sm z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              R
            </div>
            <span className="font-semibold text-lg">{brand.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href={`${brand.appUrl}/signin`}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Log in
            </Link>
            <Link href={`${brand.appUrl}/signin`} className={cn(buttonVariants())}>
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            AI-powered communication
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            {brand.tagline}
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            {brand.description}
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href={`${brand.appUrl}/signin`} className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
              Start Free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#channels" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
              See Channels
            </Link>
          </div>
        </div>
      </section>

      {/* Channels */}
      <section id="channels" className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-4">
            {channels.map((channel, index) => {
              const Icon = channelIcons[channel.icon as keyof typeof channelIcons];
              return (
                <div
                  key={index}
                  className="flex items-center gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{channel.name}</h3>
                    <p className="text-sm text-muted-foreground">{channel.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            One platform for all conversations
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-xl mx-auto">
            Stop switching between apps. Manage everything from one dashboard.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = featureIcons[feature.icon as keyof typeof featureIcons];
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-2xl p-8 hover:shadow-lg hover:border-primary/20 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">How it works</h2>
          <div className="space-y-12">
            {[
              {
                step: "1",
                title: "Connect your channels",
                desc: "Add a website widget, connect your phone number, or forward emails.",
              },
              {
                step: "2",
                title: "Train your AI",
                desc: "Tell it about your business. Upload FAQs. It learns how to respond like you.",
              },
              {
                step: "3",
                title: "Let it work",
                desc: "AI handles routine questions. You get notified for important ones.",
              },
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shrink-0">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Free to start</h2>
          <p className="text-muted-foreground mb-12">
            No credit card required. Upgrade when you need more channels.
          </p>
          <div className="bg-card border border-border rounded-2xl p-8 text-left">
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-5xl font-bold">$0</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <ul className="space-y-4 mb-8">
              {pricing.free.features.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link href={`${brand.appUrl}/signin`} className={cn(buttonVariants({ size: "lg" }), "w-full")}>
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to simplify your conversations?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto">
            Connect your first channel in under 5 minutes. AI does the rest.
          </p>
          <Link
            href={`${brand.appUrl}/signin`}
            className={cn(
              buttonVariants({ size: "lg", variant: "secondary" }),
              "bg-white text-primary hover:bg-white/90 gap-2"
            )}
          >
            Start Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">
              R
            </div>
            <span className="font-medium">{brand.name}</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
          <div className="text-sm text-muted-foreground">
            Powered by Messages Improved
          </div>
        </div>
      </footer>
    </div>
  );
}
