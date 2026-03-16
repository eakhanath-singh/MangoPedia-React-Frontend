import { API_BASE_URL } from "../../utility/constants";
import { useDeleteMenuItemMutation } from "../../store/api/menuItemApi";
import Swal from "sweetalert2";

function MenuItemTable({
  menuItems = [],
  isLoading = false,
  error = null,
  onEdit = {},
}) {
  const [deleteMenuItem] = useDeleteMenuItemMutation();

  // SWAL call for delete
  const handleOnDeleteItem = async (items) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this Menu Item !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });
    if (result.isConfirmed) {
      await deleteMenuItem(items);
      Swal.fire({
        title: "Deleted!",
        text: "Your Menu Item has been deleted.",
        icon: "success",
      });
    }
  };
  if (isLoading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading menu items...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="alert alert-danger">
        <h5>Error Loading Menu Items</h5>
        <p>An error occurred while loading menu items.</p>
      </div>
    );
  }
  if (!menuItems || menuItems.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-basket text-muted" style={{ fontSize: "3rem" }}></i>
        <h4 className="mt-3 text-muted">No Menu Items</h4>
        <p className="text-muted">Start by adding your first menu item.</p>
      </div>
    );
  }
  return (
    <>
      <div className="table-responsive">
        <table className="table table-hover">
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Special Tag</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((items) => (
              <tr key={items.id}>
                <td>
                  <img
                    src={`${API_BASE_URL}/${items.image}`}
                    className="rounded"
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.target.src = "https://placehold.co/100";
                    }}
                  />
                </td>
                <td>
                  <strong>{items.name}</strong>
                  <br />
                  <small className="text-muted">{items.description}</small>
                </td>
                <td>
                  <span className="badge bg-secondary">{items.category}</span>
                </td>
                <td>
                  <strong>${items.price}</strong>
                </td>
                <td>
                  <span className="badge bg-warning">{items.specialTag}</span>
                </td>
                <td>
                  <div className="btn-group" role="group">
                    <button
                      onClick={() => onEdit(items)}
                      className="btn btn-sm btn-outline-success"
                      title="Edit"
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      onClick={() => handleOnDeleteItem(items.id)}
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default MenuItemTable;
