"use client"

import * as React from "react"
import {
  IconChartBar,
  IconDashboard,
  IconDatabase,
  IconFileInvoice,
  IconFileDescription,
  IconFolder,
  IconHelp,
  IconMusic,
  IconTrophy,
  IconCalendarEvent,
  IconSearch,
  IconSettings,
  IconUsers,
  IconBrandSpotify,
  IconPhoto,
  IconLayoutDashboard,
  IconNews,
  IconVideo,
} from "@tabler/icons-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"

const data = {
  user: {
    name: "Rich Bizzy",
    email: "admin@richbizzy.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: IconDashboard,
    },
  ],
  contentManagement: [
    {
      name: "Hero Section",
      url: "/admin/content/hero",
      icon: IconLayoutDashboard,
    },
    {
      name: "Gallery",
      url: "/admin/content/gallery",
      icon: IconPhoto,
    },
    {
      name: "Press Releases",
      url: "/admin/content/press",
      icon: IconNews,
    },
    {
      name: "Media Uploads",
      url: "/admin/content/media",
      icon: IconVideo,
    },
  ],
  musicAndEvents: [
    {
      name: "Songs",
      url: "/admin/songs",
      icon: IconMusic,
    },
    {
      name: "Albums",
      url: "/admin/albums",
      icon: IconChartBar,
    },
    {
      name: "Videos",
      url: "/admin/videos",
      icon: IconFolder,
    },
    {
      name: "Events",
      url: "/admin/events",
      icon: IconCalendarEvent,
    },
    {
      name: "Awards",
      url: "/admin/awards",
      icon: IconTrophy,
    },
  ],
  management: [
    {
      name: "Promotions & Marketing",
      url: "/admin/promotions",
      icon: IconBrandSpotify,
    },
    {
      name: "Bookings & Shows",
      url: "/admin/bookings",
      icon: IconUsers,
    },
    {
      name: "Brand Deals",
      url: "/admin/brands",
      icon: IconFileDescription,
    },
  ],
  finance: [
    {
      name: "Financial Reports",
      url: "/admin/reports",
      icon: IconDatabase,
    },
    {
      name: "Invoicing & Payments",
      url: "/admin/invoicing",
      icon: IconFileInvoice,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/admin/settings",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "/admin/help",
      icon: IconHelp,
    },
    {
      title: "Search",
      url: "/admin/search",
      icon: IconSearch,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      {/* Branding */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <Link href="/" className="data-[slot=sidebar-menu-button]:!p-1.5">
                <h1 className="text-2xl font-extrabold leading-tight tracking-tight md:text-3xl">
                  <span className="bg-gradient-to-r from-yellow-300 via-orange-400 to-red-500 bg-clip-text text-transparent italic">
                    Rich Bizzy
                  </span>
                </h1>
              </Link>
            {/*<SidebarMenuButton
              asChild
              
            >
              
            </SidebarMenuButton>*/}
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Sidebar Content */}
      <SidebarContent>
        {/* Main */}
        <div className="px-3 ">
          <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
            Main
          </p>
          <NavMain items={data.navMain} />
        </div>

        {/* Content Management */}
        <div className="px-3 ">
          <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
            Content Management
          </p>
          <NavDocuments items={data.contentManagement} />
        </div>

        {/* Music & Events */}
        <div className="px-3 ">
          <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
            Music & Events
          </p>
          <NavDocuments items={data.musicAndEvents} />
        </div>

        {/* Management */}
        <div className="px-3 ">
          <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
            Management
          </p>
          <NavDocuments items={data.management} />
        </div>

        {/* Finance */}
        <div className="px-3 ">
          <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
            Finance
          </p>
          <NavDocuments items={data.finance} />
        </div>

        {/* System */}
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
