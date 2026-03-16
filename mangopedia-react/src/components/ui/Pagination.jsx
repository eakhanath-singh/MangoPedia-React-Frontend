// if we pass params with out {} it will not give the values
function Pagination({
  currentPage,
  itemsPerPage,
  totalPages,
  onPageChange,
  totalItem,
}) {
  // showing the currenpage -1 into itemPerpage +1 // (2-1) * 4+ 1 = 5
  const indexOfFirstItem = (currentPage - 1) * itemsPerPage + 1;

  // showing the minimum values based on current page * items and total Items // Math min (20,19) = 19
  const indexofLastItem = Math.min(currentPage * itemsPerPage, totalItem);

  // adding logic to get the number of pages
  const getNumberCount = () => {
    const pageNumbers = [];
    // show max page numbers
    const maxPagestoShow = 5;
    let startPage = Math.max(1, currentPage - 2); // math.Max(1,4-2) = 2
    let endPage = Math.min(totalPages, startPage + maxPagestoShow - 1); // math.Min(20/5-4, 2+4-6) = 4  (4,2+4)=4

    // Adjust startPage if we're near the end
    if (endPage - startPage < maxPagestoShow - 1) {
      startPage = Math.max(1, endPage - maxPagestoShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  };
  console.log(getNumberCount());
  return (
    <div className="d-flex justify-content-between align-items-center mt-4">
      <div className="text-muted small">
        {totalItem > 0 ? (
          <>
            Showing {indexOfFirstItem} to {indexofLastItem} of {totalItem} items
          </>
        ) : (
          <>No items to display</>
        )}
      </div>

      <nav aria-label="Page navigation">
        <ul className="pagination pagination-sm mb-0">
          {/* Previous button */}
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
          </li>
          {/* Page numbers -- map should use only () --> getNumberCount ().map((numbers)=>(values))*/}
          {getNumberCount().map((number) => (
            <li
              key={number}
              className={`page-item ${currentPage === number ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => onPageChange(number)}
              >
                {" "}
                {number}
              </button>
            </li>
          ))}

          {/* Next button */}
          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >
            <button
              className="page-link"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Pagination;
