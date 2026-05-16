import { FormEvent, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { mockLogin } from '../../features/auth/api';
import { useAuthStore } from '../../stores/authStore';

// 登录页：调用 auth API，成功后把 token/user 写入 authStore 并跳转。
export function LoginPage() {
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('123456');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ?? '/tasks';

  useEffect(() => {
    document.title = '登录 - Mini Task Workspace';
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const auth = await mockLogin({ username, password });
      login(auth);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#f6efe1] text-slate-950 dark:bg-slate-950 dark:text-white">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-teal-300/40 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-orange-300/30 blur-3xl" />
      <main className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="animate-soft-rise">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-teal-700">React Enterprise Demo</p>
          <h1 className="mt-5 font-display text-5xl font-black leading-tight tracking-tight md:text-7xl">
            小而完整的任务工作台。
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            用少量页面覆盖路由、全局状态、请求封装、服务端状态、Tailwind、hooks 分层、防抖与节流。
          </p>
          <Link className="mt-8 inline-flex rounded-full border border-slate-300 px-5 py-3 text-sm font-black hover:bg-white dark:border-slate-700 dark:hover:bg-slate-900" to="/tasks">
            直接访问任务页会触发登录保护
          </Link>
        </section>

        <form className="animate-soft-rise rounded-[2rem] border border-white/70 bg-white/80 p-8 shadow-card backdrop-blur dark:border-slate-800 dark:bg-slate-900/80" onSubmit={handleSubmit}>
          <h2 className="font-display text-3xl font-black">模拟登录</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">任意用户名和密码都可登录，接口来自 features/auth/api.ts。</p>

          <label className="mt-8 block">
            <span className="text-sm font-black">用户名</span>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
          <label className="mt-5 block">
            <span className="text-sm font-black">密码</span>
            <input
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold outline-none focus:border-teal-500 dark:border-slate-700 dark:bg-slate-950"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error ? <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-bold text-rose-700">{error}</p> : null}

          <button className="mt-8 w-full rounded-2xl bg-slate-950 px-5 py-4 font-black text-white transition hover:-translate-y-0.5 hover:shadow-card disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950" disabled={submitting}>
            {submitting ? '登录中...' : '登录并进入任务台'}
          </button>
        </form>
      </main>
    </div>
  );
}
