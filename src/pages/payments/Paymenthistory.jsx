import React, { useState, useEffect } from 'react';
import moment from 'moment';
import CustomMultiSelect from '../../components/commonComponents/custom-tags/CustomMultiSelect';
import FlatTable from '../../components/commonComponents/table/FlatTable';
import { CORE_BASE_URL } from '../../api/routesConfig';
import api from '../../api/api';
import toasty from '../../utils/toasty.util';

const PaymentHistory = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [payments, setPayments] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [filters, setFilters] = useState({
        paymentMode: null,
        areaId: null,
        customerId: null,
        startDate: null,
        endDate: null
    });
    const [areaOptions, setAreaOptions] = useState([]);
    const [paymentModeOptions] = useState([
        { value: 'cash', label: 'Cash' },
        { value: 'upi', label: 'UPI' }
    ]);

    // Define table columns
    const columns = [
        { id: 'customer', name: 'Customer', canSort: false },
        { id: 'area', name: 'Area', canSort: false },
        { id: 'collected_amount', name: 'Amount', canSort: false },
        { id: 'createdAt', name: 'Payment Date', canSort: false },
    ];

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

    const fetchPayments = async (queryParams = {}) => {
        try {
            setIsLoading(true);
            const { data } = await api.get(CORE_BASE_URL, '/payments/getAllPayments', queryParams);

            if (data.success) {
                console.log(data.data, "gfhjk");

                setPayments(data.data);
            } else {
                toasty.info(data.message || 'No payments found');
                setPayments([]);
            }
        } catch (error) {
            console.error('Error fetching payments:', error);
            toasty.error('Failed to fetch payment history');
            setPayments([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleClearFilters = () => {
        setFilters({
            paymentMode: null,
            areaId: null,
            customerId: null,
            startDate: null,
            endDate: null
        });
        fetchPayments();
    };

    useEffect(() => {
        fetchCustomers();
        fetchAreaOptions();
        fetchPayments();
    }, []);

    useEffect(() => {
        // Apply filters when they change
        const queryParams = {};
        if (filters.paymentMode) queryParams.paymentMode = filters.paymentMode.value;
        if (filters.areaId) queryParams.areaId = filters.areaId.value;
        if (filters.customerId) queryParams.customerId = filters.customerId.value;
        if (filters.startDate) queryParams.startDate = filters.startDate;
        if (filters.endDate) queryParams.endDate = filters.endDate;

        fetchPayments(queryParams);
    }, [filters]);

    return (
        <div className="w-100 h-100">
            <div className="bg-section">
                <div className="p-3">
                    <div className="header-section flex-wrap gap-8">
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
                            <button className="sc-btn-sm sc-btn--secondary" onClick={handleClearFilters}>
                                Clear Filters
                            </button>
                        </div>
                    </div>

                    <FlatTable
                        className="height-md"
                        list={payments}
                        itemKey={(payment) => payment._id}
                        columns={columns}
                        loader={isLoading}
                        renderRow={(payment) => (
                            <>
                                <td>{payment.customer?.shopName || 'N/A'}</td>
                                <td>{payment.area?.name || 'N/A'}</td>
                                <td>{payment.collected_amount?.toFixed(2) || '0.00'}</td>
                                <td>{moment(payment.createdAt).format('DD/MM/YYYY HH:mm')}</td>
                            </>
                        )}
                        emptyMessage={
                            Object.values(filters).some(Boolean)
                                ? 'No payments found for the selected criteria'
                                : 'No payment history found'
                        }
                    />
                </div>
            </div>
        </div>
    );
};

export default PaymentHistory;