"use client";

import { useEffect, useState, type ReactNode } from "react";

export function DataState({
  loading,
  error,
  empty,
  emptyText,
  children,
}: {
  loading: boolean;
  error: string | null;
  empty: boolean;
  emptyText: string;
  children: ReactNode;
}) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setSlow(true), 5000);
    return () => {
      clearTimeout(t);
      setSlow(false);
    };
  }, [loading]);

  if (loading) {
    return (
      <div role="status" className="py-8 text-muted">
        <p>Loading</p>
        {slow && <p>The server is waking up, this can take a minute</p>}
      </div>
    );
  }
  if (error) {
    return (
      <p role="alert" className="py-8 break-words text-haram-text">
        {error}
      </p>
    );
  }
  if (empty) return <p className="py-8 text-muted">{emptyText}</p>;
  return <>{children}</>;
}
