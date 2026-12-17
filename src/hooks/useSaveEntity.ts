// hooks/useSaveEntity.ts
import { useState } from "react";
import { message } from "antd";

export function useSaveEntity<T, P>(opts: {
  record?: { id: number };
  create: (payload: P) => Promise<T>;
  update: (id: number, payload: P) => Promise<T>;
  entityName: string;
  onDone: () => void; // close the modal + refresh
}) {
  const { record, create, update, entityName, onDone } = opts;
  const [loading, setLoading] = useState(false);

  const runAsync = async (payload: P) => {
    setLoading(true);

    let result: T;
    try {
      result = record
        ? await update(record.id, payload)
        : await create(payload);
    } finally {
      setLoading(false);
    }

    message.success(`${entityName} ${record ? "updated" : "created"}`);
    await onDone();
    return result;
  };

  return { runAsync, loading };
}
