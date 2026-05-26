import {
    ShoppingBag,
    ChevronLeft,
  } from "../icons/icon";
  
  function SidebarItem({ icon: Icon, label, active = false }) {
    return (
      <button
        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[15px] transition ${
          active
            ? "bg-zinc-100 text-zinc-900"
            : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
        }`}
      >
        <Icon size={18} strokeWidth={1.8} />
        <span>{label}</span>
      </button>
    );
  }
  
  export default function Sidebar({ mainNav, operationsNav, bottomNav }) {
    return (
      <aside className="hidden w-[290px] shrink-0 flex-col border-r border-zinc-200 bg-white lg:flex">
        <div className="flex h-full flex-col px-5 py-7">
  
          {/* Logo */}
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white">
              <ShoppingBag size={18} />
            </div>
            <h1 className="text-[20px] font-semibold tracking-tight">Apex Store</h1>
          </div>
  
          {/* Main nav */}
          <nav className="space-y-1">
            {mainNav.map((item) => (
              <SidebarItem
                key={item.label}
                icon={item.icon}
                label={item.label}
                active={item.active}
              />
            ))}
          </nav>
  
          {/* Operations */}
          <div className="mt-10">
            <p className="mb-4 px-4 text-sm font-semibold text-zinc-500">
              Operations
            </p>
            <div className="space-y-1">
              {operationsNav.map((item) => (
                <SidebarItem
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                />
              ))}
            </div>
          </div>
  
          {/* Bottom */}
          <div className="mt-auto">
            <div className="mb-5 px-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900">
                <ChevronLeft size={18} />
              </button>
            </div>
  
            <div className="border-t border-zinc-200 pt-5 space-y-1">
              {bottomNav.map((item) => (
                <SidebarItem
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                />
              ))}
            </div>
  
            <div className="mt-5 border-t border-zinc-200 pt-5">
              <div className="flex items-center gap-3 px-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-xl font-semibold text-zinc-900">
                  JC
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-zinc-900">Jane Cooper</p>
                  <p className="text-sm text-zinc-500">jane@apexstore.io</p>
                </div>
              </div>
            </div>
          </div>
  
        </div>
      </aside>
    );
  }