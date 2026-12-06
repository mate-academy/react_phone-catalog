export function getVisiblePages(
  currentPage: number,
  totalPages: number,
  maxVisible = 4,
) {
  const count = Math.min(maxVisible, totalPages);
  let start = Math.max(1, currentPage - Math.floor(count / 2));

  if (start + count - 1 > totalPages) {
    start = totalPages - count + 1;
  }

  return Array.from({ length: count }, (_, index) => start + index);
}
