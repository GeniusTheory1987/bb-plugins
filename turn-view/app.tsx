import type { ExperimentalThreadContextSegmentProps } from "@get-bb/plugin-sdk";
import {
  definePluginApp,
  experimental_Icon as Icon,
  experimental_THREAD_CONTEXT_SEGMENT_GROUPS as groups,
  experimental_useConversationOutline as useConversationOutline,
} from "@get-bb/plugin-sdk/app";

function TurnCount({ threadId }: ExperimentalThreadContextSegmentProps) {
  const { status, items } = useConversationOutline(threadId, "user");
  const count = new Set(items.map((item) => item.messageSeq)).size;
  const label = {
    loading: "轮次 …",
    error: "轮次 —",
    ready: count === 0 ? "0 轮" : `第 ${count} 轮`,
  }[status];
  const title = {
    loading: "正在加载会话历史",
    error: "无法读取完整会话历史",
    ready: "每条用户消息计一轮，包含当前轮。工具调用和分段回复不另计。",
  }[status];

  return (
    <span
      role="status"
      title={title}
      className="flex min-h-6 items-center gap-1 pl-2 whitespace-nowrap text-xs font-medium tabular-nums text-muted-foreground"
    >
      <Icon name="MessageSquare" className="size-3.5" aria-hidden />
      {label}
    </span>
  );
}

export default definePluginApp((app) => {
  app.slots.experimental_threadContextSegment({
    id: "turn-count",
    title: "会话轮数",
    group: groups.thread,
    summary: TurnCount,
  });
});
