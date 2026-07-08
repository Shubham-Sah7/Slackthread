"use client"

import * as React from "react"
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Bell,
  Bold,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Code,
  Code2,
  Hash,
  Headphones,
  HelpCircle,
  History,
  Home,
  Italic,
  Link2,
  List,
  ListOrdered,
  Lock,
  Mic,
  MessagesSquare,
  MoreHorizontal,
  Pin,
  Plus,
  Search,
  SendHorizontal,
  SlidersHorizontal,
  Smile,
  SmilePlus,
  SquarePen,
  Strikethrough,
  Video,
  Quote,
  PanelRight,
  X,
} from "lucide-react"

import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
} from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

const CHANNELS = [
  "01-announcements",
  "02-community",
  "03-talk random",
]

const MESSAGES = [
  {
    name: "Chan",
    time: "4:49 PM",
    initials: "CH",
    avatar: "/chan.png",
    color: "bg-amber-700",
    text: "Anyone in Boston?",
    reactions: 1,
  },
  {
    name: "Tiny Malviya",
    time: "4:49 PM",
    initials: "TM",
    avatar: "/tiny.png",
    color: "bg-teal-800",
    text: "Anyone in Fort miami area?",
    reactions: 1,
    hasThread: true,
    threadReplies: "4 replies",
    threadLastReply: "Last reply today at 8:43 AM",
  },
]

const THREAD_REPLIES = [
  {
    name: "Tommy lee",
    time: "4:49 PM",
    avatar: "/jordan.png",
    initials: "TL",
    color: "bg-orange-800",
    text: "Am I correct that if I go on vacation or otherwise need to block my availability for mentoring, I need to do it individually for each session that I've set up - even if I don't have multiple session types created?"
  },
  {
    name: "Chan",
    time: "4:52 PM",
    avatar: "/chan.png",
    initials: "CH",
    color: "bg-amber-700",
    text: "Yes Tommy, unfortunately you'll have to adjust them one by one. There isn't a bulk-pause option for slots yet, but it's on the product roadmap."
  },
  {
    name: "Tommy lee",
    time: "4:55 PM",
    avatar: "/jordan.png",
    initials: "TL",
    color: "bg-orange-800",
    text: "Ah that's a bummer, but good to know it's on the roadmap. Thanks Chan!"
  },
  {
    name: "Alex Rivera",
    time: "5:10 PM",
    avatar: "/robnilas.png",
    initials: "AR",
    color: "bg-slate-700",
    text: "Wait, speaking of scheduling, are we still aiming to deploy the calendar updates on Monday? I saw some failing tests in the staging suite."
  },
  {
    name: "Mary Heer",
    time: "5:20 PM",
    avatar: "/mary.png",
    initials: "MH",
    color: "bg-sky-800",
    text: "No, we shifted it. Based on the test failures and current QA workload, we decided to launch on Friday instead of Monday. We need to make sure the calendar sync is 100% robust."
  },
  {
    name: "Tiny Malviya",
    time: "Yesterday at 9:15 AM",
    avatar: "/tiny.png",
    initials: "TM",
    color: "bg-teal-800",
    text: "Confirming Friday launch here as well. I'd rather take the extra few days to verify everything than rush a Monday release."
  },
  {
    name: "Lizzie Lisa",
    time: "Yesterday at 11:30 AM",
    avatar: "/lizzy.png",
    initials: "LL",
    color: "bg-amber-600",
    text: "Agreed. Friday launch gives us plenty of time. Let's aim to have the final QA sign-off by Thursday afternoon so we aren't scrambling."
  },
  {
    name: "Siddharth Gupta",
    time: "Today at 10:15 AM",
    avatar: "/lara.png",
    initials: "SG",
    color: "bg-indigo-900",
    text: "I'm running a full regression pass on the Calendar sync module now. Will update here once the critical bugs are patched."
  },
  {
    name: "Tommy lee",
    time: "Today at 11:00 AM",
    avatar: "/jordan.png",
    initials: "TL",
    color: "bg-orange-800",
    text: "Sounds like a solid plan. Thanks everyone!"
  }
]

function CompanyLogo() {
  return (
    <svg className="size-5" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="32" r="16" fill="#E01E5A" />
      <circle cx="32" cy="62" r="16" fill="#E01E5A" />
      <circle cx="68" cy="62" r="16" fill="#E01E5A" />
      <circle cx="50" cy="52" r="8" fill="#FFFFFF" />
    </svg>
  )
}

function IconRailItem({
  icon: Icon,
  label,
  active,
}: {
  icon: React.ElementType
  label: string
  active?: boolean
}) {
  return (
    <button
      type="button"
      className="flex w-full flex-col items-center gap-1 rounded-lg py-1.5 text-[11px] font-medium text-white/60 hover:text-white"
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-lg transition-colors duration-150",
          active ? "bg-white text-[#2C092E]" : "text-white/60 hover:bg-white/10 hover:text-white"
        )}
      >
        <Icon className="size-[18px]" strokeWidth={2.2} />
      </span>
      <span className={cn("text-[10px] tracking-wide", active ? "font-bold text-white" : "text-white/60")}>
        {label}
      </span>
    </button>
  )
}

function ToolbarButton({ icon: Icon }: { icon: React.ElementType }) {
  return (
    <button
      type="button"
      className="flex size-7 items-center justify-center rounded text-[#ABABAD] hover:bg-white/5 transition-colors duration-150"
    >
      <Icon className="size-4" strokeWidth={2} />
    </button>
  )
}

function SidebarRow({
  icon,
  label,
  count,
  hasCompose,
}: {
  icon: React.ReactNode
  label: string
  count?: number
  hasCompose?: boolean
}) {
  const isUnread = count !== undefined
  return (
    <button
      type="button"
      className="group flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[14px] text-left transition-colors duration-150 hover:bg-white/[0.06]"
    >
      <div className={cn(
        "flex items-center gap-2.5 truncate mr-2",
        isUnread ? "text-white font-bold" : "text-white/70"
      )}>
        <span className={cn("shrink-0", isUnread ? "text-white" : "text-white/50")}>
          {icon}
        </span>
        <span className="truncate">{label}</span>
      </div>
      <div className="flex items-center justify-center w-5 h-5 shrink-0 relative">
        {count !== undefined && (
          <span className={cn(
            "flex size-5 items-center justify-center rounded-full bg-[#1A1D21]/80 text-[11px] font-bold text-white/90",
            hasCompose && "group-hover:hidden"
          )}>
            {count}
          </span>
        )}
        {hasCompose && (
          <SquarePen className="size-3.5 text-white/60 hover:text-white hidden group-hover:block absolute" />
        )}
      </div>
    </button>
  )
}

export default function SlackPage() {
  const [showPreview, setShowPreview] = React.useState(false)
  const [hoverTimeout, setHoverTimeout] = React.useState<NodeJS.Timeout | null>(null)
  const [leaveTimeout, setLeaveTimeout] = React.useState<NodeJS.Timeout | null>(null)

  // Local state for Peek replies to support quick-reply adding
  const [peekReplies, setPeekReplies] = React.useState([
    {
      name: "Lizzie Lisa",
      time: "yesterday",
      avatar: "/lizzy.png",
      initials: "LL",
      color: "bg-amber-600",
      text: "Hey Tiny! I am in Boston for the summer, let's catch up!"
    },
    {
      name: "Tommy lee",
      time: "8:43 AM",
      avatar: "/jordan.png",
      initials: "TL",
      color: "bg-orange-800",
      text: "Same here, would love to join if you all meet up!"
    }
  ])

  const [quickReplyText, setQuickReplyText] = React.useState("")

  // AI Summary Card state
  const [showSummary, setShowSummary] = React.useState(true)
  const mockThreadReplyCount = 18 // > 15 to trigger display

  const handleTriggerEnter = () => {
    if (leaveTimeout) clearTimeout(leaveTimeout)
    const timeout = setTimeout(() => {
      setShowPreview(true)
    }, 300)
    setHoverTimeout(timeout)
  }

  const handleTriggerLeave = () => {
    if (hoverTimeout) clearTimeout(hoverTimeout)
    const timeout = setTimeout(() => {
      setShowPreview(false)
    }, 200)
    setLeaveTimeout(timeout)
  }

  const handleSendQuickReply = (e: React.FormEvent) => {
    e.preventDefault()
    if (!quickReplyText.trim()) return

    const newReply = {
      name: "Jordan",
      time: "Just now",
      avatar: "/jordan.png",
      initials: "JO",
      color: "bg-orange-800",
      text: quickReplyText
    }

    setPeekReplies([...peekReplies, newReply])
    setQuickReplyText("")
  }

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#1A1D21] text-[#D1D2D3] select-none relative font-sans antialiased">
      {/* Dynamic styles to configure smooth, custom-colored dark theme scrollbars */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.08);
          border-radius: 9999px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.16);
        }
      ` }} />

      {/* Smoothly fading Dimming Overlay behind the active peek card */}
      <div 
        className={cn(
          "fixed inset-0 bg-[#000000]/50 z-40 pointer-events-none transition-opacity duration-300 ease-in-out",
          showPreview ? "opacity-100" : "opacity-0"
        )} 
      />

      {/* Title bar */}
      <div className="flex h-[40px] shrink-0 items-center justify-between px-4 border-b border-white/5 bg-[#240726] z-10">
        {/* Left Side: Windows traffic lights + Nav buttons */}
        <div className="flex items-center gap-6">
          {/* Traffic lights */}
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-[#FF5F56] cursor-pointer" />
            <span className="size-3 rounded-full bg-[#FFBD2E] cursor-pointer" />
            <span className="size-3 rounded-full bg-[#27C93F] cursor-pointer" />
          </div>
          {/* Back/Forward/History */}
          <div className="flex items-center gap-4 text-white/50">
            <button type="button" className="hover:text-white transition-colors cursor-pointer">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" className="hover:text-white transition-colors cursor-pointer">
              <ArrowRight className="size-4" />
            </button>
            <button type="button" className="hover:text-white transition-colors cursor-pointer">
              <History className="size-4" />
            </button>
          </div>
        </div>

        {/* Center: Search Box */}
        <div className="flex-1 flex justify-center max-w-[640px] mx-auto px-4">
          <div className="flex h-[26px] w-full items-center justify-between rounded-md bg-white/[0.06] hover:bg-white/[0.09] px-3 text-sm text-[#ABABAD] border border-white/10 cursor-pointer transition-colors duration-150">
            <div className="flex items-center gap-2">
              <Search className="size-3.5 text-white/40" />
              <span className="text-[13px] text-white/60">Search</span>
            </div>
            <SlidersHorizontal className="size-3.5 text-white/40 hover:text-white transition-colors" />
          </div>
        </div>

        {/* Right Side: Help Icon & User Avatar */}
        <div className="flex items-center gap-3 text-white/70">
          <HelpCircle className="size-4.5 cursor-pointer hover:text-white transition-colors" />
          <Avatar size="sm" className="cursor-pointer ring-1 ring-white/20 hover:scale-105 transition-transform duration-100">
            <AvatarImage src="/jordan.png" alt="User Profile" />
            <AvatarFallback className="bg-orange-800 text-white font-bold text-[10px]">JO</AvatarFallback>
            <AvatarBadge className="bg-[#2EB67D] ring-[#240726] ring-1 size-2" />
          </Avatar>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 z-10">
        {/* Leftmost Rail (Icon rail) */}
        <div className="flex w-[65px] shrink-0 flex-col items-center gap-2 bg-[#2C092E] pt-2 pb-4 border-r border-white/5">
          <div className="mb-2.5 flex size-9 items-center justify-center rounded-[8px] bg-white cursor-pointer shadow-md hover:scale-95 transition-transform duration-150">
            <CompanyLogo />
          </div>
          <IconRailItem icon={Home} label="Home" active />
          <IconRailItem icon={AtSign} label="DMs" />
          <IconRailItem icon={Bell} label="Activity" />
          <IconRailItem icon={Bookmark} label="Later" />
          <IconRailItem icon={MoreHorizontal} label="More" />
          <div className="flex-1" />
          
          <button
            type="button"
            className="flex size-9 items-center justify-center rounded-lg border border-dashed border-white/20 text-white/40 hover:text-white hover:bg-white/10 hover:border-white transition-colors duration-150"
          >
            <Plus className="size-5" />
          </button>
        </div>

        {/* Workspace Sidebar */}
        <div className="flex w-[240px] shrink-0 flex-col bg-[#2C092E] border-r border-white/5">
          {/* Workspace Title */}
          <div className="flex items-center justify-between px-4 py-3 shrink-0">
            <div className="flex items-center gap-1 text-[16px] font-bold cursor-pointer hover:bg-white/10 px-2 py-0.5 rounded transition-colors duration-150 truncate max-w-[170px]">
              XYZ Company...
              <ChevronDown className="size-4 text-white/70 shrink-0" />
            </div>
            <button
              type="button"
              className="p-1.5 hover:bg-white/10 rounded text-white/70 hover:text-white transition-colors duration-150"
            >
              <SquarePen className="size-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-2 pb-2 custom-scrollbar">
            <div className="flex flex-col gap-[2px]">
              <SidebarRow icon={<MessagesSquare className="size-4" />} label="Therads" count={1} />
              <SidebarRow icon={<AtSign className="size-4" />} label="Mentions & reactions" />
              <SidebarRow icon={<SendHorizontal className="size-4" />} label="Drafts & sent" count={2} hasCompose />
              <SidebarRow icon={<Bookmark className="size-4" />} label="Canvases" />
              <SidebarRow icon={<SlidersHorizontal className="size-4" />} label="Slack connect" />
              <SidebarRow icon={<FileTextIcon />} label="Files" />
              <SidebarRow icon={<MoreHorizontal className="size-4" />} label="More" />
            </div>

            {/* Channels Section */}
            <div className="flex items-center gap-1 px-4 py-2 mt-4 text-sm font-semibold text-white/60">
              <ChevronDown className="size-3.5" />
              <span>Channels</span>
            </div>

            <div className="space-y-[2px]">
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[14px] text-white font-bold hover:bg-white/10 text-left transition-colors"
              >
                <div className="flex items-center gap-2 truncate">
                  <Hash className="size-4 shrink-0 text-white" />
                  <span className="truncate">01-announcements</span>
                </div>
                <div className="flex items-center justify-center w-5 h-5 shrink-0">
                  <span className="flex size-5 items-center justify-center rounded-full bg-[#1A1D21]/80 text-[11px] font-bold text-white/90">
                    1
                  </span>
                </div>
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md bg-[#1164A3] px-2 py-1.5 text-[14px] font-bold text-white shadow-sm text-left transition-colors"
              >
                <Hash className="size-4 shrink-0 text-white" />
                <span className="truncate">02-community</span>
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-[14px] text-white/70 hover:bg-white/10 text-left transition-colors"
              >
                <Hash className="size-4 shrink-0 text-white/40" />
                <span className="truncate">03-talk random</span>
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-2 px-2 py-1 text-[14px] text-white/50 hover:text-white transition-colors"
              >
                <Plus className="size-4" />
                <span>Add channels</span>
              </button>
            </div>

            {/* Direct Messages Section */}
            <div className="flex items-center gap-1 px-4 py-2 mt-4 text-sm font-semibold text-white/60">
              <ChevronDown className="size-3.5" />
              <span>Direct messages</span>
            </div>

            <div className="space-y-[2px]">
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-[14px] text-white/70 hover:bg-white/10 text-left transition-colors"
              >
                <div className="flex size-4 items-center justify-center bg-white/15 rounded-sm text-white/80 text-[9px] font-bold">
                  ♥
                </div>
                <span className="truncate">Slackbot</span>
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-[14px] text-white/70 hover:bg-white/10 text-left transition-colors"
              >
                <Avatar size="sm" className="size-4 ring-1 ring-white/5">
                  <AvatarImage src="/jordan.png" />
                  <AvatarFallback className="bg-orange-800 text-white text-[8px]">JO</AvatarFallback>
                  <AvatarBadge className="bg-[#2EB67D] ring-[#2C092E] ring-1 size-1" />
                </Avatar>
                <span className="truncate">John smith</span>
              </button>

              <button
                type="button"
                className="flex w-full items-center gap-2 px-2 py-1 text-[14px] text-white/50 hover:text-white transition-colors"
              >
                <Plus className="size-4" />
                <span>Add coworkers</span>
              </button>
            </div>
          </div>

          {/* Sidebar Footer with Premium Huddle Pill */}
          <div className="p-2 border-t border-white/5 bg-[#220424] flex items-center justify-between text-[13px] text-white/75 shrink-0 select-none">
            <div className="flex items-center gap-1 cursor-pointer hover:bg-white/5 px-2 py-1 rounded transition-colors truncate max-w-[130px]">
              <div className="size-2 rounded-full bg-[#2EB67D] shrink-0" />
              <span className="font-semibold truncate text-[12.5px] text-white">08-stories-win</span>
              <ChevronDown className="size-3.5 text-white/50 shrink-0" />
            </div>
            <div className="flex items-center gap-1 bg-[#1F0321]/60 p-0.5 rounded-full border border-white/10 shrink-0">
              <button 
                type="button" 
                className="flex items-center justify-center size-6 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                title="Start Huddle"
              >
                <Headphones className="size-3.5" />
              </button>
              <button 
                type="button" 
                className="flex items-center justify-center size-6 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                title="Mute Microphone"
              >
                <Mic className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Panel (Channel Message View) */}
        <div className="flex min-w-0 flex-1 flex-col bg-[#1A1D21]">
          {/* Header */}
          <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#2A2D31] px-5">
            <div className="flex items-center gap-2 truncate">
              <div className="flex items-center gap-1 font-bold text-[16px] text-white cursor-pointer hover:bg-white/5 px-2 py-0.5 rounded transition-colors">
                <Hash className="size-4 text-white" />
                <span>02-community</span>
                <ChevronDown className="size-4 text-white/75" />
              </div>
              <span className="h-4 w-px bg-[#2A2D31]" />
              <span className="text-[13px] text-[#ABABAD] truncate max-w-[400px]">
                A central place to organize meetups, coffee chats...
              </span>
            </div>
            
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center cursor-pointer hover:opacity-85 transition-opacity gap-2">
                <AvatarGroup className="-space-x-1.5">
                  <Avatar size="sm" className="ring-2 ring-[#1A1D21]">
                    <AvatarImage src="/chan.png" />
                    <AvatarFallback className="bg-amber-700 text-white text-[10px]">CH</AvatarFallback>
                  </Avatar>
                  <Avatar size="sm" className="ring-2 ring-[#1A1D21]">
                    <AvatarImage src="/tiny.png" />
                    <AvatarFallback className="bg-teal-800 text-white text-[10px]">TM</AvatarFallback>
                  </Avatar>
                  <Avatar size="sm" className="ring-2 ring-[#1A1D21]">
                    <AvatarImage src="/jordan.png" />
                    <AvatarFallback className="bg-orange-800 text-white text-[10px]">TL</AvatarFallback>
                  </Avatar>
                </AvatarGroup>
                <span className="text-[13.5px] font-bold text-[#ABABAD] ml-0.5">
                  11,629
                </span>
              </div>
              
              <span className="h-4 w-px bg-[#2A2D31]" />
              
              <div className="flex items-center gap-1.5">
                <button type="button" className="p-1.5 hover:bg-white/5 rounded text-[#ABABAD] hover:text-white transition-colors cursor-pointer">
                  <X className="size-4" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5 custom-scrollbar">
            {/* Tuesday, July 16th */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#2A2D31]" />
              </div>
              <span className="relative flex items-center gap-1 rounded-full border border-[#2A2D31] bg-[#1A1D21] px-3.5 py-1 text-xs font-bold text-[#ABABAD] shadow-sm">
                Tuesday, July 16th
                <ChevronDown className="size-3 text-[#ABABAD]" />
              </span>
            </div>

            {/* Message 1 */}
            <div className="flex gap-3 group hover:bg-[#222529]/50 p-1 rounded transition-colors duration-100">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/chan.png" alt="Chan" />
                <AvatarFallback className="bg-amber-700 text-white font-bold">CH</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-[#F8F8F8] cursor-pointer hover:underline">
                    Chan
                  </span>
                  <span className="text-[12px] text-[#ABABAD]">4:49 PM</span>
                </div>
                <p className="text-[15px] text-[#D1D2D3] leading-relaxed select-text mt-0.5">Anyone in Boston?</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Message 2 with interactive thread peek */}
            <div className="flex gap-3 group hover:bg-[#222529]/50 p-1 rounded transition-colors duration-100">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/tiny.png" alt="Tiny" />
                <AvatarFallback className="bg-teal-800 text-white font-bold">TM</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-[#F8F8F8] cursor-pointer hover:underline">
                    Tiny Malviya
                  </span>
                  <span className="text-[12px] text-[#ABABAD]">4:49 PM</span>
                </div>
                <p className="text-[15px] text-[#D1D2D3] leading-relaxed select-text mt-0.5">Anyone in Fort miami area?</p>
                
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>

                {/* Inline thread preview with Hover Peek */}
                <div 
                  onMouseEnter={handleTriggerEnter}
                  onMouseLeave={handleTriggerLeave}
                  className="mt-2.5 flex items-center gap-2 text-[13px] relative inline-flex cursor-pointer transition-all duration-150"
                >
                  <AvatarGroup className="-space-x-1 shrink-0">
                    <Avatar size="sm" className="size-5 ring-1 ring-[#1A1D21]">
                      <AvatarImage src="/lizzy.png" />
                      <AvatarFallback className="bg-amber-700 text-white">L</AvatarFallback>
                    </Avatar>
                    <Avatar size="sm" className="size-5 ring-1 ring-[#1A1D21]">
                      <AvatarImage src="/jordan.png" />
                      <AvatarFallback className="bg-orange-800 text-white">T</AvatarFallback>
                    </Avatar>
                  </AvatarGroup>
                  <button type="button" className="font-semibold text-[#36C5F0] hover:underline">
                    4 replies
                  </button>
                  <span className="text-[#ABABAD]">Last reply today at 8:43 AM</span>

                  {/* Floating Peek Card */}
                  {showPreview && (
                    <div 
                      className="absolute top-6 left-0 w-[320px] rounded-lg border border-[#3A3D41] bg-[#1E1F22] shadow-2xl p-3 cursor-default text-[#D1D2D3] animate-in fade-in slide-in-from-top-2 duration-200 z-50"
                      onMouseEnter={handleTriggerEnter}
                      onMouseLeave={handleTriggerLeave}
                    >
                      <div className="flex items-center justify-between border-b border-[#2A2D31] pb-2 mb-2">
                        <span className="text-[11px] font-bold text-[#ABABAD] uppercase tracking-wider">Thread Peek</span>
                        <span className="text-[11px] text-[#ABABAD]">4 replies</span>
                      </div>
                      
                      {/* Compact Scrollable List */}
                      <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1 custom-scrollbar">
                        {peekReplies.map((reply, i) => (
                          <div key={i} className="flex gap-2 text-[13px]">
                            <Avatar size="sm" className="size-6 shrink-0 mt-0.5">
                              <AvatarImage src={reply.avatar} />
                              <AvatarFallback className={cn(reply.color, "text-white text-[9px]")}>{reply.initials}</AvatarFallback>
                            </Avatar>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-semibold text-white truncate max-w-[90px]">{reply.name}</span>
                                <span className="text-[10px] text-[#ABABAD]">{reply.time}</span>
                              </div>
                              <p className="text-[12.5px] text-[#D1D2D3]/90 mt-0.5 leading-snug break-words">
                                {reply.text}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Footer Open Link */}
                      <div className="border-t border-[#2A2D31] pt-2 mt-2 flex justify-end">
                        <button 
                          type="button" 
                          className="text-[12px] font-bold text-[#36C5F0] hover:underline flex items-center gap-0.5"
                          onClick={(e) => {
                            e.stopPropagation()
                            setShowPreview(false)
                          }}
                        >
                          Open thread &rarr;
                        </button>
                      </div>

                      {/* Quick Reply Form inside the Peek Card */}
                      <form onSubmit={handleSendQuickReply} className="mt-2 flex items-center gap-1.5 border-t border-[#2A2D31]/30 pt-2.5">
                        <input
                          type="text"
                          value={quickReplyText}
                          onChange={(e) => setQuickReplyText(e.target.value)}
                          placeholder="Reply..."
                          className="flex-1 bg-[#1A1D21] border border-[#2A2D31] rounded-md px-2.5 py-1 text-[12.5px] text-[#D1D2D3] placeholder:text-white/30 focus:outline-none focus:border-[#36C5F0]"
                          onClick={(e) => e.stopPropagation()}
                        />
                        <button
                          type="submit"
                          className="flex size-7 items-center justify-center rounded bg-[#1164A3] text-white hover:bg-[#1264A3] transition-colors shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                          disabled={!quickReplyText.trim()}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <SendHorizontal className="size-3.5" />
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tuesday, July 20th */}
            <div className="relative flex items-center justify-center pt-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#2A2D31]" />
              </div>
              <span className="relative flex items-center gap-1 rounded-full border border-[#2A2D31] bg-[#1A1D21] px-3.5 py-1 text-xs font-bold text-[#ABABAD] shadow-sm">
                Tuesday, July 20th
                <ChevronDown className="size-3 text-[#ABABAD]" />
              </span>
            </div>

            {/* Message 3 */}
            <div className="flex gap-3 group hover:bg-[#222529]/50 p-1 rounded transition-colors duration-100">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/chan.png" alt="Chan" />
                <AvatarFallback className="bg-amber-700 text-white font-bold">CH</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-[#F8F8F8] cursor-pointer hover:underline">
                    Chan
                  </span>
                  <span className="text-[12px] text-[#ABABAD]">4:49 PM</span>
                </div>
                <p className="text-[15px] text-[#D1D2D3] leading-relaxed select-text mt-0.5">Anyone in Boston?</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Message 4 */}
            <div className="flex gap-3 group hover:bg-[#222529]/50 p-1 rounded transition-colors duration-100">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/jordan.png" alt="Tommy" />
                <AvatarFallback className="bg-orange-800 text-white font-bold">TL</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-[#F8F8F8] cursor-pointer hover:underline">
                    Tommy lee
                  </span>
                  <span className="text-[12px] text-[#ABABAD]">4:49 PM</span>
                </div>
                <p className="text-[15px] text-[#D1D2D3] leading-relaxed select-text mt-0.5">Anyone in Boston?</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Tuesday, July 25th */}
            <div className="relative flex items-center justify-center pt-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#2A2D31]" />
              </div>
              <span className="relative flex items-center gap-1 rounded-full border border-[#2A2D31] bg-[#1A1D21] px-3.5 py-1 text-xs font-bold text-[#ABABAD] shadow-sm">
                Tuesday, July 25th
                <ChevronDown className="size-3 text-[#ABABAD]" />
              </span>
            </div>

            {/* Message 5 with hover panel & preview card */}
            <div className="relative flex gap-3 group bg-[#222529]/25 hover:bg-[#222529]/50 p-2 rounded border border-[#2A2D31]/30 transition-colors duration-100">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/mary.png" alt="Mary" />
                <AvatarFallback className="bg-sky-800 text-white font-bold">MH</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-[#F8F8F8] cursor-pointer hover:underline">
                    Mary Heer
                  </span>
                  <span className="text-[12px] text-[#ABABAD]">2:49 PM</span>
                </div>
                <p className="text-[15px] text-[#D1D2D3] leading-relaxed select-text mt-0.5">Anyone in Belfast or around?</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>

                {/* Thread preview card container */}
                <div className="mt-3 max-w-lg rounded-md border border-[#2A2D31] bg-[#222529]/40 hover:bg-[#222529]/80 transition-colors p-2.5 flex items-center justify-between cursor-pointer">
                  <div className="flex items-center gap-2 text-[13px]">
                    <AvatarGroup className="-space-x-1">
                      <Avatar size="sm" className="size-5 ring-1 ring-[#1A1D21]">
                        <AvatarImage src="/lizzy.png" />
                        <AvatarFallback className="bg-amber-700 text-white">L</AvatarFallback>
                      </Avatar>
                      <Avatar size="sm" className="size-5 ring-1 ring-[#1A1D21]">
                        <AvatarImage src="/jordan.png" />
                        <AvatarFallback className="bg-orange-800 text-white">T</AvatarFallback>
                      </Avatar>
                    </AvatarGroup>
                    <span className="font-semibold text-[#36C5F0]">4 replies</span>
                    <span className="text-[#ABABAD]">View thread</span>
                  </div>
                  <ChevronRight className="size-4 text-[#ABABAD]" />
                </div>
              </div>

              {/* Floating Action Menu aligned on the top right */}
              <div className="absolute right-4 -top-3.5 flex items-center gap-0.5 rounded-md border border-[#2A2D31] bg-[#1A1D21] p-0.5 shadow-md">
                <button type="button" className="p-1.5 hover:bg-white/5 rounded text-[#ABABAD] hover:text-white transition-colors cursor-pointer"><Smile className="size-4" /></button>
                <button type="button" className="p-1.5 hover:bg-white/5 rounded text-[#ABABAD] hover:text-white transition-colors cursor-pointer"><MessagesSquare className="size-4" /></button>
                <button type="button" className="p-1.5 hover:bg-white/5 rounded text-[#ABABAD] hover:text-white transition-colors cursor-pointer"><SendHorizontal className="size-4" /></button>
                <button type="button" className="p-1.5 hover:bg-white/5 rounded text-[#ABABAD] hover:text-white transition-colors cursor-pointer"><Bookmark className="size-4" /></button>
                <button type="button" className="p-1.5 hover:bg-white/5 rounded text-[#ABABAD] hover:text-white transition-colors cursor-pointer"><MoreHorizontal className="size-4" /></button>
              </div>
            </div>

            {/* Message 6 */}
            <div className="flex gap-3 group hover:bg-[#222529]/50 p-1 rounded transition-colors duration-100">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/robnilas.png" alt="Robnilas" />
                <AvatarFallback className="bg-slate-700 text-white font-bold">RO</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-bold text-[15px] text-[#F8F8F8] cursor-pointer hover:underline">
                    robnilas
                  </span>
                  <span className="text-[12px] text-[#ABABAD]">4:49 PM</span>
                </div>
                <p className="text-[15px] text-[#D1D2D3] leading-relaxed select-text mt-0.5">Anyone in Boston?</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Composer */}
          <div className="mx-5 mb-5 shrink-0 rounded-xl border border-[#2A2D31] bg-[#1A1D21] shadow-sm">
            {/* Top Toolbar */}
            <div className="flex items-center gap-1 border-b border-[#2A2D31] px-2 py-1.5 bg-[#222529]/60 rounded-t-xl">
              <ToolbarButton icon={Bold} />
              <ToolbarButton icon={Italic} />
              <ToolbarButton icon={Strikethrough} />
              <span className="mx-1 h-4 w-px bg-[#2A2D31]" />
              <ToolbarButton icon={Link2} />
              <span className="mx-1 h-4 w-px bg-[#2A2D31]" />
              <ToolbarButton icon={ListOrdered} />
              <ToolbarButton icon={List} />
              <span className="mx-1 h-4 w-px bg-[#2A2D31]" />
              <ToolbarButton icon={Quote} />
              <span className="mx-1 h-4 w-px bg-[#2A2D31]" />
              <ToolbarButton icon={Code} />
              <ToolbarButton icon={Code2} />
            </div>

            {/* Input Text Area */}
            <div className="relative">
              <textarea
                className="w-full resize-none border-0 bg-transparent px-4 py-3 text-[15px] text-[#D1D2D3] placeholder:text-white/30 focus:outline-none focus:ring-0 min-h-[64px]"
                defaultValue="Hi, I am from Mumbai"
                rows={2}
              />
            </div>

            {/* Bottom Actions Bar */}
            <div className="flex items-center justify-between px-3 py-2 bg-transparent rounded-b-xl">
              <div className="flex items-center gap-1 text-[#ABABAD]">
                <button type="button" className="flex size-7 items-center justify-center rounded hover:bg-white/5 transition-colors"><Plus className="size-4.5" /></button>
                <div className="h-4 w-px bg-[#2A2D31] mx-1" />
                <button type="button" className="flex size-7 items-center justify-center rounded text-sm font-bold hover:bg-white/5 transition-colors">Aa</button>
                <button type="button" className="flex size-7 items-center justify-center rounded hover:bg-white/5 transition-colors"><Smile className="size-4.5" /></button>
                <button type="button" className="flex size-7 items-center justify-center rounded hover:bg-white/5 transition-colors"><AtSign className="size-4.5" /></button>
                <button type="button" className="flex size-7 items-center justify-center rounded hover:bg-white/5 transition-colors"><Video className="size-4.5" /></button>
                <button type="button" className="flex size-7 items-center justify-center rounded hover:bg-white/5 transition-colors"><Mic className="size-4.5" /></button>
                <div className="h-4 w-px bg-[#2A2D31] mx-1" />
                <button type="button" className="flex size-7 items-center justify-center rounded hover:bg-white/5 transition-colors"><SquarePen className="size-4.5" /></button>
              </div>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded bg-[#1164A3] text-white hover:bg-[#1264A3] transition-colors"
                >
                  <SendHorizontal className="size-4" />
                </button>
                <button
                  type="button"
                  className="flex size-7 items-center justify-center rounded hover:bg-white/5 text-[#ABABAD] transition-colors"
                >
                  <ChevronDown className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Thread Side Panel (Right) */}
        <div className="flex w-[390px] shrink-0 flex-col bg-[#1A1D21] border-l border-[#2A2D31]">
          {/* Header */}
          <div className="flex h-[52px] shrink-0 items-center justify-between border-b border-[#2A2D31] px-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-[16px] text-white">Thread</span>
              <span className="text-[12px] text-[#ABABAD]">#12-community-meetups</span>
            </div>
            
            <div className="flex items-center gap-1 text-[#ABABAD]">
              <button type="button" className="p-1.5 hover:bg-white/5 rounded hover:text-white transition-colors cursor-pointer">
                <PanelRight className="size-4" strokeWidth={2.5} />
              </button>
              <button type="button" className="p-1.5 hover:bg-white/5 rounded hover:text-white transition-colors cursor-pointer">
                <X className="size-4" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* Thread Content */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 custom-scrollbar">
            
            {/* Thread Digest / AI Summary Card (shown for mock threads > 15 replies) */}
            {mockThreadReplyCount > 15 && showSummary && (
              <div className="relative rounded-lg border border-[#4D2D52] bg-[#2D1B30] p-3 mb-4 text-[13px] text-[#E0D0E3] shadow-md animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#E01E5A]">
                    <Pin className="size-3 rotate-45" />
                    <span>Summary</span>
                    <span className="rounded bg-[#E01E5A]/15 px-1.5 py-0.5 text-[9px] text-[#E01E5A] tracking-wider uppercase font-semibold">
                      AI Generated
                    </span>
                  </div>
                  <button 
                    type="button" 
                    onClick={() => setShowSummary(false)}
                    className="p-0.5 rounded hover:bg-white/10 text-white/40 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
                <p className="text-[13px] leading-relaxed text-[#D1C9D2] pr-4 select-text">
                  Team decided to launch Friday instead of Monday, pending QA sign-off.
                </p>
              </div>
            )}

            {/* Lizzie Lisa Parent Message */}
            <div className="flex gap-3 p-1 rounded hover:bg-[#222529]/30 transition-colors">
              <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                <AvatarImage src="/lizzy.png" alt="Lizzie Lisa" />
                <AvatarFallback className="bg-amber-600 text-white font-bold">LL</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="font-bold text-[14px] text-white hover:underline cursor-pointer">
                    Lizzie Lisa
                  </span>
                  <span className="text-[11px] text-[#ABABAD]">20 hours ago</span>
                </div>
                <p className="text-[14px] text-[#D1D2D3] leading-relaxed mt-0.5 select-text">
                  Btw, getting this messaging on this Slack instance not sure if anybody the team needs to see this, or perhaps you did a trial and are just waiting for it to run down?
                </p>
                <div className="mt-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    className="flex items-center gap-1 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    <span>👍</span>
                    <span className="text-xs font-bold text-[#ABABAD]">1</span>
                  </button>
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                  >
                    <SmilePlus className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Replies Divider (Mocked to 18 replies) */}
            <div className="relative flex items-center justify-center py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#2A2D31]" />
              </div>
              <span className="relative bg-[#1A1D21] px-3 text-xs text-[#ABABAD] font-semibold">
                {mockThreadReplyCount} replies
              </span>
            </div>

            {/* List of Replies rendered dynamically */}
            <div className="space-y-4">
              {THREAD_REPLIES.map((reply, i) => (
                <div key={i} className="flex gap-3 p-1 rounded hover:bg-[#222529]/30 transition-colors">
                  <Avatar size="lg" className="mt-0.5 ring-1 ring-white/5 shrink-0">
                    <AvatarImage src={reply.avatar} alt={reply.name} />
                    <AvatarFallback className={cn(reply.color, "text-white font-bold")}>{reply.initials}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-bold text-[14px] text-white hover:underline cursor-pointer">
                        {reply.name}
                      </span>
                      <span className="text-[11px] text-[#ABABAD]">{reply.time}</span>
                    </div>
                    <p className="text-[14px] text-[#D1D2D3] leading-relaxed mt-0.5 select-text">
                      {reply.text}
                    </p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <button
                        type="button"
                        className="flex items-center gap-1 rounded-full border border-[#3A3D41] bg-[#222529] px-2 py-0.5 hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <span>👍</span>
                        <span className="text-xs font-bold text-[#ABABAD]">1</span>
                      </button>
                      <button
                        type="button"
                        className="flex size-6 items-center justify-center rounded-full border border-[#3A3D41] text-[#ABABAD] hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
                      >
                        <SmilePlus className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Thread Composer */}
          <div className="p-3 border-t border-[#2A2D31] bg-[#1A1D21]">
            <div className="rounded-xl border border-[#2A2D31] bg-[#1A1D21] shadow-sm">
              {/* Composer Toolbar */}
              <div className="flex items-center gap-1 border-b border-[#2A2D31] px-2 py-1.5 bg-[#222529]/60 rounded-t-xl">
                <ToolbarButton icon={Bold} />
                <ToolbarButton icon={Italic} />
                <ToolbarButton icon={Strikethrough} />
                <span className="mx-1 h-3.5 w-px bg-[#2A2D31]" />
                <ToolbarButton icon={Link2} />
                <span className="mx-1 h-3.5 w-px bg-[#2A2D31]" />
                <ToolbarButton icon={ListOrdered} />
                <ToolbarButton icon={List} />
                <span className="mx-1 h-3.5 w-px bg-[#2A2D31]" />
                <ToolbarButton icon={Quote} />
                <span className="mx-1 h-3.5 w-px bg-[#2A2D31]" />
                <button type="button" className="flex size-7 items-center justify-center rounded text-[#ABABAD] hover:bg-white/5"><MoreHorizontal className="size-4" /></button>
              </div>

              {/* Composer Textarea */}
              <div className="relative p-3">
                <textarea
                  className="w-full resize-none border-0 bg-transparent text-[14px] text-[#D1D2D3] placeholder:text-white/30 focus:outline-none focus:ring-0 min-h-[48px]"
                  defaultValue="Hi, I am from Mumbai"
                  rows={2}
                />
              </div>

              {/* Checkbox option */}
              <div className="flex items-center gap-2 px-3 pb-2 text-[12px] text-[#ABABAD]">
                <input
                  type="checkbox"
                  id="send-also-channel"
                  className="rounded border-[#3A3D41] bg-[#222529] text-[#1164A3] focus:ring-0 cursor-pointer"
                />
                <label htmlFor="send-also-channel" className="cursor-pointer">
                  Also send to <span className="font-semibold text-white/80">#lipsum</span>
                </label>
              </div>

              {/* Composer Bottom Actions */}
              <div className="flex items-center justify-between px-3 py-2 bg-transparent rounded-b-xl border-t border-[#2A2D31]/30">
                <div className="flex items-center gap-0.5 text-[#ABABAD]">
                  <button type="button" className="flex size-6 items-center justify-center rounded hover:bg-white/5"><Plus className="size-4" /></button>
                  <button type="button" className="flex size-6 items-center justify-center rounded hover:bg-white/5 text-[12px] font-bold">Aa</button>
                  <button type="button" className="flex size-6 items-center justify-center rounded hover:bg-white/5"><Smile className="size-4" /></button>
                  <button type="button" className="flex size-6 items-center justify-center rounded hover:bg-white/5"><AtSign className="size-4" /></button>
                  <button type="button" className="flex size-6 items-center justify-center rounded hover:bg-white/5"><MoreHorizontal className="size-4" /></button>
                </div>

                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    className="flex size-6 items-center justify-center rounded bg-[#1164A3] text-white hover:bg-[#1264A3]"
                  >
                    <SendHorizontal className="size-3.5" />
                  </button>
                  <button type="button" className="flex size-6 items-center justify-center rounded hover:bg-white/5 text-[#ABABAD]">
                    <ChevronDown className="size-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function FileTextIcon() {
  return (
    <svg className="size-4 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  )
}
