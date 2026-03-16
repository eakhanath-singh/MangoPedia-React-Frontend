import { ORDER_STATUS } from "../../utility/constants";
import { formateDate, getOrderStatusColor } from "../../utility/generalUtility";
import Rating from "../ui/Rating";
import { useState } from "react";
import { useUpdateOrderDetailsMutation } from "../../store/api/ordersApi";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
function OrderDetailModal({
  order,
  onSubmit,
  handleCloseModal,
  isSubmitting,
  updateStatusData,
  updateStatusDataOnchange,
  isAdmin,
}) {
  console.log(order);
  //configure the order details API
  const [updatOrderDetails] = useUpdateOrderDetailsMutation();
  // sending order details id and rating value
  //const [ratings, setRatings] = useState({1013:4,1012:2});
  // same as above we are doing the below ratings with orderDetailsID and maping the rating
  const [ratings, setRatings] = useState(() => {
    const initialRatings = {};
    if (order?.orderDetails.length > 0) {
      order.orderDetails.forEach((item) => {
        initialRatings[item.orderDetailsId] = item.rating;
      });
    }
    return initialRatings;
  });

  // getting user state and rating rule based on order status and rate should be added by exact user
  const { user } = useSelector((state) => state.auth);
  const canRate =
    order?.status === ORDER_STATUS.COMPLETED &&
    order?.applicationUserId === user?.id;

  // api call
  const handleRatingOnChnage = async (orderDetailsId, newRating) => {
    try {
      await updatOrderDetails({
        orderDetailsId: orderDetailsId,
        rating: newRating,
      });
      setRatings((prev) => ({
        ...prev,
        [orderDetailsId]: newRating,
      }));
      toast.success(
        `Rating of ${newRating} is Star ${newRating !== 1 ? "s" : ""} Submitted Succesfully!`,
      );
    } catch (error) {
      console.error("Error Submiting Rating");
      toast.error("Failed to submit rating. Please try again");
    }
  };

  return (
    <>
      <div className="modal-backdrop fade show" />
      <div
        className="modal fade show"
        style={{ display: "block" }}
        tabIndex="-1"
        role="dialog"
      >
        <div
          className="modal-dialog modal-lg modal-dialog-scrollable"
          role="document"
        >
          <div className="modal-content border-0 shadow">
            <div className="modal-header border-0 pb-0">
              <div>
                <h5 className="modal-title fw-bold mb-0">
                  Order # {order.orderHeaderId}
                </h5>
                <small className="text-muted">
                  Placed {formateDate(order.orderDate)}
                </small>
              </div>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={handleCloseModal}
              />
            </div>
            <div className="modal-body">
              <form className="pt-2" onSubmit={onSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <div className="border rounded-3 p-3 h-100">
                      <h6 className="fw-bold mb-2">Order Info</h6>
                      <div className="small mb-1">
                        <strong>Total:</strong> ${" "}
                        {parseFloat(order.orderTotal).toFixed(2)}
                      </div>
                      <div className="small">
                        <strong>Status: </strong>
                        <span
                          className={`badge p-2 text-bg-${getOrderStatusColor(order.status)} ms-1`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="border rounded-3 p-3 h-100">
                      <h6 className="fw-bold mb-2">Customer</h6>
                      <div className="small mb-1">
                        <strong>Name: {order?.pickupName || "N/A"}</strong>
                      </div>
                      <div className="small mb-1">
                        <strong>Email: {order?.pickupEmail || "N/A"}</strong>
                      </div>
                      <div className="small">
                        <strong>
                          Phone: {order?.pickupPhoneNumber || "N/A"}
                        </strong>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border rounded-3 p-3 mb-3">
                  <h6 className="fw-bold mb-2">Update Status</h6>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold text-uppercase text-muted">
                        Current
                      </label>
                      <div>
                        <span
                          className={`btn disabled btn-${getOrderStatusColor(order.status)}`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                    {isAdmin && (
                      <div className="col-md-6">
                        <label className="form-label small fw-semibold text-uppercase text-muted">
                          Change To
                        </label>
                        <select
                          className="form-select"
                          value={updateStatusData.Status}
                          onChange={(e) => {
                            updateStatusDataOnchange({
                              ...updateStatusData,
                              Status: e.target.value,
                            });
                          }}
                        >
                          <option value="">Select...</option>
                          {order.status === ORDER_STATUS.CONFIRMED && (
                            <option value={ORDER_STATUS.READY_FOR_PICKUP}>
                              {ORDER_STATUS.READY_FOR_PICKUP}
                            </option>
                          )}
                          {order.status === ORDER_STATUS.READY_FOR_PICKUP && (
                            <option value={ORDER_STATUS.COMPLETED}>
                              {ORDER_STATUS.COMPLETED}
                            </option>
                          )}
                          <option value={ORDER_STATUS.CANCELLED}>
                            {ORDER_STATUS.CANCELLED}
                          </option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
                <div className="border rounded-3 p-3 mb-3">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h6 className="fw-bold mb-0">Items</h6>
                    {canRate && (
                      <span className="badge bg-success-subtle text-success px-3 py-2">
                        <i className="bi bi-star me-1"></i>
                        You can now rate your items
                      </span>
                    )}
                  </div>
                  {/* to get all order details of items value */}
                  {order?.orderDetails?.length > 0 ? (
                    order.orderDetails.map((item, index) => (
                      <div className="vstack gap-3" key={index}>
                        <div className="border rounded-2 p-3">
                          <div className="d-flex justify-content-between flex-wrap gap-3 mb-2">
                            <div className="flex-grow-1">
                              <div className="fw-semibold">{item.itemName}</div>
                              <div className="small text-muted">
                                {item.quantity} × $
                                {parseFloat(item.price || 0).toFixed(2)}
                              </div>
                            </div>
                          </div>
                          {/* Rating section for completed orders */}
                          {canRate && (
                            <div className="mt-3 pt-3 border-top bg-light rounded p-3">
                              <div className="d-flex align-items-center justify-content-between">
                                <div>
                                  <h6 className="mb-1 fw-semibold small text-primary">
                                    <i className="bi bi-star me-1"></i>
                                    Rate this item
                                  </h6>
                                </div>
                                <div className="text-end">
                                  <Rating
                                    onChange={(rating) =>
                                      handleRatingOnChnage(
                                        item.orderDetailsId,
                                        rating,
                                      )
                                    }
                                    value={ratings[item.orderDetailsId] || 0}
                                    size="medium"
                                  />
                                  {(ratings[item.orderDetailsId] ||
                                    item.rating > 0) && (
                                    <div className="mt-1">
                                      <small className="text-success">
                                        <i className="bi bi-check-circle-fill me-1"></i>
                                        Rated
                                      </small>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-muted">No Items found</div>
                  )}
                </div>
                <div className="d-flex justify-content-end gap-2 pt-2">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCloseModal}
                  >
                    Close
                  </button>
                  {isAdmin && (
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isSubmitting || !updateStatusData.Status}
                    >
                      {isSubmitting ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Updating...
                        </>
                      ) : (
                        <>Update Order</>
                      )}
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default OrderDetailModal;
