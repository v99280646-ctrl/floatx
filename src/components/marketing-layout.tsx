import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Bot,
  Building2,
  CheckSquare,
  ChevronDown,
  FileText,
  Globe,
  GraduationCap,
  Instagram,
  Megaphone,
  Menu,
  MessageCircle,
  Receipt,
  ShoppingCart,
  Sparkles,
  Store,
  UserCheck,
  Users,
  Video,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { MobileMenu } from "./MobileMenu";

const HEADER_FEATURES = [
  { name: "WhatsApp Automation", icon: MessageCircle, href: "/whatsapp-automation", featured: true },
  { name: "Lead Management (CRM)", icon: UserCheck },
  { name: "Proposal Builder", icon: FileText },
  { name: "Catalogues", icon: BookOpen },
  { name: "Ai Product image generator", icon: Sparkles },
  { name: "Online Classroom", icon: GraduationCap },
  { name: "Team Management", icon: Users },
  { name: "Instagram Automation", icon: Instagram },
  { name: "Order Management", icon: ShoppingCart },
  { name: "Business Profile", icon: Building2 },
  { name: "POS System", icon: Store },
  { name: "Digital Marketing Tools", icon: Megaphone },
  { name: "Task Management", icon: CheckSquare },
  { name: "Chatbot Builder", icon: Bot },
  { name: "invoice manager", icon: Receipt },
  { name: "Virtual meet", icon: Video },
  { name: "Website Builder", icon: Globe },
];

const HEADER_INTEGRATIONS = [
  { name: "Whatsapp", icon: MessageCircle },
  { name: "Website", icon: Globe },
  { name: "Instagram", icon: Instagram },
  { name: "Business Profile", icon: Building2 },
];

export function MarketingHeader({
  variant = "overlay",
  activePath,
}: {
  variant?: "overlay" | "solid";
  activePath?: "/" | "/pricing" | "/whatsapp-automation" | "/support";
}) {
  const [isScrolled, setIsScrolled] = useState(variant === "solid");

  useEffect(() => {
    if (variant === "solid") {
      setIsScrolled(true);
      return;
    }

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  const isSolid = variant === "solid" || isScrolled;

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isSolid ? "border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[80px] max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="/" className="flex items-center transition-transform duration-300 hover:scale-105">
          <img 
            src={isSolid ? "/images/logo_black.svg" : "/images/logo_white.svg"} 
            alt="FloatX Logo" 
            className="h-7 md:h-9 w-auto"
          />
        </Link>

        <nav className="hidden h-full items-center gap-8 text-[15px] md:flex">
          <div className="group relative flex h-full items-center">
            <button
              className={`flex h-full items-center gap-1 outline-none transition-colors ${
                isSolid ? "font-semibold text-gray-600 hover:text-gray-900" : "font-medium text-white/90 hover:text-white"
              }`}
            >
              Features
              <ChevronDown className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-[60px] z-50 w-[960px] origin-top -translate-x-1/2 scale-95 pt-6 opacity-0 transition-all duration-300 group-hover:visible group-hover:scale-100 group-hover:opacity-100">
              <div className="relative overflow-hidden rounded-[2rem] border border-gray-200/60 bg-white p-8 shadow-[0_40px_100px_rgba(0,0,0,0.15)]">
                <div className="relative flex gap-6 divide-x divide-gray-100/80">
                  {[HEADER_FEATURES.slice(0, 6), HEADER_FEATURES.slice(6, 12), HEADER_FEATURES.slice(12)].map(
                    (columnItems, colIndex) => (
                      <div key={colIndex} className={`flex flex-col gap-1 ${colIndex === 0 ? "w-1/3" : "w-1/3 pl-6"}`}>
                        {columnItems.map((item, i) => {
                          if (item.featured && item.href) {
                            return (
                              <Link
                                key={i}
                                to={item.href}
                                className="group/item flex items-center gap-4 rounded-2xl p-3 transition-all hover:bg-gray-50"
                              >
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_rgba(29,20,54,0.08)] ring-1 ring-gray-200/70 transition-all duration-300 group-hover/item:shadow-[0_12px_28px_rgba(91,55,197,0.12)]">
                                  <item.icon className="h-8 w-8 text-primary transition-colors duration-300 group-hover/item:text-[#6f3ff0]" />
                                </div>
                                <div className="min-w-0">
                                  <span className="text-[14px] font-bold uppercase tracking-[0.18em] text-primary/55">
                                    Featured
                                  </span>
                                  <span className="mt-1 block text-[15px] font-bold leading-snug text-gray-800 transition-colors duration-300 group-hover/item:text-gray-900">
                                    {item.name}
                                  </span>
                                </div>
                              </Link>
                            );
                          }

                          if (item.href) {
                            return (
                              <Link
                                key={i}
                                to={item.href}
                                className="group/item flex items-center gap-4 rounded-2xl p-3 transition-all hover:bg-gray-50"
                              >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50/50 shadow-sm ring-1 ring-gray-200/50 transition-all duration-300 group-hover/item:bg-white group-hover/item:shadow-[0_0_20px_rgba(0,0,0,0.05)]">
                                  <item.icon className="h-[22px] w-[22px] text-gray-500 transition-colors duration-300 group-hover/item:text-primary" />
                                </div>
                                <span className="text-[14px] font-bold text-gray-700 transition-colors duration-300 group-hover/item:text-gray-900">
                                  {item.name}
                                </span>
                              </Link>
                            );
                          }

                          return (
                            <a key={i} href="#" className="group/item flex items-center gap-4 rounded-2xl p-3 transition-all hover:bg-gray-50">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50/50 shadow-sm ring-1 ring-gray-200/50 transition-all duration-300 group-hover/item:bg-white group-hover/item:shadow-[0_0_20px_rgba(0,0,0,0.05)]">
                                <item.icon className="h-[22px] w-[22px] text-gray-500 transition-colors duration-300 group-hover/item:text-primary" />
                              </div>
                              <span className="text-[14px] font-bold text-gray-700 transition-colors duration-300 group-hover/item:text-gray-900">
                                {item.name}
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="group relative flex h-full items-center">
            <button
              className={`flex h-full items-center gap-1 outline-none transition-colors ${
                isSolid ? "font-semibold text-gray-600 hover:text-gray-900" : "font-medium text-white/90 hover:text-white"
              }`}
            >
              Integrations
              <ChevronDown className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-1/2 top-[60px] z-50 w-[450px] origin-top -translate-x-1/2 scale-95 pt-6 opacity-0 transition-all duration-300 group-hover:visible group-hover:scale-100 group-hover:opacity-100">
              <div className="relative overflow-hidden rounded-3xl border border-gray-200/60 bg-white p-6 shadow-[0_40px_100px_rgba(0,0,0,0.15)]">
                <div className="relative flex gap-4 divide-x divide-gray-100/80">
                  {[HEADER_INTEGRATIONS.slice(0, 2), HEADER_INTEGRATIONS.slice(2)].map((columnItems, colIndex) => (
                    <div key={colIndex} className={`flex flex-col gap-1 ${colIndex === 0 ? "w-1/2" : "w-1/2 pl-4"}`}>
                      {columnItems.map((item, i) => (
                        <a key={i} href="#" className="group/item flex items-center gap-4 rounded-2xl p-3 transition-all hover:bg-gray-50">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50/50 shadow-sm ring-1 ring-gray-200/50 transition-all duration-300 group-hover/item:bg-white group-hover/item:shadow-[0_0_20px_rgba(0,0,0,0.05)]">
                            <item.icon className="h-[22px] w-[22px] text-gray-500 transition-colors duration-300 group-hover/item:text-primary" />
                          </div>
                          <span className="text-[14px] font-bold text-gray-700 transition-colors duration-300 group-hover/item:text-gray-900">
                            {item.name}
                          </span>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/pricing"
            className={`transition-colors ${
              activePath === "/pricing"
                ? "text-primary"
                : isSolid
                  ? "font-semibold text-gray-600 hover:text-gray-900"
                  : "font-medium text-white/90 hover:text-white"
            }`}
          >
            Pricing
          </Link>

          <Link
            to="/support"
            className={`transition-colors ${
              activePath === "/support"
                ? "text-primary"
                : isSolid
                  ? "font-semibold text-gray-600 hover:text-gray-900"
                  : "font-medium text-white/90 hover:text-white"
            }`}
          >
            Support
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/login" className="hidden sm:block">
            <Button
              variant="ghost"
              className={`h-8 md:h-10 rounded-xl px-3 md:px-6 text-[13px] md:text-[15px] font-bold transition-all ${
                isSolid ? "text-gray-600 hover:text-gray-900" : "text-white/90 hover:text-white"
              }`}
            >
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button
              className={`h-7 md:h-10 rounded-xl border-none px-3 md:px-6 text-[12px] md:text-[15px] font-bold shadow-none transition-all ${
                isSolid
                  ? "bg-[#00e59b] text-[#0a0a0a] hover:bg-[#00c987]"
                  : "border border-white/10 bg-[#0d1117] text-white shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:bg-[#161b22]"
              }`}
            >
              Get Started
            </Button>
          </Link>
          <MobileMenu isSolid={isSolid} />
        </div>
      </div>
    </header>
  );
}

export function MarketingFooter() {
  return (
    <>
      <footer className="relative border-t border-border bg-background pt-20 pb-12 sm:pt-24">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6 xl:gap-12">
            <div className="col-span-2 md:col-span-3 lg:col-span-2">
              <div className="mb-6 flex items-center">
                <img 
                  src="/images/logo_black.svg" 
                  alt="FloatX Logo" 
                  className="h-9 w-auto"
                />
              </div>
              <p className="max-w-sm text-[15px] font-medium leading-relaxed text-gray-600">
                FloatX is an all-in-one business platform for WhatsApp and Instagram automation, CRM, order and POS
                management, website builder, proposals, and digital marketing.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-gray-900">Features</h3>
              <ul role="list" className="mt-6 space-y-4">
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">WhatsApp Automation</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Team Management</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Task Management</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Lead Management (CRM)</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Instagram Automation</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Chatbot Builder</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-gray-900">Platform</h3>
              <ul role="list" className="mt-6 space-y-4">
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Proposal Builder</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Order Management</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">POS System</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Website Builder</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Online Classroom</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Digital Marketing Tools</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-gray-900">Company</h3>
              <ul role="list" className="mt-6 space-y-4">
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">About</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Blog</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Careers</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold tracking-wide text-gray-900">Legal</h3>
              <ul role="list" className="mt-6 space-y-4">
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Cancellation Policy</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Cookie Policy</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Platform Rules</a></li>
                <li><a href="#" className="text-[14px] font-medium text-gray-500 transition-colors hover:text-primary">Data Deletion Instructions</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-6 border-t border-gray-100 pt-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-[14px] font-bold text-gray-900">© 2025 FloatX. All rights reserved.</p>
              <p className="mt-1 text-[13px] font-medium text-gray-500">
                A Product of <span className="font-bold text-gray-700">AdStory Communications</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-gray-500">
              <a href="#" className="transition-colors hover:text-primary">Privacy Policy</a>
              <a href="#" className="transition-colors hover:text-primary">Terms of Service</a>
              <a href="#" className="transition-colors hover:text-primary">Cancellation Policy</a>
              <a href="#" className="transition-colors hover:text-primary">Cookie Policy</a>
              <a href="#" className="transition-colors hover:text-primary">Data Deletion Instructions</a>
              <span className="font-bold text-gray-700">@FloatXBusiness</span>
            </div>
          </div>
        </div>
      </footer>

      <button className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#00e59b] text-white shadow-lg shadow-[#00e59b]/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105">
        <MessageCircle className="h-6 w-6" />
      </button>
    </>
  );
}
