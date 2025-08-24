import React, { useState, useEffect } from 'react';
import moment from 'moment';
import {
    Card,
    CardContent,
    Typography,
    Box,
    Grid,
} from '@mui/material';
import FlatTable from '../../components/commonComponents/table/FlatTable';
import { CORE_BASE_URL } from '../../api/routesConfig';
import api from '../../api/api';
import toasty from '../../utils/toasty.util';

const CollectionSummary = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [payments, setPayments] = useState([]);
    const [totalCollected, setTotalCollected] = useState(0);
    const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'));

    const columns = [
        { id: 'customer', name: 'Customer', canSort: false },
        { id: 'area', name: 'Area', canSort: false },
        { id: 'collected_amount', name: 'Amount (₹)', canSort: false },
    ];

    const fetchPayments = async (date = null) => {
        try {
            setIsLoading(true);
            const queryParams = {};
            if (date) {
                queryParams.startDate = date;
                queryParams.endDate = date;
            } else {
                const today = moment().format('YYYY-MM-DD');
                queryParams.startDate = today;
                queryParams.endDate = today;
            }

            const { data } = await api.get(CORE_BASE_URL, '/payments/getAllPayments', queryParams);

            if (data.success) {
                setPayments(data.data);
                const total = data.data.reduce((sum, payment) => sum + (parseFloat(payment.collected_amount) || 0), 0);
                setTotalCollected(total);
            } else {
                toasty.info(data.message || 'No payments found');
                setPayments([]);
                setTotalCollected(0);
            }
        } catch (error) {
            console.error('Error fetching payments:', error);
            toasty.error('Failed to fetch payments');
            setPayments([]);
            setTotalCollected(0);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDateChange = (date) => {
        setSelectedDate(date);
        fetchPayments(date);
    };

    const handleClearFilter = () => {
        const today = moment().format('YYYY-MM-DD');
        setSelectedDate(today);
        fetchPayments(today);
    };

    useEffect(() => {
        fetchPayments();
    }, []);

    return (
        <div className="w-100 h-100">
            <div className="bg-section p-3">

                {/* Filter section */}
                <div className="header-section flex-wrap gap-8 mb-4">
                    <div className="col-lg-3 col-sm-6 col-12">
                        <div className="sc-form-group">
                            <label className="form-label">Select Date</label>
                            <input
                                type="date"
                                className="form-input"
                                value={selectedDate}
                                onChange={(e) => handleDateChange(e.target.value)}
                                max={moment().format('YYYY-MM-DD')}
                            />
                        </div>
                    </div>
                    <div className="content-head-right d-flex flex-wrap gap-8 align-items-end">
                        <button className="sc-btn-sm sc-btn--secondary" onClick={handleClearFilter}>
                            Show Today
                        </button>
                    </div>
                </div>

                {/* Stylish MUI Summary Card */}
                <Grid container spacing={2} className="mb-4">
                    <Grid item xs={12} sm={6} md={4}>
                        <Card
                            sx={{
                                background: 'linear-gradient(135deg, #4caf50, #81c784)',
                                color: '#fff',
                                borderRadius: 3,
                                boxShadow: 3,
                                p: 1,
                            }}
                        >
                            <CardContent sx={{ p: 0 }}>
                                <Typography variant="h6" gutterBottom textAlign="center">
                                    Total Collected Amount
                                </Typography>

                                {/* Row Layout */}
                                <Grid container alignItems="center" justifyContent="space-between">
                                    <Grid item>
                                        <Typography variant="h5" fontWeight="bold">
                                            ₹{totalCollected.toFixed(2)}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography variant="body2">
                                            {payments.length} payment{payments.length !== 1 ? 's' : ''}
                                        </Typography>
                                    </Grid>
                                </Grid>

                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                {/* Table */}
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
                            <td className="fw-bold">₹{payment.collected_amount?.toFixed(2) || '0.00'}</td>
                        </>
                    )}
                    emptyMessage={
                        selectedDate !== moment().format('YYYY-MM-DD')
                            ? `No payments found for ${moment(selectedDate).format('DD MMM YYYY')}`
                            : 'No payments found for today'
                    }
                />
            </div>
        </div>
    );
};

export default CollectionSummary;
