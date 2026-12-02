import { useState } from "react";
import { Pagination } from "@/components/ui/pagination";
export default function PaginationExample() {
  const [page, setPage] = useState(1);
  return (
    <div className="w-full max-w-lg">
      <Pagination page={page} pageCount={5} onPageChange={setPage} />
    </div>
  );
}
