import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import CustomMultiSelect from '../../components/commonComponents/custom-tags/CustomMultiSelect';
import CustomSearchField from '../../components/commonComponents/custom-tags/CustomSearchField';
import FlatTable from '../../components/commonComponents/table/FlatTable';
import CenterModal from '../../components/commonComponents/modal/CenterModal';
import CreateCustomer from './CreateCustomer';
import { CORE_BASE_URL } from '../../api/routesConfig';
import api from '../../api/api';
import toasty from '../../utils/toasty.util';
import { getCurrentLocation } from '../../utils/location.utils';
import { useAsyncDebounce } from '../../hooks/debounce';
import ActionMenu from '../../components/commonComponents/ActionMenu';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { formatNumber, formatPhoneNumber } from '../../utils/formatters';

const ManageCustomers = () => {
    const { control, handleSubmit, reset, formState: { errors } } = useForm();
    const [areaOptions, setAreaOptions] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [customers, setCustomers] = useState([]);
    const [selectedData, setSelectedData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [btnLoader, setBtnLoader] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState({
        area: null,
        shopName: null,
    });

    // Define table columns
    const columns = [
        { id: 'shopName', name: 'Shop Name', canSort: false },
        { id: 'address', name: 'Address', canSort: false },
        { id: 'actions', name: 'Action', canSort: false }
    ];

    const getActions = (item) => [
        {
            label: 'View',
            icon: <VisibilityIcon fontSize="small" />,
            handler: () => viewCustomerDetails(item),
        },
        {
            label: 'Edit',
            icon: <EditIcon fontSize="small" />,
            handler: () => openModal(item),
        },
        {
            label: 'Delete',
            icon: <DeleteIcon fontSize="small" />,
            handler: () => handleDelete(item._id),
        }
    ];

    const fetchAreaOptions = async () => {
        try {
            const { data } = await api.get(CORE_BASE_URL, '/areas/areaOptions');
            if (data.success) {
                setAreaOptions(data.result);
            }
        } catch (error) {
            console.error('Failed to fetch areas:', error);
            toasty.error('Failed to fetch area options');
        }
    };

    const fetchCustomers = async (queryParams = {}) => {
        try {
            setIsLoading(true);
            const { data } = await api.get(CORE_BASE_URL, '/customers/getAllCustomers', queryParams);

            if (data.success) {
                setCustomers(data.data);
            } else {
                toasty.info(data.message || 'No customers found');
                setCustomers([]);
            }
        } catch (error) {
            console.error('Error fetching customers:', error);
            toasty.error('Failed to fetch customers');
            setCustomers([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = useAsyncDebounce((value) => {
        fetchCustomers({ search: value });
    }, 500);

    const openModal = (data = null) => {
        const isEditing = Boolean(data);
        setIsEditMode(isEditing);
        setSelectedData(data);

        if (isEditing) {
            reset({
                area: data.area ? { value: data.area._id, label: data.area.name } : null,
                shopName: data.shopName,
                phone: data.phone,
                address: data.address,
                email: data.email,
                notes: data.notes
            });
        } else {
            reset();
        }

        setShowModal(true);
    };

    const viewCustomerDetails = (customer) => {
        setSelectedData(customer);
        setShowDetailModal(true);
    };

    const handleClear = () => {
        setFilters({
            area: null,
            shopName: null,
        });
        fetchCustomers();
    };

    const formatFormData = (formData, location) => {
        return {
            area: formData.area?.value || null,
            shopName: formData.shopName?.trim() || '',
            phone: formData.phone?.trim() || '',
            address: formData.address?.trim() || '',
            email: formData.email?.trim() || '',
            notes: formData.notes?.trim() || '',
            latitude: location?.latitude || null,
            longitude: location?.longitude || null,
            accuracy: location?.accuracy || null
        };
    };

    const onSubmit = async (formData) => {
        try {
            setBtnLoader(true);
            const location = await getCurrentLocation();
            const payload = formatFormData(formData, location);

            if (isEditMode && selectedData?._id) {
                const { data } = await api.put(CORE_BASE_URL, `/customers/updateCustomer/${selectedData._id}`, payload);
                if (data.success) {
                    toasty.success('Customer updated successfully');
                    fetchCustomers();
                    setShowModal(false);
                }
            } else {
                const { data } = await api.post(CORE_BASE_URL, '/customers/createCustomer', payload);
                if (data.success) {
                    toasty.success('Customer created successfully');
                    fetchCustomers();
                    setShowModal(false);
                }
            }
        } catch (error) {
            console.error('Error submitting customer:', error);
            toasty.error(error.response?.data?.error || 'Failed to save customer');
        } finally {
            setBtnLoader(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            const confirmDelete = window.confirm('Are you sure you want to delete this customer?');
            if (!confirmDelete) return;

            const { data } = await api.delete(CORE_BASE_URL, `/customers/deleteCustomer/${id}`);
            if (data.success) {
                toasty.success('Customer deleted successfully');
                fetchCustomers();
            }
        } catch (error) {
            console.error('Error deleting customer:', error);
            toasty.error('Failed to delete customer');
        }
    };

    useEffect(() => {
        fetchAreaOptions();
        fetchCustomers();
    }, []);

    return (
        <div className="w-100 h-100 p-3">
            <div className="bg-section">
                <div className="p-3">
                    <div className="header-section flex-wrap gap-8">
                        <div className="col-lg-4 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>Area</label>
                                <CustomMultiSelect
                                    name="area"
                                    options={areaOptions}
                                    placeholder="Select Area"
                                    value={filters.area}
                                    onChange={(value) => {
                                        setFilters(prev => ({ ...prev, area: value }));
                                        fetchCustomers({ area: value?.value });
                                    }}
                                />
                            </div>
                        </div>
                        <div className="content-head-right d-flex flex-wrap gap-8">
                            <CustomSearchField
                                onChange={(value) => {
                                    setSearch(value);
                                    handleSearch(value);
                                }}
                                value={search}
                                type="text"
                                placeholder="Search customers"
                            />
                        </div>
                        <button className="sc-btn-sm sc-btn--primary" onClick={() => openModal()}>
                            <i className="ri-add-line me-1"></i>
                            Add Customer
                        </button>
                    </div>

                    <FlatTable
                        className="height-md"
                        list={customers}
                        itemKey={(customer, index) => `${customer._id}-${index}`}
                        columns={columns}
                        loader={isLoading}
                        renderRow={(customer) => (
                            <>
                                <td>{customer.shopName}</td>
                                <td>{customer.address}</td>
                                <td>
                                    <ActionMenu
                                        item={customer}
                                        actions={getActions(customer)}
                                    />
                                </td>
                            </>
                        )}
                        emptyMessage={
                            filters.area || search
                                ? 'No customers found for the selected criteria'
                                : 'No customers found'
                        }
                    />
                </div>

                {/* Add/Edit Customer Modal */}
                <CenterModal
                    size='md'
                    show={showModal}
                    title={isEditMode ? "Edit Customer" : "Add Customer"}
                    onClose={() => {
                        setShowModal(false);
                        reset();
                    }}
                    onConfirm={handleSubmit(onSubmit)}
                    modalBody={
                        <CreateCustomer
                            initialData={selectedData}
                            reset={reset}
                            errors={errors}
                            control={control}
                            areaOptions={areaOptions}
                            isLoading={btnLoader}
                            isEditMode={isEditMode}
                        />
                    }
                    btnLoader={btnLoader}
                    showFooter={true}
                    confirmButtonText={isEditMode ? 'UPDATE' : 'SAVE'}
                    closeButtonText='Cancel'
                    setLoader={setBtnLoader}
                />

                {/* Customer Details Modal */}
                <CenterModal
                    size='md'
                    show={showDetailModal}
                    title="Customer Details"
                    onClose={() => setShowDetailModal(false)}
                    showFooter={false}
                    modalBody={
                        selectedData && (
                            <div className="customer-details">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <h5 className="mb-3">Customer Information</h5>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="sc-form-group">
                                            <label className="form-label">Shop Name</label>
                                            <p className="fw-bold">{selectedData.shopName || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="sc-form-group">
                                            <label className="form-label">Phone Number</label>
                                            <p className="fw-bold">{formatPhoneNumber(selectedData.phone) || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="sc-form-group">
                                            <label className="form-label">Area</label>
                                            <p className="fw-bold">{selectedData.area?.label || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="sc-form-group">
                                            <label className="form-label">Email</label>
                                            <p className="fw-bold">{selectedData.email || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="sc-form-group">
                                            <label className="form-label">Address</label>
                                            <p className="fw-bold">{selectedData.address || 'N/A'}</p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="sc-form-group">
                                            <label className="form-label">Registration Date</label>
                                            <p className="fw-bold">
                                                {selectedData.createdAt
                                                    ? moment(selectedData.createdAt).format('DD MMM YYYY, hh:mm A')
                                                    : 'N/A'
                                                }
                                            </p>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="sc-form-group">
                                            <label className="form-label">Last Updated</label>
                                            <p className="fw-bold">
                                                {selectedData.updatedAt
                                                    ? moment(selectedData.updatedAt).format('DD MMM YYYY, hh:mm A')
                                                    : 'N/A'
                                                }
                                            </p>
                                        </div>
                                    </div>
                                    {selectedData.notes && (
                                        <div className="col-12">
                                            <div className="sc-form-group">
                                                <label className="form-label">Notes</label>
                                                <p className="fw-bold">{selectedData.notes}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                >

                </CenterModal>
            </div>
        </div>
    );
};

export default ManageCustomers;