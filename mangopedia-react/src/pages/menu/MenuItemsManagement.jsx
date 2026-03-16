import { toast } from "react-toastify";
import MenuItemModal from "../../components/menuItems/MenuItemModal";
import MenuItemTable from "../../components/menuItems/MenuItemTable";
import {
  useGetMenuItemsQuery,
  useCreateMenuItemMutation,
  useDeleteMenuItemMutation,
  useUpdateMenuItemMutation,
} from "../../store/api/menuItemApi";
import { useState } from "react";
function MenuManagement() {
  // Api api with alias name for data as menuItems
  const { data: menuItems, isLoading, error, refetch } = useGetMenuItemsQuery();
  // function call for api should be under []
  const [createMenuItem] = useCreateMenuItemMutation();
  const [updatedMenuItem] = useUpdateMenuItemMutation();
  // using use state
  const [showModal, setModalState] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    specialTag: "",
    category: "",
    price: "",
    image: null,
  });
  // for adding and creating new menu items
  const [selectedMenuItem, setSelectedMenuItem] = useState(null);
  // to call add new menu item
  const handleAddMenuItem = () => {
    resetForm();
    setSelectedMenuItem(null);
    setModalState(true);
  };

  // to edit the menu Item
  const handleEditMenu = async (item) => {
    setSelectedMenuItem(item);
    setFormData({
      name: item.name || "",
      description: item.description,
      specialTag: item.specialTag || "",
      category: item.category || "",
      price: item.price || "",
      image: null,
    });
    setModalState(true);
  };

  const handleOnSubmitModal = async (formData) => {
    setIsSubmitting(true);
    try {
      const formDataToSent = new FormData();
      formDataToSent.append("name", formData.name);
      formDataToSent.append("description", formData.description);
      formDataToSent.append("category", formData.category);
      formDataToSent.append("price", formData.price);
      formDataToSent.append("specialTag", formData.specialTag);
      if (formData.image) {
        formDataToSent.append("File", formData.image);
      }

      // for edit mode using same handle o submit function

      if (selectedMenuItem) {
        formDataToSent.append("Id", selectedMenuItem.id);
      }
      let result;
      if (selectedMenuItem) {
        console.log("edit mode call " + selectedMenuItem.id + formDataToSent);
        result = await updatedMenuItem({
          id: selectedMenuItem.id,
          formData: formDataToSent,
        });
        console.log(formDataToSent);
        // from API we will get isSuccess message
        if (result !== null && result.isSuccess !== false) {
          toast.success("Menu Item Updated Successfully");
          // its always better to refresh
          refetch();
        } else {
          toast.error("Failed to Updated Menu Item");
        }
      } else {
        result = await createMenuItem(formDataToSent);
        //console.log(result);
        // from API we will get isSuccess message
        if (result !== null && result.isSuccess !== false) {
          toast.success("Menu Item Created Successfully");
          // its always better to refresh
          refetch();
        } else {
          toast.error("Failed to Create new Menu Item");
        }
      }

      setModalState(false);
      resetForm();

      //will call api here
    } catch (error) {
      // we will do the tostify here
      console.log(error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleOnChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    console.log(name, value);
  };
  // creating functions for use states
  const handleCloseModal = () => {
    setModalState(false);
  };
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      specialTag: "",
      category: "",
      price: "",
      image: null,
    });
  };
  return (
    <div className="container-fluid p-4 mx-3">
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Menu Item Management</h2>
              <p className="text-muted mb-0">
                Manage your restaurant's menu items
              </p>
            </div>
            <button className="btn btn-primary" onClick={handleAddMenuItem}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Menu Item
            </button>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <MenuItemTable
                menuItems={menuItems}
                isLoading={isLoading}
                error={error}
                onEdit={handleEditMenu}
              />
              <div>
                <div className="text-center">
                  Pagination
                  <div>
                    <i class="bi bi-1-square"></i>
                    <i class="bi bi-2-square"></i>
                    <i class="bi bi-3-square"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <MenuItemModal
          handleCloseModal={handleCloseModal}
          isSubmitting={isSubmitting}
          formData={formData}
          onSubmit={handleOnSubmitModal}
          onChange={handleOnChange}
          isEditing={!!selectedMenuItem}
        />
      )}
    </div>
  );
}

export default MenuManagement;
