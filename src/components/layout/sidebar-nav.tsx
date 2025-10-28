'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Mic,
  Archive,
  FileSearch,
  LineChart,
  Bell,
  Settings,
  AudioLines,
  Smile,
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/live-monitoring', label: 'Live Monitoring', icon: Mic },
  { href: '/archive', label: 'Archive', icon: Archive },
  { href: '/investigation', label: 'Investigation', icon: FileSearch, isGroup: true },
  { href: '/denoise-studio', label: 'Denoise Studio', icon: AudioLines },
  { href: '/stress-detection', label: 'Stress Detection', icon: Smile },
  { href: '/reports', label: 'Reports & Analytics', icon: LineChart },
  { href: '/alerts', label: 'Alerts', icon: Bell },
  { href: '/settings', label: 'System Settings', icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-2">
      {navItems.map((item) => {
        const isActive = item.isGroup ? pathname.startsWith(item.href) : pathname === item.href;
        const Icon = item.icon;

        // Skip rendering the investigation group link for now. Individual investigations are linked from the archive.
        if (item.href === '/investigation') {
            return null;
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
