import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare, QrCode, Clock, Shield, Webhook, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { AI4AFRICA_AGENT_CTA_URL } from "@/lib/brand";

export const metadata = {
  title: "AI4Africa | WhatsApp inbox for your business",
  description:
    "Connect WhatsApp, scan a QR code, and run your inbox, auto-replies, and broadcasts from one dashboard.",
  openGraph: {
    title: "AI4Africa | WhatsApp inbox for your business",
    description: "Scan a code. Messages land here. Auto-reply, schedule, and connect your own bot.",
    type: "website",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://wa-akg-ai4africa.fly.dev",
  },
  twitter: {
    card: "summary",
    title: "AI4Africa | WhatsApp inbox for your business",
    description: "Scan a code. Messages land here. Auto-reply, schedule, and connect your own bot.",
  },
};

const features = [
  {
    icon: QrCode,
    title: "Scan and connect",
    description: "Link one or two WhatsApp numbers with a QR code. Sessions stay on your machine.",
  },
  {
    icon: MessageSquare,
    title: "Inbox that stays open",
    description: "Read and reply from a clean dashboard. Private chats and groups in one place.",
  },
  {
    icon: Clock,
    title: "Auto-reply and schedule",
    description: "Keyword replies for after hours. Timed messages for reminders and campaigns.",
  },
  {
    icon: Megaphone,
    title: "Broadcast with care",
    description: "Send to many contacts with delays built in so you stay within WhatsApp limits.",
  },
  {
    icon: Webhook,
    title: "Hook your own bot",
    description: "Point a webhook at your AI or tools. Same number. Your brain, our pipe.",
  },
  {
    icon: Shield,
    title: "Yours to host",
    description: "One container. Your login. Data lives where you deploy it.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo-circle.png"
              alt="AI4Africa"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-contain"
              priority
            />
            <span className="text-base font-semibold tracking-tight text-brand">AI4Africa</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link href="#features" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Features
            </Link>
            <Link href="#ai-agent" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              AI agent
            </Link>
            <Link href="/auth/login" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Sign in
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href={AI4AFRICA_AGENT_CTA_URL} target="_blank" rel="noreferrer" className="hidden sm:block">
              <Button size="sm" variant="outline" className="rounded-full px-4">
                Deploy AI agent — free
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="sm" className="rounded-full px-5">
                Open inbox
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand/10 blur-3xl dark:bg-brand/20" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-brand-light/10 blur-3xl" />

          <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center md:px-6 md:py-28">
            <Image
              src="/logo-circle.png"
              alt="AI4Africa"
              width={88}
              height={88}
              className="mb-8 h-[88px] w-[88px] rounded-full object-contain"
              priority
            />
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              WhatsApp for your business
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Connect WhatsApp.
              <span className="mt-2 block text-gradient">Run your inbox.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Scan a code. Messages land here. Auto-reply, schedule, and broadcast — or hook the number to your own AI.
            </p>
            <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href="/auth/login" className="w-full sm:w-auto">
                <Button size="lg" className="h-12 w-full rounded-full px-7 text-base">
                  Sign in
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features" className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="h-12 w-full rounded-full px-7 text-base">
                  See what it does
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-border bg-muted/40 py-20 dark:bg-muted/20">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Built for a shop, church, or school
              </h2>
              <p className="mt-4 text-muted-foreground">
                One dashboard. A few numbers. No extra accounts to learn.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-brand/30"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-muted text-brand">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="ai-agent" className="py-20">
          <div className="mx-auto max-w-4xl px-4 md:px-6">
            <div className="rounded-3xl border border-brand/20 bg-brand-muted/60 px-6 py-12 text-center dark:bg-brand-muted/40 md:px-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
                AI4Africa agents
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Need a full AI agent on this number?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                This inbox connects WhatsApp. Create the brain on AI4Africa — agents, docs, menu, and inventory. Free to start. Point a webhook here when you are ready.
              </p>
              <div className="mt-8">
                <Link href={AI4AFRICA_AGENT_CTA_URL} target="_blank" rel="noreferrer">
                  <Button size="lg" className="h-12 rounded-full px-8 text-base">
                    Deploy AI agent now — free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 md:flex-row md:px-6">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo-circle.png"
              alt="AI4Africa"
              width={28}
              height={28}
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="text-sm font-semibold text-brand">AI4Africa</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AI4Africa
          </p>
        </div>
      </footer>
    </div>
  );
}
