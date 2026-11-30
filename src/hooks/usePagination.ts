'use client';

import { VISIBLE_PAGES } from '@/constants/table';
import type { UsePaginationOptions, VisiblePage } from '@/types';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export function usePagination({
  totalPages = 1,
  pageSize,
  onPageSizeChange,
}: UsePaginationOptions) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sizeOpen, setSizeOpen] = useState(false);

  const currentPage = Number(searchParams.get('page')) || 1;
  const pageCount = totalPages || 1;

  // Calculate the visible batch of pages.
  const getVisiblePages = (): VisiblePage[] => {
    // i want 8 pages to be displayed between the first and the last page that takes the total to 10
    // so if the total pages are less than than 10 pages, display them all
    if (pageCount <= VISIBLE_PAGES + 2) {
      return Array.from({ length: pageCount }, (_, i) => i + 1);
    }

    // now if we have more than 10 pages then i have to decide the page numbers to be displayed between the first page and the last page

    // lets call the pages to be dsiplayed middle pages as they are in the middle of first and the last page.

    // the middle pages will have a starting index and the ending index would be starting + 7

    // now calculating the starting index is easy .... just subtract 4 from the current page number lets say the current page number is 6 , so 6-4 = 2 , thats our starting index for the middle pages and the ending index is 2+7=9 so between the page 1 and last page we will display pages form 2 to 9 if the active page is 6.

    // now 4 is hardcoded you get it by dividing the visible pages by 2 as shown below

    let start = currentPage - Math.floor(VISIBLE_PAGES / 2);
    if (start < 2) start = 2;
    // this condition here is to make sure our batch of pages always start from 2 .... becasue lets say the active page is 2 and by our formula the strting index would be 2-4 = -2 which is wrong so inorder to handle this condition we use this check

    let end = start + VISIBLE_PAGES - 1;

    // Shift the batch backward when approaching the last page.
    // now this condition here ensures that if our ending index exceeds the total pages we make it less than the last page ... minus 1 is due to the fact we will render the last page manually so we have to subtract 1
    if (end >= pageCount) {
      end = pageCount - 1;
    }

    // now if the starting index for the middle pages is greater than two .. i.e the batch satrts from 3 and goes upto 10 then we show ellipses

    const pages: VisiblePage[] = [1];

    if (start > 2) {
      pages.push('ellipsis');
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    // similarly if the ending page of our middle page is less than the second last page we show an ellipses

    if (end < pageCount - 1) {
      pages.push('ellipsis');
    }

    pages.push(pageCount);

    return pages;
  };

  const pages = getVisiblePages();

  const handlePageClick = (page: number) => {
    if (page === currentPage) return;

    const params = new URLSearchParams(searchParams.toString());

    if (page <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(page));
    }

    const qs = params.toString();

    router.replace(qs ? `${pathname}?${qs}` : pathname, {
      scroll: false,
    });
  };

  const handlePageSizeSelect = (nextSize: number) => {
    setSizeOpen(false);
    if (!onPageSizeChange || nextSize === pageSize) return;

    onPageSizeChange(nextSize);
    if (currentPage > 1) {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('page');
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }
  };

  const toggleSizeOpen = () => setSizeOpen((prev) => !prev);
  const closeSizeOpen = () => setSizeOpen(false);

  return {
    currentPage,
    pages,
    sizeOpen,
    toggleSizeOpen,
    closeSizeOpen,
    handlePageClick,
    handlePageSizeSelect,
  };
}
