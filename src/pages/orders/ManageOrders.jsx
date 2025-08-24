import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import moment from 'moment';
import CustomMultiSelect from '../../components/commonComponents/custom-tags/CustomMultiSelect';
import CustomSearchField from '../../components/commonComponents/custom-tags/CustomSearchField';
import FlatTable from '../../components/commonComponents/table/FlatTable';
import CenterModal from '../../components/commonComponents/modal/CenterModal';
import CreateOrder from './CreateOrder';
import { CORE_BASE_URL } from '../../api/routesConfig';
import api from '../../api/api';
import toasty from '../../utils/toasty.util';
import { useAsyncDebounce } from '../../hooks/debounce';
import { getCurrentLocation } from '../../utils/location.utils';
import ActionMenu from '../../components/commonComponents/ActionMenu';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


const ManageOrders = () => {
    const { control, handleSubmit, reset, formState: { errors }, getValues, setValue, watch } = useForm();
    const [statusOptions, setStatusOptions] = useState([
        { value: 'pending', label: 'Pending' },
        { value: 'ordered', label: 'Ordered' },
        { value: 'inProcess', label: 'In Process' },
        { value: 'ofd', label: 'Out for Delivery' },
        { value: 'delivered', label: 'Delivered' },
        { value: 'canceled', label: 'Canceled' }
    ]);
    const [paymentStatusOptions, setPaymentStatusOptions] = useState([
        { value: 'pending', label: 'Pending' },
        { value: 'somePaid', label: 'Partially Paid' },
        { value: 'Paid', label: 'Fully Paid' },
        { value: 'npa', label: 'NPA' }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [selectedData, setSelectedData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [btnLoader, setBtnLoader] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [search, setSearch] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [filters, setFilters] = useState({
        status: null,
        paymentStatus: null,
        areaId: null,
        customerId: null,
        startDate: null,
        endDate: null
    });
    const [areaOptions, setAreaOptions] = useState([]);

    // Define table columns
    const columns = [
        { id: 'customer', name: 'Customer', canSort: false },
        { id: 'area', name: 'Area', canSort: false },
        { id: 'restAmount', name: 'Balance (₹)', canSort: false },
        // { id: 'orderedAt', name: 'Order Date', canSort: false },
        { id: 'actions', name: 'Action', canSort: false }
    ];

    const getActions = (item) => [
        {
            label: 'Edit',
            icon: <EditIcon fontSize="small" />,
            handler: () => openModal(item),
        },
    ];

    const fetchInventory = async () => {
        try {
            const { data } = await api.get(CORE_BASE_URL, '/inventory');
            if (data.success) {
                setInventory(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch inventory:', error);
            toasty.error('Failed to fetch inventory');
        }
    };

    const fetchCustomers = async () => {
        try {
            const { data } = await api.get(CORE_BASE_URL, '/customers/getAllCustomers');
            if (data.success) {
                setCustomers(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch customers:', error);
            toasty.error('Failed to fetch customers');
        }
    };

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

    const fetchOrders = async (queryParams = {}) => {
        try {
            setIsLoading(true);
            const { data } = await api.get(CORE_BASE_URL, '/orders/getAllOrders', queryParams);

            if (data.success) {
                console.log(data.data, "data.data");

                setOrders(data.data);
            } else {
                toasty.info(data.message || 'No orders found');
                setOrders([]);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            toasty.error('Failed to fetch orders');
            setOrders([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSearch = useAsyncDebounce((value) => {
        fetchOrders({ search: value });
    }, 500);

    const openModal = (data = null) => {
        console.log(data, "edit data ?");

        const isEditing = Boolean(data);
        setIsEditMode(isEditing);
        setSelectedData(data);

        if (isEditing) {
            reset({
                customerId: data.customerId,
                areaId: data.areaId,
                items: data.items.map(item => ({
                    item: item._id,
                    price: item.price,
                    quantity: item.quantity,
                    totalAmount: item.totalAmount
                })),
                finalAmount: data.finalAmount,
                paidAmount: 0,
                paymentStatus: data.paymentStatus,
                status: data.status,
                deliveredAt: moment(data.deliveredAt).format('YYYY-MM-DD'),
                expectedDate: data.expectedDate ? moment(data.expectedDate).format('YYYY-MM-DD') : '',
                notes: data.notes || ''
            });
        } else {
            reset({
                items: [{ item: '', price: 0, quantity: 1, totalAmount: 0 }],
                status: 'pending',
                paymentStatus: 'pending',
                paidAmount: 0,
                deliveredAt: moment().format('YYYY-MM-DD')
            });
        }

        setShowModal(true);
    };

    const handleClearFilters = () => {
        setFilters({
            status: null,
            paymentStatus: null,
            areaId: null,
            customerId: null,
            startDate: null,
            endDate: null
        });
        fetchOrders();
    };

    const formatFormData = async (formData, isEditMode) => {

        if (isEditMode) {
            return {
                paidAmount: formData.paidAmount
            };
        }

        const location = await getCurrentLocation();

        return {
            customerInfo: {
                shopName: formData.shopName,
                phone: formData.phone,
                address: formData.address,
                areaId: formData.area?.value,
                longitude: location?.longitude,
                latitude: location?.latitude,
                accuracy: location?.accuracy
            },
            customerId: selectedCustomer,
            areaId: formData.area?.value,
            items: formData.items.map(item => ({
                item: item.item.value,
                price: item.price,
                quantity: item.quantity,
                totalAmount: item.totalAmount
            })),
            finalAmount: formData.finalAmount,
            paidAmount: formData.paidAmount,
            paymentStatus: formData.paymentStatus,
            status: formData.status,
            deliveredAt: formData.deliveredAt,
            expectedDate: formData.expectedDate || null,
            notes: formData.notes || '',
            longitude: location?.longitude,
            latitude: location?.latitude,
            accuracy: location?.accuracy
        };
    };

    const onSubmit = async (formData) => {
        try {
            setBtnLoader(true);
            const payload = await formatFormData(formData, isEditMode);
            // console.log(selectedData, "asdawecaer");


            if (isEditMode && selectedData?._id) {
                if (payload.paidAmount <= 0) {
                    toasty.info('Paid amount must be grater than 0')
                    return;
                }
                const { data } = await api.put(CORE_BASE_URL, `/orders/updateOrder/${selectedData._id}`, payload);
                if (data.success) {
                    toasty.success('Order updated successfully');
                    fetchOrders();
                    setShowModal(false);
                }
            } else {
                const { data } = await api.post(CORE_BASE_URL, '/orders/createOrder', payload);
                if (data.success) {
                    toasty.success('Order created successfully');
                    fetchOrders();
                    setShowModal(false);
                }
            }
        } catch (error) {
            console.error('Error submitting order:', error);
            toasty.error(error.response?.data?.message || 'Failed to save order');
        } finally {
            setBtnLoader(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            const confirmDelete = window.confirm('Are you sure you want to delete this order?');
            if (!confirmDelete) return;

            const { data } = await api.delete(CORE_BASE_URL, `/orders/deleteOrder/${id}`);
            if (data.success) {
                toasty.success('Order deleted successfully');
                fetchOrders();
            }
        } catch (error) {
            console.error('Error deleting order:', error);
            toasty.error('Failed to delete order');
        }
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const { data } = await api.put(CORE_BASE_URL, `/orders/updateOrder/${orderId}`, {
                status: newStatus
            });

            if (data.success) {
                toasty.success(`Order status updated to ${newStatus}`);
                fetchOrders();
            }
        } catch (error) {
            console.error('Error updating order status:', error);
            toasty.error('Failed to update order status');
        }
    };

    const handlePaymentStatusChange = async (orderId, newPaymentStatus) => {
        try {
            const { data } = await api.put(CORE_BASE_URL, `/orders/updateOrder/${orderId}`, {
                paymentStatus: newPaymentStatus
            });

            if (data.success) {
                toasty.success(`Payment status updated to ${newPaymentStatus}`);
                fetchOrders();
            }
        } catch (error) {
            console.error('Error updating payment status:', error);
            toasty.error('Failed to update payment status');
        }
    };

    useEffect(() => {
        fetchInventory();
        fetchCustomers();
        fetchAreaOptions();
        fetchOrders();
    }, []);

    useEffect(() => {
        // Apply filters when they change
        const queryParams = {};
        if (filters.status) queryParams.status = filters.status.value;
        if (filters.paymentStatus) queryParams.paymentStatus = filters.paymentStatus.value;
        if (filters.areaId) queryParams.areaId = filters.areaId.value;
        if (filters.customerId) queryParams.customerId = filters.customerId.value;
        if (filters.startDate) queryParams.startDate = filters.startDate;
        if (filters.endDate) queryParams.endDate = filters.endDate;

        fetchOrders(queryParams);
    }, [filters]);

    return (
        <div className="w-100 h-100">
            <div className="bg-section">
                <div className="p-3">
                    <div className="header-section flex-wrap gap-8">
                        {/* <div className="col-lg-3 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>Status</label>
                                <CustomMultiSelect
                                    name="status"
                                    options={statusOptions}
                                    placeholder="Select Status"
                                    value={filters.status}
                                    onChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
                                />
                            </div>
                        </div> */}
                        <div className="col-lg-3 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>Payment Status</label>
                                <CustomMultiSelect
                                    name="paymentStatus"
                                    options={paymentStatusOptions}
                                    placeholder="Payment Status"
                                    value={filters.paymentStatus}
                                    onChange={(value) => setFilters(prev => ({ ...prev, paymentStatus: value }))}
                                />
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>Area</label>
                                <CustomMultiSelect
                                    name="area"
                                    options={areaOptions}
                                    placeholder="Select Area"
                                    value={filters.areaId}
                                    onChange={(value) => setFilters(prev => ({ ...prev, areaId: value }))}
                                />
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>Customer</label>
                                <CustomMultiSelect
                                    name="customer"
                                    options={customers.map(c => ({ value: c._id, label: c.shopName }))}
                                    placeholder="Select Customer"
                                    value={filters.customerId}
                                    onChange={(value) => setFilters(prev => ({ ...prev, customerId: value }))}
                                />
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>From Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={filters.startDate || ''}
                                    onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className='form-label'>To Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={filters.endDate || ''}
                                    onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
                                />
                            </div>
                        </div>
                        <div className="content-head-right d-flex flex-wrap gap-8">
                            {/* <CustomSearchField
                                onChange={(value) => {
                                    setSearch(value);
                                    handleSearch(value);
                                }}
                                value={search}
                                type="text"
                                placeholder="Search orders"
                            /> */}
                            <button className="sc-btn-sm sc-btn--secondary" onClick={handleClearFilters}>
                                Clear Filters
                            </button>
                        </div>
                        <button className="sc-btn-sm sc-btn--primary" onClick={() => openModal()}>
                            <i className="ri-add-line me-1"></i>
                            Add Order
                        </button>
                    </div>

                    <FlatTable
                        className="height-md"
                        list={orders}
                        itemKey={(order) => order._id}
                        columns={columns}
                        loader={isLoading}
                        renderRow={(order) => (
                            <>
                                <td>{order.customer?.shopName || 'N/A'}</td>
                                <td>{order.area?.label || 'N/A'}</td>
                                <td>{(order.finalAmount - order.paidAmount)?.toFixed(2) || '0'}</td>
                                {/* <td>{moment(order.createdAt).format('DD/MM/YYYY')}</td> */}
                                <td>
                                    <ActionMenu
                                        item={order}
                                        actions={getActions(order)}
                                    />
                                </td>
                            </>
                        )}
                        emptyMessage={
                            Object.values(filters).some(Boolean) || search
                                ? 'No orders found for the selected criteria'
                                : 'No orders found'
                        }
                    />
                </div>

                <CenterModal
                    size='xl'
                    show={showModal}
                    title={isEditMode ? "Edit Order" : "Add Order"}
                    onClose={() => {
                        setShowModal(false);
                        reset();
                    }}
                    onConfirm={handleSubmit(onSubmit)}
                    modalBody={
                        <CreateOrder
                            initialData={selectedData}
                            reset={reset}
                            errors={errors}
                            control={control}
                            inventory={inventory}
                            customers={customers}
                            areaOptions={areaOptions}
                            isEditMode={isEditMode}
                            getValues={getValues}
                            setValue={setValue}
                            watch={watch}
                            setSelectedCustomer={setSelectedCustomer}
                        />
                    }
                    btnLoader={btnLoader}
                    showFooter={true}
                    confirmButtonText={isEditMode ? 'UPDATE' : 'SAVE'}
                    closeButtonText='Cancel'
                    setLoader={setBtnLoader}
                />
            </div>
        </div>
    );
};

export default ManageOrders;