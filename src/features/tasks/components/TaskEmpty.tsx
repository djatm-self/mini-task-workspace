import { EmptyState } from '../../../components/EmptyState';

// 任务模块空状态：业务文案归属于 tasks feature。
export function TaskEmpty() {
  return <EmptyState title="没有匹配的任务" description="调整关键词或状态筛选，列表会由 TanStack Query 自动刷新。" />;
}
