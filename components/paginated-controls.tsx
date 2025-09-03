"use client";

import { Button } from "@/components/ui/button";

interface Props {
  page: number;
  totalPages: number;
  setPage: (p: number) => void;
}

export function PaginationControls({ page, totalPages, setPage }: Props) {
  return (
    <div className="flex justify-center space-x-4 mt-6">
      <Button onClick={() => setPage(page - 1)} disabled={page === 1}>
        Prev
      </Button>
      <span className="px-2 py-1 rounded bg-muted">{page} / {totalPages}</span>
      <Button onClick={() => setPage(page + 1)} disabled={page === totalPages}>
        Next
      </Button>
    </div>
  );
}
