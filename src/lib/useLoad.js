"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { api } from "./client";

export function useLoad(path) {
  const [data, setData] = useState(null);
  const reload = useCallback(() => api(path).then(setData).catch((e) => toast.error(e.message)), [path]);
  useEffect(() => { reload(); }, [reload]);
  return [data, reload];
}
