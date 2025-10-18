"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { projects, clients } from "@/data/projects"
import { X } from "lucide-react"

export default function Portfolio() {
  const [emailCopied, setEmailCopied] = useState(false)
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [columnCount, setColumnCount] = useState<number | null>(null)
  const [fullscreenProject, setFullscreenProject] = useState<number | null>(null)
  const [filteredProjects, setFilteredProjects] = useState(projects)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileTagMenuOpen, setMobileTagMenuOpen] = useState(false)

  // Get unique clients and tags
  const clientNames = ["ALL", ...new Set(projects.map((p) => p.client))].sort((a, b) =>
    a === "ALL" ? -1 : b === "ALL" ? 1 : a.localeCompare(b),
  )
  const disciplines = ["ALL", ...new Set(projects.flatMap((p) => p.tags))].sort((a, b) =>
    a === "ALL" ? -1 : b === "ALL" ? 1 : a.localeCompare(b),
  )

  // Check if selected tag is a client
  const isClientSelected = selectedTag && clientNames.includes(selectedTag)

  // Filter projects based on selected tag
  useEffect(() => {
    if (!selectedTag || selectedTag === "ALL") {
      setFilteredProjects(projects)
    } else {
      const filtered = projects.filter(
        (project) => project.client === selectedTag || project.tags.includes(selectedTag),
      )
      setFilteredProjects(filtered)
    }
  }, [selectedTag])

  // Disable scroll when fullscreen is open
  useEffect(() => {
    if (fullscreenProject !== null) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [fullscreenProject])

  useEffect(() => {
    // Remove the resize handler that was forcing column count changes
  }, [])

  const handleTagClick = (tag: string) => {
    setSelectedTag(selectedTag === tag ? null : tag)
  }

  const openFullscreen = (index: number) => {
    setFullscreenProject(index)
  }

  const navigateProject = (direction: "prev" | "next") => {
    if (fullscreenProject === null) return

    const newIndex =
      direction === "prev"
        ? (fullscreenProject - 1 + filteredProjects.length) % filteredProjects.length
        : (fullscreenProject + 1) % filteredProjects.length

    setFullscreenProject(newIndex)
  }

  const closeFullscreen = () => {
    setFullscreenProject(null)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-white scroll-smooth">
      {/* Fixed Logo and CTA Container */}
      <div className="fixed top-6 left-6 z-20 flex flex-col gap-4">
        {/* Top: Logo and Name/Title */}
        <div className="flex items-center gap-3">
          <Image src="/rob-wordmark.svg" alt="Rob Figueredo Logo" width={32} height={32} className="w-8 h-8" />
          <div className="text-sm" style={{ fontFamily: "Baskerville Libre, serif", lineHeight: "1.2" }}>
            <div className="font-medium">Rob Figueredo</div>
            <div className="text-gray-600">Designer and Creative Director</div>
          </div>
        </div>

        {/* Bottom: Email Button */}
        <button
          onClick={() => {
            navigator.clipboard.writeText("robdaniels.design@gmail.com")
            setEmailCopied(true)
            setTimeout(() => setEmailCopied(false), 2000)
          }}
          className="px-4 py-2 bg-[#FF003C] text-white text-sm hover:bg-red-700 transition-colors w-full border-0 rounded-md uppercase font-medium"
        >
          {emailCopied ? "Copied!" : "Copy Email"}
        </button>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-10 px-6 py-8 pb-12">
        <div className="flex justify-between items-start mb-12">
          {/* Empty left side */}
          <div></div>

          {/* Right side with View and Navigation - Hidden on mobile */}
          <div className="hidden sm:flex items-start gap-16">
            {/* View Slider */}
            <div className="flex flex-col gap-3 text-right mb-0">
              <span className="text-xs uppercase tracking-wider text-gray-500 mb-2">View</span>
              <input
                type="range"
                min="1"
                max="5"
                value={columnCount || (typeof window !== "undefined" && window.innerWidth >= 768 ? 3 : 3)}
                onChange={(e) => setColumnCount(Number(e.target.value))}
                className="w-32 h-1 bg-gray-200 appearance-none cursor-pointer slider"
              />
            </div>

            {/* Navigation */}
            <div className="grid grid-cols-2 gap-16">
              {/* Clients */}
              <div className="text-right mx-[-25px]">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-4">Clients</h3>
                <div className="[writing-mode:vertical-rl] space-y-1 ml-auto px-0 mx-0">
                  {clientNames.map((client) => (
                    <button
                      key={client}
                      onClick={() => handleTagClick(client)}
                      className={`group block text-xs transition-colors px-0 mx-[1%] uppercase my-1 ${
                        selectedTag === client ? "text-black" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      <span
                        className={`inline-block w-2 h-2 mr-1 mb-3 transition-colors ${
                          selectedTag === client ? "bg-green-500" : "bg-[#FF003C] group-hover:bg-yellow-500"
                        }`}
                      ></span>
                      {client}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disciplines */}
              <div className="text-right mx-0">
                <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-4">Disciplines</h3>
                <div className="[writing-mode:vertical-rl] space-y-1 ml-auto">
                  {disciplines.map((discipline) => (
                    <button
                      key={discipline}
                      onClick={() => handleTagClick(discipline)}
                      className={`group block text-xs transition-colors px-0 mx-0 uppercase my-1 ${
                        selectedTag === discipline ? "text-black" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      <span
                        className={`inline-block w-2 h-2 mr-1 mb-3 transition-colors ${
                          selectedTag === discipline ? "bg-green-500" : "bg-[#FF003C] group-hover:bg-yellow-500"
                        }`}
                      ></span>
                      {discipline}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Client Description */}
      {isClientSelected && selectedTag && clients[selectedTag] && (
        <div className="px-6 pb-8">
          <div className="border-t border-gray-200 pt-8 max-w-2xl">
            <div className="space-y-4">
              <p className="text-sm text-gray-700 leading-relaxed">{clients[selectedTag].description}</p>
              <div className="text-xs text-gray-500">
                <span className="uppercase tracking-wider">Team: </span>
                {clients[selectedTag].team}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Grid */}
      <main className="px-6 pb-12">
        <div
          className={`grid gap-x-10 md:gap-x-20 gap-y-40 grid-cols-2 ${
            columnCount === null
              ? "sm:grid-cols-3" // Default desktop grid
              : columnCount === 1
                ? "sm:grid-cols-1"
                : columnCount === 2
                  ? "sm:grid-cols-2"
                  : columnCount === 3
                    ? "sm:grid-cols-3"
                    : columnCount === 4
                      ? "sm:grid-cols-4"
                      : "sm:grid-cols-5"
          }`}
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={`${project.title}-${index}`} project={project} onClick={() => openFullscreen(index)} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-gray-100">
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-xs text-neutral-500">© 2025 Harvest Theory Inc.</div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:robdaniels.design@gmail.com"
              className="text-neutral-500 hover:text-neutral-700 transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <a
              href="https://x.com/robably__"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-neutral-700 transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/harvestt_studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-500 hover:text-neutral-700 transition-colors"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="text-xs text-neutral-500 hover:text-neutral-700 transition-colors cursor-pointer flex items-center gap-1"
          >
            ↑ Back to top
          </button>
        </div>
      </footer>
      {/* Mobile Tag Menu Button - Only visible on mobile */}
      <button
        onClick={() => setMobileTagMenuOpen(true)}
        className="sm:hidden fixed bottom-6 right-6 px-4 py-2 bg-[#FF003C] text-white text-sm hover:bg-red-700 transition-colors border-0 rounded-md uppercase font-medium z-50"
      >
        Tags
      </button>

      {/* Mobile Tag Menu Overlay - Only visible on mobile */}
      {mobileTagMenuOpen && (
        <div className="sm:hidden fixed inset-0 bg-white z-40 flex flex-col">
          {/* Close Button */}
          <div className="flex justify-end p-6">
            <button
              onClick={() => setMobileTagMenuOpen(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Menu Content */}
          <div className="flex-1 px-4 pb-4 overflow-y-auto">
            <div className="space-y-6">
              {/* Clients Section */}
              <div>
                <h3 className="text-sm font-medium text-neutral-500 mb-3 uppercase tracking-wider">Client Tags</h3>
                <div className="space-y-0">
                  {clientNames.map((client) => (
                    <button
                      key={client}
                      onClick={() => {
                        handleTagClick(client)
                        setMobileTagMenuOpen(false)
                      }}
                      className={`block text-sm py-1 px-2 transition-colors w-full text-left leading-tight ${
                        selectedTag === client ? "text-black font-medium" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      {client}
                    </button>
                  ))}
                </div>
              </div>

              {/* Disciplines Section */}
              <div>
                <h3 className="text-sm font-medium text-neutral-500 mb-3 uppercase tracking-wider">Discipline Tags</h3>
                <div className="space-y-0">
                  {disciplines.map((discipline) => (
                    <button
                      key={discipline}
                      onClick={() => {
                        handleTagClick(discipline)
                        setMobileTagMenuOpen(false)
                      }}
                      className={`block text-sm py-1 px-2 transition-colors w-full text-left leading-tight ${
                        selectedTag === discipline ? "text-black font-medium" : "text-gray-400 hover:text-gray-600"
                      }`}
                    >
                      {discipline}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Fullscreen Viewer */}
      {fullscreenProject !== null && (
        <FullscreenViewer
          project={filteredProjects[fullscreenProject]}
          onClose={closeFullscreen}
          onNavigate={navigateProject}
        />
      )}
    </div>
  )
}

function ProjectCard({
  project,
  onClick,
}: {
  project: (typeof projects)[0]
  onClick: () => void
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="cursor-pointer group flex flex-col justify-between h-full"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="w-full bg-gray-100 overflow-hidden">
        {project.mediaType === "image" ? (
          <Image
            src={project.src || "/placeholder.svg"}
            alt={project.title}
            width={800}
            height={600}
            loading="lazy"
            className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <video
            src={project.src}
            autoPlay={!isHovered}
            muted
            loop
            playsInline
            className="w-full h-auto object-contain"
          />
        )}
      </div>

      <div className="mt-3">
        <h3 className="text-xs font-light">{project.title}</h3>
      </div>
    </div>
  )
}

function FullscreenViewer({
  project,
  onClose,
  onNavigate,
}: {
  project: (typeof projects)[0]
  onClose: () => void
  onNavigate: (direction: "prev" | "next") => void
}) {
  return (
    <div className="fixed inset-0 bg-black z-40 flex items-center justify-center">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-50 text-white hover:text-gray-300 transition-colors"
      >
        <X size={24} />
      </button>

      {/* Left Navigation Zone */}
      <div
        className="absolute left-0 top-0 w-1/2 h-full z-40 cursor-pointer"
        onClick={() => onNavigate("prev")}
        style={{ cursor: "w-resize" }}
      />

      {/* Right Navigation Zone */}
      <div
        className="absolute right-0 top-0 w-1/2 h-full z-40 cursor-pointer"
        onClick={() => onNavigate("next")}
        style={{ cursor: "e-resize" }}
      />

      {/* Media Content */}
      <div className="relative z-30">
        {project.mediaType === "image" ? (
          <Image
            src={project.src || "/placeholder.svg"}
            alt={project.title}
            width={1200}
            height={800}
            className="max-h-screen max-w-full object-contain"
            priority
          />
        ) : (
          <video
            src={project.src}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="w-[80vw] max-h-[90vh] object-contain"
          />
        )}
      </div>
    </div>
  )
}
