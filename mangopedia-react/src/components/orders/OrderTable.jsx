import { useSelector } from "react-redux";
import { API_BASE_URL, ROLES } from "../../utility/constants";
import { formateDate, getOrderStatusColor } from "../../utility/generalUtility";
import { useEffect, useState } from "react";
import Pagination from "../ui/Pagination";

function OrderTable({ orders, isLoading, error, onEdit }) {
  // Pagination code
  console.log("values of orders", orders.length);
  const [currentPage, setCurrentPage] = useState(1);
  // current page can be used
  const [itemsPerPage] = useState(4);
  // use [] of objects
  const [paginatedOrders, setPaginatedOrders] = useState([]);

  // using use effect for  adding logic to create pagination values
  useEffect(() => {
    const indexOfLastOrder = currentPage * itemsPerPage;
    const indexOfFirstOrder = indexOfLastOrder - itemsPerPage;
    setPaginatedOrders(orders.slice(indexOfFirstOrder, indexOfLastOrder));

    // reset to page 1 if we are on a page that no longer exists
    if (
      currentPage > Math.ceil(orders.length / itemsPerPage) &&
      orders.length > 0
    ) {
      setCurrentPage(1);
    }
  }, [orders, currentPage, itemsPerPage]);

  // add on change when user select page change
  const handleOnPageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.role === ROLES.ADMIN;
  if (isLoading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading order's...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="alert alert-danger">
        <h5>Error Loading Orders</h5>
        <p>An error occurred while loading orders.</p>
      </div>
    );
  }
  if (!orders?.length) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-basket text-muted" style={{ fontSize: "3rem" }}></i>
        <h4 className="mt-3 text-muted">No Orders</h4>
        <p className="text-muted">Start by adding new orders.</p>
      </div>
    );
  }
  return (
    <>
      <div className="table-responsive">
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th>Order # </th>
              <th>Date </th>
              <th>Customer </th>
              <th>Items </th>
              <th>Total </th>
              <th>Status </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* {using paginatedOrders as we have filltered based on item per page logic } */}
            {paginatedOrders?.map((order) => (
              <tr key={order.orderHeaderId}>
                <td className="fw-semibold">#{order.orderHeaderId}</td>
                <td>
                  <small className="text-muted">
                    {formateDate(order.orderDate)}
                  </small>
                </td>
                <td>
                  <div className="fw-semibold">{order.pickupName}</div>
                  <div className="">
                    {order.pickupEmail} | {order.pickupPhoneNumber}
                  </div>
                </td>
                <td>
                  <strong>{order.totalItem}</strong>
                </td>
                <td>${parseFloat(order.orderTotal || 0).toFixed(2)}</td>
                <td>
                  <span
                    className={`btn btn-sm disabled btn-${getOrderStatusColor(order.status)}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td>
                  <div className="btn-group" role="group">
                    <button
                      onClick={() => onEdit(order)}
                      className="btn btn-sm btn-outline-success"
                      title="Edit"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    {/* {isAdmin ? (
                      <button
                        onClick={() => onEdit(order)}
                        className="btn btn-sm btn-outline-success"
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                    ) : (
                      <></>
                    )} */}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        totalPages={Math.ceil(orders.length / itemsPerPage)}
        onPageChange={handleOnPageChange}
        totalItem={orders.length}
      />
    </>
  );
}

export default OrderTable;
