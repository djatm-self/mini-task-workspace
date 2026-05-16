type EmptyStateProps = {
  title?: string;
  description?: string;
};

// 通用空状态：跨模块展示无数据提示。
export function EmptyState({ title = '暂无数据', description = '换个条件试试看。' }: EmptyStateProps) {
  return (
    <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white/75 p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900/60">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-2xl dark:bg-amber-300/20">
        ∅
      </div>
      <p className="mt-4 text-lg font-black text-slate-900 dark:text-white">{title}</p>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p>
    </div>
  );
}
