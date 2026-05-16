import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../stores/appStore';
import { useAuthStore } from '../../stores/authStore';

// 设置页：展示用户信息，操作 theme/sidebarCollapsed/logout 这些全局客户端状态。
export function SettingsPage() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const theme = useAppStore((state) => state.theme);
  const sidebarCollapsed = useAppStore((state) => state.sidebarCollapsed);
  const toggleTheme = useAppStore((state) => state.toggleTheme);
  const toggleSidebar = useAppStore((state) => state.toggleSidebar);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = '设置 - Mini Task Workspace';
  }, []);

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <section className="animate-soft-rise">
      <div className="mb-6">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-teal-700 dark:text-teal-200">Settings</p>
        <h2 className="mt-2 font-display text-4xl font-black tracking-tight">设置</h2>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">这里演示 Zustand persist 管理刷新后需要保留的全局客户端状态。</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Current User</p>
          <h3 className="mt-4 font-display text-3xl font-black">{user?.name}</h3>
          <p className="mt-2 text-sm font-bold text-slate-500 dark:text-slate-300">{user?.email}</p>
          <p className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-200">{user?.role}</p>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
          <p className="text-xs font-black uppercase tracking-[0.24em] text-slate-400">Global Preferences</p>
          <div className="mt-5 grid gap-3">
            <button className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4 text-left font-black hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800" onClick={toggleTheme}>
              <span>主题</span>
              <span>{theme === 'light' ? '浅色' : '深色'}</span>
            </button>
            <button className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-4 text-left font-black hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800" onClick={toggleSidebar}>
              <span>侧边栏</span>
              <span>{sidebarCollapsed ? '已折叠' : '已展开'}</span>
            </button>
            <button className="rounded-2xl bg-rose-600 px-4 py-4 font-black text-white hover:bg-rose-500" onClick={handleLogout}>
              退出登录
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
