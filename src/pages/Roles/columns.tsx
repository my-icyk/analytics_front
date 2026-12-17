import { RoleListItem } from "@/types/auth";
import DeleteOutlined from "@ant-design/icons/lib/icons/DeleteOutlined";
import type { ProColumns } from "@ant-design/pro-components";
import { useAccess } from "@umijs/max";
import { Popconfirm, Button } from "antd";
import { PERMISSIONS } from "../../../config/permissions";
import { numberSorter, stringSorter } from "@/utils/sorters";

export const getColumns = (
  handleDelete: (id: number) => void,
  handleEdit: (role: RoleListItem) => void,
  handleView: (role: RoleListItem) => void,
  access: ReturnType<typeof useAccess>,
): ProColumns<RoleListItem>[] => {
  const { can } = access;
  const canView = can(PERMISSIONS.AUTH.ROLES.READ);
  const canEdit = can(PERMISSIONS.AUTH.ROLES.UPDATE);
  const canDelete = can(PERMISSIONS.AUTH.ROLES.DELETE);
  return [
    {
      title: "ID",
      dataIndex: "id",
      search: false,
      width: 50,
      sorter: numberSorter<RoleListItem>("id"),
    },
    {
      title: "Name",
      dataIndex: "name",
      search: true,
      sorter: stringSorter<RoleListItem>("name"),
    },
    {
      title: "Users",
      dataIndex: "users_count",
      search: false,
      sorter: numberSorter<RoleListItem>("users_count"),
    },
    {
      title: "Permissions",
      dataIndex: "permissions_count",
      search: false,
      sorter: numberSorter<RoleListItem>("permissions_count"),
    },

    {
      title: "Actions",
      width: 300,
      valueType: "option",
      render: (_, record) => [
        canView && (
          <Button
            key="view-button"
            type="link"
            onClick={() => handleView(record)}
          >
            View
          </Button>
        ),
        canEdit && (
          <Button
            key="edit-button"
            type="link"
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
        ),
        canDelete && (
          <Popconfirm
            key="delete"
            title="Delete this role?"
            description={`Are you sure you want to delete role:"${record.name}"?`}
            onConfirm={() => handleDelete(record.id)}
            okText="Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
          >
            <Button
              key="delete-button"
              type="link"
              danger
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>
          </Popconfirm>
        ),
      ],
    },
  ];
};
