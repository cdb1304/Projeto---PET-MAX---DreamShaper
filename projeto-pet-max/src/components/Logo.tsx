import { PawPrint } from "lucide-react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <PawPrint className="w-8 h-8 text-secondary fill-secondary" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-primary tracking-tight">PET</span>
        <span className="text-secondary tracking-tight">MAX</span>
      </div>
    </div>
  );
}
