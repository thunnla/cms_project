import Button from "../components/ui/Button"

type paginationProps = {
  currentPage: number,
  totalPages: number,
  onPageChange: (page: number) => void,
}
function usePagination({currentPage, totalPages, onPageChange}: paginationProps) {
  return (
    <div className="pagination">
      <Button title="Previous" onClick={() => onPageChange(currentPage - 1)} variant="text" disabled={currentPage === 1} type="button" loading={false}>
        Previous
      </Button>
      <span>{currentPage} of {totalPages}</span>
      <Button title="Next" onClick={() => onPageChange(currentPage + 1)} variant="text" disabled={currentPage === totalPages} type="button" loading={false}>
        Next
      </Button>
    </div>
  )
}

export default usePagination