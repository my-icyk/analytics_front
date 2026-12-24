import {
  CalendarOutlined,
  ClockCircleOutlined,
  DollarOutlined,
  ShoppingOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { Flex, Typography } from "antd";

import { StatCard } from "@/components/StatCard";
import type { EmployeeStats } from "@/types/hr";
import { formatDecimalHours } from "@/utils/formatDuration";

type Props = {
  stats?: EmployeeStats | Record<string, unknown> | null;
  purchaseLimit?: string | number | null;
};

const toFiniteNumber = (value: unknown): number | null => {
  if (value == null || value === "") return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

const findValue = (value: unknown, key: string): unknown => {
  if (!value || typeof value !== "object") return undefined;

  const record = value as Record<string, unknown>;
  if (key in record) return record[key];

  for (const child of Object.values(record)) {
    if (child && typeof child === "object") {
      const nested = findValue(child, key);
      if (nested !== undefined) return nested;
    }
  }

  return undefined;
};

export function EmployeeStatsCards({ stats, purchaseLimit }: Props) {
  const currentDebt = toFiniteNumber(findValue(stats, "current_debt"));
  const currentPurchases = toFiniteNumber(
    findValue(stats, "current_purchases"),
  );
  const workingHours = toFiniteNumber(findValue(stats, "working_hours"));
  const remainingVacationDays = toFiniteNumber(
    findValue(stats, "remaining_vacation_days"),
  );
  const purchaseLimitNumber = toFiniteNumber(
    purchaseLimit ?? findValue(stats, "purchase_limit"),
  );
  const availableForPurchase =
    purchaseLimitNumber != null && currentPurchases != null
      ? Math.max(0, purchaseLimitNumber - currentPurchases)
      : null;

  const debtStatus =
    currentDebt == null
      ? "Unavailable"
      : currentDebt > 0
        ? "Payable"
        : currentDebt < 0
          ? "Advance"
          : "Settled";
  const debtColor =
    currentDebt == null
      ? "#8c8c8c"
      : currentDebt > 0
        ? "#ff4d4f"
        : currentDebt < 0
          ? "#52c41a"
          : "#8c8c8c";

  const workingHoursStatus =
    workingHours == null
      ? "Unavailable"
      : workingHours < 0
        ? "Behind"
        : workingHours > 0
          ? "Ahead"
          : "On";
  const workingHoursColor =
    workingHours == null
      ? "#8c8c8c"
      : workingHours < 0
        ? "#ff4d4f"
        : workingHours > 0
          ? "#52c41a"
          : "#8c8c8c";

  return (
    <Flex vertical gap={24}>
      <section>
        <Typography.Title level={5} style={{ marginBottom: 12 }}>
          Financial
        </Typography.Title>
        <Flex gap={16} wrap>
          <div style={{ flex: "1 1 220px", minWidth: 220 }}>
            <StatCard
              title={debtStatus}
              value={currentDebt != null ? Math.abs(currentDebt) : undefined}
              prefix="$"
              precision={2}
              icon={<DollarOutlined />}
              color={debtColor}
              valueStyle={{ color: debtColor }}
            />
          </div>
          <div style={{ flex: "1 1 220px", minWidth: 220 }}>
            <StatCard
              title="Current purchases"
              value={currentPurchases ?? undefined}
              prefix="$"
              precision={2}
              icon={<ShoppingOutlined />}
              color="#1677ff"
            />
          </div>
          <div style={{ flex: "1 1 220px", minWidth: 220 }}>
            <StatCard
              title="Available for purchase"
              value={availableForPurchase ?? undefined}
              prefix="$"
              precision={2}
              icon={<WalletOutlined />}
              color="#13c2c2"
            />
          </div>
        </Flex>
      </section>

      <section>
        <Typography.Title level={5} style={{ marginBottom: 12 }}>
          Time & Leave
        </Typography.Title>
        <Flex gap={16} wrap>
          <div style={{ flex: "1 1 220px", minWidth: 220 }}>
            <StatCard
              title={workingHoursStatus}
              value={
                workingHours != null
                  ? formatDecimalHours(workingHours)
                  : undefined
              }
              icon={<ClockCircleOutlined />}
              color={workingHoursColor}
              valueStyle={{ color: workingHoursColor }}
            />
          </div>
          <div style={{ flex: "1 1 220px", minWidth: 220 }}>
            <StatCard
              title="Remaining vacation"
              value={remainingVacationDays ?? undefined}
              suffix="days"
              precision={0}
              icon={<CalendarOutlined />}
              color="#722ed1"
            />
          </div>
        </Flex>
      </section>
    </Flex>
  );
}
