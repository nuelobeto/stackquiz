"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link"
import { Code2Icon } from "lucide-react"
import Image from "next/image"
import { STACKS } from "@/lib/stacks"

export const AppSidebar = () => {
  return (
    <Sidebar>
      <SidebarHeader className="flex h-14 flex-row items-center border-b">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex items-center justify-center rounded-md bg-primary p-1.5">
            <Code2Icon className="h-4.5 w-4.5" />
          </span>
          <span className="font-bold group-data-[collapsible=icon]:hidden">
            StackQuiz
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col py-2">
            <SidebarMenu className="gap-1">
              {STACKS.map((stack) => (
                <SidebarMenuItem key={stack.title}>
                  <SidebarMenuButton tooltip={stack.title} className="h-10">
                    <Image
                      src={`/images/${stack.icon}`}
                      alt={stack.title}
                      width={24}
                      height={24}
                      className="h-6 w-6 min-w-6 rounded-sm"
                    />
                    <span>{stack.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}
