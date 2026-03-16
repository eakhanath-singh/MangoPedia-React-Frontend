import { toast } from "react-toastify";
import OrderTable from "../../components/orders/OrderTable";
import {
  useGetOrdersQuery,
  useUpdateOrderMutation,
} from "../../store/api/ordersApi";
import { useState } from "react";
import { ORDER_STATUS_OPTIONS, ROLES } from "../../utility/constants";
import OrderDetailModal from "../../components/orders/OrderDetailModal";
import { useSelector } from "react-redux";
function OrderManagement() {
  const { user } = useSelector((state) => state.auth);
  // get is admin check
  const isAdmin = user?.role === ROLES.ADMIN;
  let userId = "";
  // if not admin and to get only user orders
  if (!isAdmin && user) {
    userId = user.id;
  }
  // Api api with alias name for data as menuItems
  //refetchOnMountOrArgChange:true to refetch automatically
  const {
    data: orders = [],
    isLoading,
    error,
    refetch,
  } = useGetOrdersQuery(userId, { refetchOnMountOrArgChange: true });

  const [updateOrder] = useUpdateOrderMutation();
  // using use state
  const [showModal, setModalState] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(null);
  console.log(orders);
  // for adding and creating new menu items
  const [selectedOrder, setSelectedOrder] = useState(null);

  // use state for status filter and search filters

  const [statusFilter, setStatusFilter] = useState("");
  const [searchFilter, setSearchFilter] = useState("");
  const [updateStatus, setUpdateStatus] = useState({
    Status: "",
  });

  // to edit the menu Item
  const handleEditMenu = async (order) => {
    setSelectedOrder(order);
    setModalState(true);
  };

  const handleOnSubmitModal = async (e) => {
    setIsSubmitting(true);
    try {
      if (!selectedOrder || !isAdmin) {
        toast.error("You Do Not Have Premission To Update Orders");
        setIsSubmitting(false);
        return;
      }
      let result;
      result = await updateOrder({
        orderId: selectedOrder.orderHeaderId,
        orderData: {
          orderHeaderId: selectedOrder.orderHeaderId,
          status: updateStatus.Status,
        },
      });
      console.log("Values for Updated is :" + result);
      // from API we will get isSuccess message
      if (result !== null && result.isSuccess !== false) {
        toast.success("Order Updated Successfully");
        // its always better to refresh
        // refetch();
      } else {
        toast.error("Failed to Update Order");
      }
      setModalState(false);
      //will call api here
    } catch (error) {
      // we will do the tostify here
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };
  // creating functions for use states
  const handleCloseModal = () => {
    setModalState(false);
    setSelectedOrder(null);
  };

  // logic for status and search filters and filter maping
  const filteredOrders = orders?.filter((order) => {
    // search for same status values in order and return filtered values or boolem
    const statusMatch = statusFilter ? order.status === statusFilter : true;
    // search for same name by using includes and to Lower Case and return filtered values or boolem
    const searchMatch = searchFilter
      ? order.pickupName.toLowerCase().includes(searchFilter.toLowerCase()) ||
        order.pickupEmail.toLowerCase().includes(searchFilter.toLowerCase()) ||
        order.pickupPhoneNumber
          .toLowerCase()
          .includes(searchFilter.toLowerCase())
      : true;

    return statusMatch && searchMatch;
  });
  return (
    <div className="container-fluid p-4 mx-3">
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Orders Management</h2>
              <p className="text-muted mb-0">
                Manage your restaurant's order's
              </p>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div>
                <label className="form-label small fw-semibold text-uppercase text-muted mb-1">
                  Search Customer
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name, email, or phone..."
                  style={{ minWidth: "350px" }}
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label small fw-semibold text-uppercase text-muted mb-1">
                  Filter by Status
                </label>
                <select
                  className="form-select"
                  style={{ minWidth: "200px" }}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Orders</option>
                  {ORDER_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <OrderTable
                orders={filteredOrders}
                isLoading={isLoading}
                error={error}
                onEdit={handleEditMenu}
              />
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <OrderDetailModal
          order={selectedOrder}
          updateStatusData={updateStatus}
          updateStatusDataOnchange={setUpdateStatus}
          onSubmit={handleOnSubmitModal}
          handleCloseModal={handleCloseModal}
          isSubmitting={isSubmitting}
          isAdmin={isAdmin}
        />
      )}
    </div>
  );
}

export default OrderManagement;
