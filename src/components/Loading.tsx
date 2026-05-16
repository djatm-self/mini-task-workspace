type LoadingProps = {
  text?: string;
};

// 通用 Loading：跨模块复用，不包含具体业务逻辑。
export function Loading({ text = '加载中...' }: LoadingProps) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-[2rem] border border-dashed border-slate-200 bg-white/70 p-8 text-slate-500 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-teal-500" />
      <span className="text-sm font-semibold">{text}</span>
    </div>
  );
}
