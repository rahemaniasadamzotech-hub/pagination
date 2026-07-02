import { useState } from "react";
import "./Pagination.css";

const Pagination = () => {
  // Create 100 items
  const items = Array.from({ length: 100 }, (_, index) => `Item ${index + 1}`);

  const itemsPerPage = 10;

  const [currentPage, setCurrentPage] = useState(1);

  // Total Pages
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Starting index
  const startIndex = (currentPage - 1) * itemsPerPage;

  // Ending index
  const endIndex = startIndex + itemsPerPage;

  // Current page items
  const currentItems = items.slice(startIndex, endIndex);

  return (
    <div className="container">
      <h1>React Pagination</h1>

      <div className="item-container">
        {currentItems.map((item, index) => (
          <div className="item" key={index}>
            {item}
          </div>
        ))}
      </div>

      <div className="pagination">

        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={currentPage === index + 1 ? "active" : ""}
            onClick={() => setCurrentPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>

      </div>

      <p className="page-info">
        Page {currentPage} of {totalPages}
      </p>
    </div>
  );
};

export default Pagination;