import { Descriptions, Typography } from "antd";
import type { Group } from "@/types/groups";

export default function GroupOverview(group: Group) {
  return (
    <Descriptions
      bordered
      column={1}
      size="middle"
      labelStyle={{ width: "20%", minWidth: 160 }}
      items={[
        {
          key: "group-id",
          label: "Group ID",
          children: (
            <Typography.Text copyable>{group.id || "-"}</Typography.Text>
          ),
        },
        {
          key: "name",
          label: "Name",
          children: group.name || "-",
        },
        {
          key: "division",
          label: "Division",
          children: group.division_name || "-",
        },
        {
          key: "group-type",
          label: "Group Type",
          children: group.group_type_name || "-",
        },
      ]}
    />
  );
}
