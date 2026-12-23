import { Avatar, Card, Space, Statistic } from "antd";
import type { CSSProperties, ReactNode } from "react";

type StatCardProps = {
  title: string;
  value?: number | string;
  icon: ReactNode;
  color: string;
  loading?: boolean;
  prefix?: ReactNode;
  suffix?: ReactNode;
  precision?: number;
  valueStyle?: CSSProperties;
};

export function StatCard({
  title,
  value,
  icon,
  color,
  loading,
  prefix,
  suffix,
  precision,
  valueStyle,
}: StatCardProps) {
  return (
    <Card
      loading={loading}
      styles={{ body: { padding: 20 } }}
      style={{ height: "100%" }}
    >
      <Space size={16} align="center">
        <Avatar
          size={48}
          icon={icon}
          style={{ background: `${color}1A`, color }}
        />
        <Statistic
          title={title}
          value={value ?? "-"}
          prefix={value == null ? undefined : prefix}
          suffix={value == null ? undefined : suffix}
          precision={typeof value === "number" ? precision : undefined}
          valueStyle={valueStyle}
        />
      </Space>
    </Card>
  );
}
