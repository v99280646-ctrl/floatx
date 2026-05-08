import { Link } from "@tanstack/react-router";
import { 
  Menu, 
  ChevronRight, 
  MessageCircle, 
  Instagram, 
  UserCheck, 
  FileText, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  Users, 
  ShoppingCart, 
  Building2, 
  Store, 
  Megaphone, 
  CheckSquare, 
  Bot, 
  Receipt, 
  Video, 
  Globe 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FEATURES = [
  { name: "WhatsApp Automation", icon: MessageCircle, href: "/whatsapp-automation" },
  { name: "Lead Management (CRM)", icon: UserCheck, href: "#" },
  { name: "Proposal Builder", icon: FileText, href: "#" },
  { name: "Catalogues", icon: BookOpen, href: "#" },
  { name: "Ai Product image generator", icon: Sparkles, href: "#" },
  { name: "Online Classroom", icon: GraduationCap, href: "#" },
  { name: "Team Management", icon: Users, href: "#" },
  { name: "Instagram Automation", icon: Instagram, href: "#" },
  { name: "Order Management", icon: ShoppingCart, href: "#" },
  { name: "Business Profile", icon: Building2, href: "#" },
  { name: "POS System", icon: Store, href: "#" },
  { name: "Digital Marketing Tools", icon: Megaphone, href: "#" },
  { name: "Task Management", icon: CheckSquare, href: "#" },
  { name: "Chatbot Builder", icon: Bot, href: "#" },
  { name: "invoice manager", icon: Receipt, href: "#" },
  { name: "Virtual meet", icon: Video, href: "#" },
  { name: "Website Builder", icon: Globe, href: "#" },
];

const INTEGRATIONS = [
  { name: "Whatsapp", icon: MessageCircle, href: "#" },
  { name: "Website", icon: Globe, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Business Profile", icon: Building2, href: "#" },
];

export function MobileMenu({ isSolid }: { isSolid: boolean }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button className="md:hidden outline-none">
          <Menu className={`h-6 w-6 ${isSolid ? "text-gray-900" : "text-white"}`} />
        </button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[350px] p-0 border-none bg-white flex flex-col">
        <SheetHeader className="p-6 border-b border-gray-50 shrink-0">
          <SheetTitle className="flex items-center">
            <img src="/images/logo_black.svg" alt="FloatX" className="h-7 w-auto" />
          </SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col py-2">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="features" className="border-none">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 transition-colors">
                  <span className="text-[15px] font-bold text-gray-700">Features</span>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <div className="grid grid-cols-1 gap-1 px-4 py-2 bg-gray-50/50">
                    {FEATURES.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href as any}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white hover:shadow-sm transition-all group"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-400 group-hover:text-[#00a36d] transition-colors border border-gray-100 shadow-sm">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[14px] font-semibold text-gray-600 group-hover:text-gray-900">
                          {item.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="integrations" className="border-none">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-gray-50 transition-colors">
                  <span className="text-[15px] font-bold text-gray-700">Integrations</span>
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <div className="grid grid-cols-1 gap-1 px-4 py-2 bg-gray-50/50">
                    {INTEGRATIONS.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href as any}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white hover:shadow-sm transition-all group"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-400 group-hover:text-[#00a36d] transition-colors border border-gray-100 shadow-sm">
                          <item.icon className="h-4 w-4" />
                        </div>
                        <span className="text-[14px] font-semibold text-gray-600 group-hover:text-gray-900">
                          {item.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Link
              to="/pricing"
              className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group"
            >
              <span className="text-[15px] font-bold text-gray-700 group-hover:text-gray-900">
                Pricing
              </span>
              <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-primary transition-colors" />
            </Link>

            <Link
              to="/support"
              className="flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors group"
            >
              <span className="text-[15px] font-bold text-gray-700 group-hover:text-gray-900">
                Support
              </span>
              <ChevronRight className="h-4 w-4 text-gray-300 group-hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>

        <div className="p-6 border-t border-gray-50 bg-gray-50/50 shrink-0">
          <Link to="/login">
            <Button className="w-full h-12 rounded-xl bg-[#00e59b] text-[#0a0a0a] font-bold hover:bg-[#00c987] shadow-lg shadow-[#00e59b]/20">
              My account
            </Button>
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
