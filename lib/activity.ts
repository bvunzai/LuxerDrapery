import { ActivityModel } from "@/lib/models";
import type { ActivityItem, ActivityType } from "@/lib/types";
import { nowLocale } from "@/lib/utils";

export async function logActivity(type: ActivityType, text: string): Promise<ActivityItem> {
  const time = nowLocale();
  await ActivityModel.create({ type, text, time });
  return { type, text, time };
}

export async function getRecentActivity(limit = 100): Promise<ActivityItem[]> {
  const items = await ActivityModel.find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  return items.map(({ type, text, time }) => ({ type, text, time }));
}
