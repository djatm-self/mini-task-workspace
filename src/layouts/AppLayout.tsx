import { useBoolean } from 'ahooks';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppStore } from '../stores/appStore';
import { useAuthStore } from '../stores/authStore';

const navItems = [
  { to: '/tasks', label: '任务台' },
  { to: '/settings', label: '设置' },
];

function navClass({ isActive }: { isActive: boolean }) {
  return `rounded-2xl px-4 py-3 text-sm font-black transition ${
    isActive
      ? 'bg-slate-950 text-white shadow-lg shadow-slate-950/20 dark:bg-white dark:text-slate-950'
      : 'text-slate-500 hover:bg-white/80 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
  }`;
}

// 主布局：负责侧边栏、顶部栏和内容区，不请求具体业务数据。
export function AppLayout() {
  const [mobileOpen, { toggle: toggleMobileOpen }] = useBoolean(false);
  const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed);
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);
  const user = useAuthStore((state) => state.user);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.20),_transparent_32rem),linear-gradient(135deg,_#f8f3e8_0%,_#f7fafc_48%,_#e7f6f2_100%)] text-slate-950 dark:bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.16),_transparent_28rem),linear-gradient(135deg,_#0f172a_0%,_#111827_52%,_#052e2b_100%)] dark:text-white">
      <div className="flex min-h-screen">
        <aside
          className={`fixed inset-y-0 left-0 z-30 hidden border-r border-white/60 bg-white/70 p-4 backdrop-blur-xl transition-all dark:border-slate-700/80 dark:bg-slate-950/60 lg:block ${
            sidebarCollapsed ? 'w-24' : 'w-72'
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-500 font-display text-xl font-black text-white shadow-lg shadow-teal-500/30">
                  M
                </div>
                {!sidebarCollapsed ? <span className="font-display text-2xl font-black tracking-tight">Mini Task</span> : null}
              </div>
              <button className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-black dark:bg-slate-800" onClick={toggleSidebar}>
                {sidebarCollapsed ? '>' : '<'}
              </button>
            </div>
            <nav className="mt-10 grid gap-2">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={navClass}>
                  {sidebarCollapsed ? item.label.slice(0, 1) : item.label}
                </NavLink>
              ))}
            </nav>
            {!sidebarCollapsed ? (
              <div className="mt-auto rounded-[1.5rem] bg-slate-950 p-5 text-white dark:bg-white dark:text-slate-950">
                <p className="text-xs font-black uppercase tracking-[0.22em] opacity-60">Signed in</p>
                <p className="mt-2 font-display text-xl font-black">{user?.name}</p>
                <p className="mt-1 truncate text-sm opacity-70">{user?.email}</p>
              </div>
            ) : null}
          </div>
        </aside>

        <div className={`flex min-h-screen flex-1 flex-col transition-all ${sidebarCollapsed ? 'lg:pl-24' : 'lg:pl-72'}`}>
          <header className="sticky top-0 z-20 border-b border-white/60 bg-white/55 px-5 py-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/50 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <button className="rounded-2xl bg-slate-950 px-4 py-2 text-sm font-black text-white dark:bg-white dark:text-slate-950 lg:hidden" onClick={toggleMobileOpen}>
                菜单
              </button>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] text-teal-700 dark:text-teal-200">Workspace</p>
                <h1 className="font-display text-2xl font-black tracking-tight">极简任务工作台</h1>
              </div>
              <div className="hidden rounded-full border border-white/70 bg-white/75 px-4 py-2 text-sm font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 md:block">
                {user?.name} · {user?.role}
              </div>
            </div>
            {mobileOpen ? (
              <nav className="mt-4 grid gap-2 rounded-[1.5rem] bg-white p-3 shadow-card dark:bg-slate-900 lg:hidden">
                {navItems.map((item) => (
                  <NavLink key={item.to} to={item.to} className={navClass} onClick={toggleMobileOpen}>
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            ) : null}
          </header>

          <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
