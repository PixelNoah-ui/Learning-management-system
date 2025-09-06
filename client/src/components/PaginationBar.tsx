"use client";
import { useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";

interface PaginationProps {
  currentPage: number;
  totalPage: number;
}

export function PaginationBar({ currentPage, totalPage }: PaginationProps) {
  const searchParams = useSearchParams();
  if (totalPage <= 1) return null;
  function getLink(page: number) {
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.set("page", page.toString());
    return `?${newSearchParams.toString()}`;
  }

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={getLink(currentPage - 1)}
            className={`${currentPage === 1 && "text-muted-foreground pointer-events-none"}`}
          />
        </PaginationItem>
        {Array.from({ length: totalPage }).map((_, i) => {
          const page = i + 1;
          const isEdage = page === 1 || page === totalPage;
          const IsNearCurrentPage = Math.abs(currentPage - page) <= 2;
          if (!isEdage && !IsNearCurrentPage) {
            if (i === 1 || i === totalPage - 2) {
              return (
                <PaginationItem key={page} className="hidden md:block">
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }
            return null;
          }
          return (
            <PaginationItem
              key={page}
              className={`${currentPage === page ? "block pointer-events-none" : "hidden md:block"}`}
            >
              <PaginationLink
                href={getLink(page)}
                isActive={currentPage === page}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          );
        })}
        <PaginationItem>
          <PaginationNext
            href={getLink(currentPage + 1)}
            className={`${currentPage === totalPage && "text-muted-foreground pointer-events-none"}`}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
