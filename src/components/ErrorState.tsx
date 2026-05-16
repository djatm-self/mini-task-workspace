type ErrorStateProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
};

// 通用错误态：展示错误并可选提供重试入口。
export function ErrorState({ title = '出了一点小问题', message = '请稍后再试', onRetry }: ErrorStateProps) {
  return (
    <div className="rounded-[2rem] border border-rose-200 bg-rose-50/80 p-8 text-rose-900 shadow-sm dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-100">
      <p className="text-lg font-black">{title}</p>
      <p className="mt-2 text-sm opacity-80">{message}</p>
      {onRetry ? (
        <button className="mt-5 rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500" onClick={onRetry}>
          重试
        </button>
      ) : null}
    </div>
  );
}
