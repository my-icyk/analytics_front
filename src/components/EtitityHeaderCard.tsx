// src/components/EntityHeaderCard.tsx
import type { ReactNode } from "react";
import { IdcardOutlined } from "@ant-design/icons";
import { Card, Flex, Typography } from "antd";

type EntityHeaderCardProps = {
  name?: string;
  id?: number | string;
  loading?: boolean;
  children?: ReactNode; // optional extra content
};

export function EntityHeaderCard({
  name,
  id,
  loading,
  children,
}: EntityHeaderCardProps) {
  return (
    <Card
      loading={loading}
      style={{
        background: "linear-gradient(120deg, #f8faff 0%, #eaf1ff 100%)",
        borderColor: "#e6edff",
      }}
    >
      <Flex gap={20} align="center" wrap>
        <Typography.Title level={3} style={{ margin: 0 }}>
          {name}
        </Typography.Title>
        {id != null && (
          <Typography.Text type="secondary">ID: {id}</Typography.Text>
        )}
        {children}
      </Flex>
    </Card>
  );
}
