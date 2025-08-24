import React, { useEffect, useState, useMemo } from 'react';
import { get, useFieldArray, useWatch } from 'react-hook-form';
import CustomInputField from '../../components/commonComponents/custom-form-fields/CustomInputField';
import CustomMultiSelectField from '../../components/commonComponents/custom-form-fields/CustomMultiSelectField';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CustomPhoneField from '../../components/commonComponents/custom-form-fields/CustomPhoneField';
import CustomAddressField from '../../components/commonComponents/custom-form-fields/CustomAddressField';
import api from '../../api/api';
import { CORE_BASE_URL } from '../../api/routesConfig';
import CustomCheckboxField from "../../components/commonComponents/custom-form-fields/CustomCheckboxField";


const CreateOrder = ({ initialData, control, reset, errors, isEditMode, inventory, getValues, setValue, areaOptions, setSelectedCustomer }) => {
    const { fields, append, remove } = useFieldArray({
        control,
        name: "items"
    });
    const [isCustomerExist, setIsCustomerExist] = useState(false);

    const watchedItems = useWatch({
        control,
        name: "items"
    });

    const watchedPaidAmount = useWatch({
        control,
        name: "paidAmount"
    });

    // Calculate final amount as sum of all item totalAmounts
    const finalAmount = useMemo(() => {
        if (!watchedItems) return 0;
        return watchedItems.reduce((sum, item) => sum + (parseFloat(item.totalAmount) || 0), 0).toFixed(2);
    }, [watchedItems]);

    // Calculate rest amount (remaining balance before new payment)
    const initialRestAmount = useMemo(() => {
        if (!initialData) return parseFloat(finalAmount);
        return (parseFloat(initialData.finalAmount) - parseFloat(initialData.paidAmount || 0));
    }, [initialData, finalAmount]);

    // Calculate new rest amount after payment update
    const newRestAmount = useMemo(() => {
        const paid = parseFloat(watchedPaidAmount) || 0;
        return (parseFloat(initialRestAmount) - paid).toFixed(2);
    }, [initialRestAmount, watchedPaidAmount]);

    useEffect(() => {
        if (isEditMode && initialData) {
            reset({
                area: initialData.area,
                phone: initialData.customer.phone,
                address: initialData.customer.address,
                shopName: initialData.customer.shopName,
                items: initialData.items.map(item => ({
                    item: { 'value': item._id, 'label': 'kkk' },
                    price: item.price || 150,
                    quantity: item.quantity,
                    totalAmount: item.totalAmount
                })),
                status: initialData.status || 'pending',
                notes: initialData.notes || '',
                paidAmount: initialData.paidAmount || 0
            });
        } else {
            reset({
                items: [{ item: '', price: 150, quantity: 1, totalAmount: 150 }],
                status: 'pending',
                notes: '',
                paidAmount: 0
            });
        }
    }, [initialData, isEditMode, reset]);

    const handleAddItem = () => {
        append({ item: '', price: 150, quantity: 1, totalAmount: 150 });
    };

    const handleRemoveItem = (index) => {
        if (fields.length <= 1) return;
        remove(index);
    };

    const handleItemPrice = (itemId, index) => {
        const selectedItem = inventory.find(inv => inv._id === itemId.value);
        if (selectedItem) {
            setValue(`items[${index}].price`, selectedItem.price);
            handleTotalAmount(selectedItem.price, index, getValues(`items[${index}].quantity`));
        }
    };

    const handleTotalAmount = (price, index, quantity) => {
        const priceNum = parseFloat(price) || 0;
        const qtyNum = parseInt(quantity) || 0;
        const total = priceNum * qtyNum;
        setValue(`items[${index}].totalAmount`, parseFloat(total.toFixed(2)));
    };

    const handleRestAmount = (paidAmount) => {
        // Ensure paid amount doesn't exceed final amount and is not negative
        const paid = Math.max(0, Math.min(parseFloat(paidAmount) || 0, parseFloat(initialRestAmount)));
        setValue('paidAmount', paid);
    };

    const checkCustomer = async (phone) => {
        try {

            const area = getValues('area');

            const query = {
                phone: phone,
                areaId: area ? area.value : null
            }

            const { data } = await api.get(CORE_BASE_URL, '/customers/getByQuery', query);

            console.log(data.data, "data.data");

            if (data.success && data.data.shopName) {
                setSelectedCustomer(data.data._id)
                setValue('shopName', data.data.shopName);
                setValue('address', data.data.address);
                setIsCustomerExist(true);
            } else {
                setValue('shopName', '');
                setValue('address', '');
                setIsCustomerExist(false);
            }
        } catch (error) {
            console.log("Error during Getting user by phone => checkCustomer", error.message);
        }
    };

    // Custom validation function for paidAmount
    const validatePaidAmount = (value) => {
        const paid = parseFloat(value) || 0;
        const final = parseFloat(initialRestAmount) || 0;

        if (paid < 0) {
            return "Paid amount cannot be negative";
        }

        if (paid > final) {
            return "Paid amount cannot exceed outstanding amount";
        }

        return true;
    };

    return (
        <div className="w-100 p-3">
            <div className="card-body">
                <form>
                    <div className="row g-3 mb-3 align-items-end">
                        <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                            <div className="sc-form-group">
                                {errors.area && <span className="text-error">{errors.area.message}</span>}
                                <label className="form-label">Area<span>*</span></label>
                                <CustomMultiSelectField
                                    name="area"
                                    placeholder="Select Area"
                                    control={control}
                                    options={areaOptions}
                                    rules={{ required: "Area is required" }}
                                    disabled={isEditMode}
                                />
                            </div>
                        </div>

                        <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <CustomCheckboxField
                                    label="Already Existing Customer"
                                    className="form-checkbox"
                                    control={control}
                                    name='isCustomerExist'
                                />
                            </div>
                        </div>

                        {
                            getValues('isCustomerExist') &&
                            <>
                                <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                    <div className="sc-form-group">
                                        {errors.area && <span className="text-error">{errors.area.message}</span>}
                                        <label className="form-label">Area<span>*</span></label>
                                        <CustomMultiSelectField
                                            name="area"
                                            placeholder="Select Area"
                                            control={control}
                                            options={areaOptions}
                                            rules={{ required: "Area is required" }}
                                            disabled={isEditMode}
                                        />
                                    </div>
                                </div>
                            </>
                        }

                        {
                            !getValues('isCustomerExist') &&
                            <>
                                <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                    <div className="sc-form-group">
                                        {errors.phone && <span className="text-error">{errors.phone.message}</span>}
                                        <label className="form-label">Phone *</label>
                                        <CustomPhoneField
                                            className="form-input"
                                            placeholder="Phone"
                                            control={control}
                                            name="phone"
                                            onBlur={(value) => checkCustomer(value)}
                                            rules={{ required: "Phone is required" }}
                                            disabled={isEditMode}
                                        />
                                    </div>
                                </div>

                                <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                    <div className="sc-form-group">
                                        {errors.shopName && <span className="text-error">{errors.shopName.message}</span>}
                                        <label className="form-label">Shop Name *</label>
                                        <CustomInputField
                                            className="form-input"
                                            placeholder="Shop Name"
                                            control={control}
                                            name="shopName"
                                            disabled={isCustomerExist || isEditMode}
                                            rules={{ required: "Shop name is required" }}
                                        />
                                    </div>
                                </div>

                                <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                    <div className="sc-form-group">
                                        {errors.address && <span className="text-error">{errors.address.message}</span>}
                                        <label className="form-label">Address *</label>
                                        <CustomAddressField
                                            className="form-input"
                                            placeholder="Address"
                                            control={control}
                                            name="address"
                                            disabled={isCustomerExist || isEditMode}
                                            rules={{ required: "Address is required" }}
                                        />
                                    </div>
                                </div>
                            </>
                        }


                    </div>

                    <div className='p-3'>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="mb-0">Order Items</h5>
                        </div>
                        <div className="row">
                            {fields.map((field, index) => (
                                <div key={field.id} className="row g-3 mb-3 align-items-end">
                                    <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                        <div className="sc-form-group">
                                            <label className="form-label">Item {index + 1} *</label>
                                            <CustomMultiSelectField
                                                name={`items[${index}].item`}
                                                control={control}
                                                placeholder='Select Item'
                                                options={inventory.map(item => ({
                                                    value: item._id,
                                                    label: `${item.name} (₹${item.price})`
                                                }))}
                                                onChange={(value) => handleItemPrice(value, index)}
                                                rules={{ required: "Item is required" }}
                                                disabled={isEditMode}
                                            />
                                            {errors.items?.[index]?.item && (
                                                <span className="text-error">{errors.items[index].item.message}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-xl-2 col-lg-3 col-sm-6 col-12">
                                        <div className="sc-form-group">
                                            <label className="form-label">Price*</label>
                                            <CustomInputField
                                                type="number"
                                                name={`items[${index}].price`}
                                                control={control}
                                                placeholder='Enter price'
                                                rules={{
                                                    required: "Price is required",
                                                    min: { value: 150, message: "Price must be greater than 150" }
                                                }}
                                                onBlur={(value) => handleTotalAmount(value, index, getValues(`items[${index}].quantity`))}
                                                disabled={isEditMode}
                                            />
                                            {errors.items?.[index]?.price && (
                                                <span className="text-error">{errors.items[index].price.message}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-xl-2 col-lg-3 col-sm-6 col-12">
                                        <div className="sc-form-group">
                                            <label className="form-label">Quantity *</label>
                                            <CustomInputField
                                                type="number"
                                                name={`items[${index}].quantity`}
                                                control={control}
                                                placeholder='Enter Quantity'
                                                rules={{
                                                    required: "Quantity is required",
                                                    min: { value: 1, message: "Quantity must be at least 1" }
                                                }}
                                                onChange={(value) => handleTotalAmount(getValues(`items[${index}].price`), index, value)}
                                                disabled={isEditMode}
                                            />
                                            {errors.items?.[index]?.quantity && (
                                                <span className="text-error">{errors.items[index].quantity.message}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-xl-2 col-lg-3 col-sm-6 col-12">
                                        <div className="sc-form-group">
                                            <label className="form-label">Total Amount</label>
                                            <p className="fw-bold">₹{watchedItems?.[index]?.totalAmount || 0}</p>
                                        </div>
                                    </div>

                                    <div className="col-xl-1 col-lg-2 col-sm-6 col-12 d-flex align-items-center justify-content-center">
                                        <Tooltip title="Remove Item">
                                            <IconButton
                                                color="error"
                                                onClick={() => handleRemoveItem(index)}
                                                disabled={fields.length <= 1 || isEditMode}
                                            >
                                                <DeleteOutlineIcon />
                                            </IconButton>
                                        </Tooltip>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="d-flex justify-content-end align-items-center mb-3">
                            <Tooltip title="Add Item">
                                <IconButton color="primary" onClick={handleAddItem} disabled={isEditMode}>
                                    <AddCircleOutlineIcon fontSize="large" />
                                </IconButton>
                            </Tooltip>
                        </div>
                    </div>

                    <div className="row g-3 mb-3">
                        <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className="form-label">Final Amount</label>
                                <p className="fw-bold">₹{finalAmount}</p>
                            </div>
                        </div>

                        {isEditMode && (
                            <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                <div className="sc-form-group">
                                    <label className="form-label">Outstanding Amount</label>
                                    <p className="fw-bold">₹{initialRestAmount.toFixed(2)}</p>
                                </div>
                            </div>
                        )}

                        <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className="form-label">
                                    {isEditMode ? 'Collected Amount*' : 'Paid Amount'}
                                </label>
                                <CustomInputField
                                    type="number"
                                    name='paidAmount'
                                    control={control}
                                    placeholder={'Enter paid amount'}
                                    onBlur={(value) => handleRestAmount(value)}
                                    rules={{
                                        required: isEditMode ? "Payment amount is required" : false,
                                        min: {
                                            value: 0,
                                            message: "Payment amount cannot be negative"
                                        },
                                        max: {
                                            value: parseFloat(initialRestAmount),
                                            message: "Payment amount cannot exceed Outstanding amount"
                                        },
                                        validate: validatePaidAmount
                                    }}
                                />
                                {errors.paidAmount && (
                                    <span className="text-error">{errors.paidAmount.message}</span>
                                )}
                            </div>
                        </div>

                        <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                            <div className="sc-form-group">
                                <label className="form-label">
                                    {isEditMode ? 'New Amount to pay' : 'Rest Amount to pay'}
                                </label>
                                <p className="fw-bold">₹{newRestAmount}</p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateOrder;




// import React, { useEffect, useState, useMemo } from 'react';
// import { get, useFieldArray, useWatch } from 'react-hook-form';
// import CustomInputField from '../../components/commonComponents/custom-form-fields/CustomInputField';
// import CustomMultiSelectField from '../../components/commonComponents/custom-form-fields/CustomMultiSelectField';
// import CustomAsyncMultiSelectField from '../../components/commonComponents/custom-form-fields/CustomAsyncMultiSelectField';
// import IconButton from '@mui/material/IconButton';
// import Tooltip from '@mui/material/Tooltip';
// import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
// import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
// import CustomPhoneField from '../../components/commonComponents/custom-form-fields/CustomPhoneField';
// import CustomAddressField from '../../components/commonComponents/custom-form-fields/CustomAddressField';
// import api from '../../api/api';
// import { CORE_BASE_URL } from '../../api/routesConfig';
// import CustomCheckboxField from "../../components/commonComponents/custom-form-fields/CustomCheckboxField";

// const CreateOrder = ({ initialData, control, reset, errors, isEditMode, inventory, getValues, setValue, areaOptions, setSelectedCustomer }) => {
//     const { fields, append, remove } = useFieldArray({
//         control,
//         name: "items"
//     });
//     const [isCustomerExist, setIsCustomerExist] = useState(false);

//     const watchedItems = useWatch({
//         control,
//         name: "items"
//     });

//     const watchedPaidAmount = useWatch({
//         control,
//         name: "paidAmount"
//     });

//     const watchedIsCustomerExist = useWatch({
//         control,
//         name: "isCustomerExist"
//     });

//     // Calculate final amount as sum of all item totalAmounts
//     const finalAmount = useMemo(() => {
//         if (!watchedItems) return 0;
//         return watchedItems.reduce((sum, item) => sum + (parseFloat(item.totalAmount) || 0), 0).toFixed(2);
//     }, [watchedItems]);

//     // Calculate rest amount (remaining balance before new payment)
//     const initialRestAmount = useMemo(() => {
//         if (!initialData) return parseFloat(finalAmount);
//         return (parseFloat(initialData.finalAmount) - parseFloat(initialData.paidAmount || 0));
//     }, [initialData, finalAmount]);

//     // Calculate new rest amount after payment update
//     const newRestAmount = useMemo(() => {
//         const paid = parseFloat(watchedPaidAmount) || 0;
//         return (parseFloat(initialRestAmount) - paid).toFixed(2);
//     }, [initialRestAmount, watchedPaidAmount]);

//     useEffect(() => {
//         if (isEditMode && initialData) {
//             reset({
//                 area: initialData.area,
//                 phone: initialData.customer.phone,
//                 address: initialData.customer.address,
//                 shopName: initialData.customer.shopName,
//                 items: initialData.items.map(item => ({
//                     item: { 'value': item._id, 'label': 'kkk' },
//                     price: item.price || 150,
//                     quantity: item.quantity,
//                     totalAmount: item.totalAmount
//                 })),
//                 status: initialData.status || 'pending',
//                 notes: initialData.notes || '',
//                 paidAmount: initialData.paidAmount || 0
//             });
//         } else {
//             reset({
//                 items: [{ item: '', price: 150, quantity: 1, totalAmount: 150 }],
//                 status: 'pending',
//                 notes: '',
//                 paidAmount: 0,
//                 isCustomerExist: false
//             });
//         }
//     }, [initialData, isEditMode, reset]);

//     const handleAddItem = () => {
//         append({ item: '', price: 150, quantity: 1, totalAmount: 150 });
//     };

//     const handleRemoveItem = (index) => {
//         if (fields.length <= 1) return;
//         remove(index);
//     };

//     const handleItemPrice = (itemId, index) => {
//         const selectedItem = inventory.find(inv => inv._id === itemId.value);
//         if (selectedItem) {
//             setValue(`items[${index}].price`, selectedItem.price);
//             handleTotalAmount(selectedItem.price, index, getValues(`items[${index}].quantity`));
//         }
//     };

//     const handleTotalAmount = (price, index, quantity) => {
//         const priceNum = parseFloat(price) || 0;
//         const qtyNum = parseInt(quantity) || 0;
//         const total = priceNum * qtyNum;
//         setValue(`items[${index}].totalAmount`, parseFloat(total.toFixed(2)));
//     };

//     const handleRestAmount = (paidAmount) => {
//         // Ensure paid amount doesn't exceed final amount and is not negative
//         const paid = Math.max(0, Math.min(parseFloat(paidAmount) || 0, parseFloat(initialRestAmount)));
//         setValue('paidAmount', paid);
//     };

//     const checkCustomer = async (phone) => {
//         try {

//             const query = {
//                 phone: phone,
//             }

//             const { data } = await api.get(CORE_BASE_URL, '/customers/getByQuery', query);

//             if (data.success && data.data && data.data.shopName) {
//                 setSelectedCustomer(data.data._id)
//                 setValue('shopName', data.data.shopName);
//                 setValue('address', data.data.address);
//                 setIsCustomerExist(true);
//             } else {
//                 setValue('shopName', '');
//                 setValue('address', '');
//                 setIsCustomerExist(false);
//             }
//         } catch (error) {
//             console.log("Error during Getting user by phone => checkCustomer", error.message);
//             setValue('shopName', '');
//             setValue('address', '');
//             setIsCustomerExist(false);
//         }
//     };

//     const handleCustomerExistChange = (checked) => {
//         if (checked) {
//             // When checking "Customer exists", clear the customer details fields
//             setValue('phone', '');
//             setValue('shopName', '');
//             setValue('address', '');
//             setIsCustomerExist(false);
//         }
//     };

//     // Custom validation function for paidAmount
//     const validatePaidAmount = (value) => {
//         const paid = parseFloat(value) || 0;
//         const final = parseFloat(initialRestAmount) || 0;

//         if (paid < 0) {
//             return "Paid amount cannot be negative";
//         }

//         if (paid > final) {
//             return "Paid amount cannot exceed outstanding amount";
//         }

//         return true;
//     };

//     const handleAreaChange = async (selectedArea) => {
//         setValue('customerId', '')
//     }

//     const fetchCustomers = async (search) => {
//         try {
//             const query = {
//                 areaId: getValues('area') ? getValues('area').value : null,
//                 shopName: search || null
//             }

//             const { data } = await api.get(CORE_BASE_URL, '/customers/getCustomersOption', query);

//             return data.data || [];

//         } catch (error) {
//             console.log(error.message, " error in => handleAreaChange");

//         }
//     }

//     return (
//         <div className="w-100 p-3">
//             <div className="card-body">
//                 <form>
//                     <div className="row g-3 mb-3 align-items-end">
//                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                             <div className="sc-form-group">
//                                 {errors.area && <span className="text-error">{errors.area.message}</span>}
//                                 <label className="form-label">Area<span>*</span></label>
//                                 <CustomMultiSelectField
//                                     name="area"
//                                     placeholder="Select Area"
//                                     control={control}
//                                     options={areaOptions}
//                                     onChange={(value) => handleAreaChange(value)}
//                                     rules={{ required: "Area is required" }}
//                                     disabled={isEditMode}
//                                 />
//                             </div>
//                         </div>

//                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                             <div className="sc-form-group">
//                                 <CustomCheckboxField
//                                     label="Already Existing Customer"
//                                     className="form-checkbox"
//                                     control={control}
//                                     name='isCustomerExist'
//                                     onChange={handleCustomerExistChange}
//                                 />
//                             </div>
//                         </div>

//                         {!isEditMode && watchedIsCustomerExist ? (
//                             // Existing customer flow
//                             <>
//                                 <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                     <div className="sc-form-group">
//                                         {errors.area && <span className="text-error">{errors.area.message}</span>}
//                                         <label className="form-label">Area<span>*</span></label>
//                                         <CustomAsyncMultiSelectField
//                                             name="customerId"
//                                             placeholder="Select Customer"
//                                             control={control}
//                                             loadOptions={fetchCustomers}
//                                             // on={(value) => fetchCustomers(value)}
//                                             rules={{ required: "Customer is required" }}
//                                             disabled={isEditMode}
//                                         />
//                                     </div>
//                                 </div>

//                                 {isCustomerExist && (
//                                     <>
//                                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                             <div className="sc-form-group">
//                                                 <label className="form-label">Shop Name</label>
//                                                 <p className="fw-bold text-muted">{getValues('shopName') || 'Not available'}</p>
//                                             </div>
//                                         </div>

//                                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                             <div className="sc-form-group">
//                                                 <label className="form-label">Address</label>
//                                                 <p className="fw-bold text-muted">{getValues('address') || 'Not available'}</p>
//                                             </div>
//                                         </div>
//                                     </>
//                                 )}
//                             </>
//                         ) : (
//                             // New customer flow
//                             <>
//                                 <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                     <div className="sc-form-group">
//                                         {errors.phone && <span className="text-error">{errors.phone.message}</span>}
//                                         <label className="form-label">Phone *</label>
//                                         <CustomPhoneField
//                                             className="form-input"
//                                             placeholder="Phone"
//                                             control={control}
//                                             name="phone"
//                                             onBlur={(value) => checkCustomer(value)}
//                                             rules={{ required: "Phone is required" }}
//                                             disabled={isEditMode}
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                     <div className="sc-form-group">
//                                         {errors.shopName && <span className="text-error">{errors.shopName.message}</span>}
//                                         <label className="form-label">Shop Name *</label>
//                                         <CustomInputField
//                                             className="form-input"
//                                             placeholder="Shop Name"
//                                             control={control}
//                                             name="shopName"
//                                             rules={{ required: "Shop name is required" }}
//                                             disabled={isEditMode}
//                                         />
//                                     </div>
//                                 </div>

//                                 <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                     <div className="sc-form-group">
//                                         {errors.address && <span className="text-error">{errors.address.message}</span>}
//                                         <label className="form-label">Address *</label>
//                                         <CustomAddressField
//                                             className="form-input"
//                                             placeholder="Address"
//                                             control={control}
//                                             name="address"
//                                             rules={{ required: "Address is required" }}
//                                             disabled={isEditMode}
//                                         />
//                                     </div>
//                                 </div>
//                             </>
//                         )}
//                     </div>

//                     <div className='p-3'>
//                         <div className="d-flex justify-content-between align-items-center mb-3">
//                             <h5 className="mb-0">Order Items</h5>
//                         </div>
//                         <div className="row">
//                             {fields.map((field, index) => (
//                                 <div key={field.id} className="row g-3 mb-3 align-items-end">
//                                     <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                         <div className="sc-form-group">
//                                             <label className="form-label">Item {index + 1} *</label>
//                                             <CustomMultiSelectField
//                                                 name={`items[${index}].item`}
//                                                 control={control}
//                                                 placeholder='Select Item'
//                                                 options={inventory.map(item => ({
//                                                     value: item._id,
//                                                     label: `${item.name} (₹${item.price})`
//                                                 }))}
//                                                 onChange={(value) => handleItemPrice(value, index)}
//                                                 rules={{ required: "Item is required" }}
//                                                 disabled={isEditMode}
//                                             />
//                                             {errors.items?.[index]?.item && (
//                                                 <span className="text-error">{errors.items[index].item.message}</span>
//                                             )}
//                                         </div>
//                                     </div>

//                                     <div className="col-xl-2 col-lg-3 col-sm-6 col-12">
//                                         <div className="sc-form-group">
//                                             <label className="form-label">Price*</label>
//                                             <CustomInputField
//                                                 type="number"
//                                                 name={`items[${index}].price`}
//                                                 control={control}
//                                                 placeholder='Enter price'
//                                                 rules={{
//                                                     required: "Price is required",
//                                                     min: { value: 150, message: "Price must be greater than 150" }
//                                                 }}
//                                                 onBlur={(value) => handleTotalAmount(value, index, getValues(`items[${index}].quantity`))}
//                                                 disabled={isEditMode}
//                                             />
//                                             {errors.items?.[index]?.price && (
//                                                 <span className="text-error">{errors.items[index].price.message}</span>
//                                             )}
//                                         </div>
//                                     </div>

//                                     <div className="col-xl-2 col-lg-3 col-sm-6 col-12">
//                                         <div className="sc-form-group">
//                                             <label className="form-label">Quantity *</label>
//                                             <CustomInputField
//                                                 type="number"
//                                                 name={`items[${index}].quantity`}
//                                                 control={control}
//                                                 placeholder='Enter Quantity'
//                                                 rules={{
//                                                     required: "Quantity is required",
//                                                     min: { value: 1, message: "Quantity must be at least 1" }
//                                                 }}
//                                                 onChange={(value) => handleTotalAmount(getValues(`items[${index}].price`), index, value)}
//                                                 disabled={isEditMode}
//                                             />
//                                             {errors.items?.[index]?.quantity && (
//                                                 <span className="text-error">{errors.items[index].quantity.message}</span>
//                                             )}
//                                         </div>
//                                     </div>

//                                     <div className="col-xl-2 col-lg-3 col-sm-6 col-12">
//                                         <div className="sc-form-group">
//                                             <label className="form-label">Total Amount</label>
//                                             <p className="fw-bold">₹{watchedItems?.[index]?.totalAmount || 0}</p>
//                                         </div>
//                                     </div>

//                                     <div className="col-xl-1 col-lg-2 col-sm-6 col-12 d-flex align-items-center justify-content-center">
//                                         <Tooltip title="Remove Item">
//                                             <IconButton
//                                                 color="error"
//                                                 onClick={() => handleRemoveItem(index)}
//                                                 disabled={fields.length <= 1 || isEditMode}
//                                             >
//                                                 <DeleteOutlineIcon />
//                                             </IconButton>
//                                         </Tooltip>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>

//                         <div className="d-flex justify-content-end align-items-center mb-3">
//                             <Tooltip title="Add Item">
//                                 <IconButton color="primary" onClick={handleAddItem} disabled={isEditMode}>
//                                     <AddCircleOutlineIcon fontSize="large" />
//                                 </IconButton>
//                             </Tooltip>
//                         </div>
//                     </div>

//                     <div className="row g-3 mb-3">
//                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                             <div className="sc-form-group">
//                                 <label className="form-label">Final Amount</label>
//                                 <p className="fw-bold">₹{finalAmount}</p>
//                             </div>
//                         </div>

//                         {isEditMode && (
//                             <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                                 <div className="sc-form-group">
//                                     <label className="form-label">Outstanding Amount</label>
//                                     <p className="fw-bold">₹{initialRestAmount.toFixed(2)}</p>
//                                 </div>
//                             </div>
//                         )}

//                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                             <div className="sc-form-group">
//                                 <label className="form-label">
//                                     {isEditMode ? 'Collected Amount*' : 'Paid Amount'}
//                                 </label>
//                                 <CustomInputField
//                                     type="number"
//                                     name='paidAmount'
//                                     control={control}
//                                     placeholder={'Enter paid amount'}
//                                     onBlur={(value) => handleRestAmount(value)}
//                                     rules={{
//                                         required: isEditMode ? "Payment amount is required" : false,
//                                         min: {
//                                             value: 0,
//                                             message: "Payment amount cannot be negative"
//                                         },
//                                         max: {
//                                             value: parseFloat(initialRestAmount),
//                                             message: "Payment amount cannot exceed Outstanding amount"
//                                         },
//                                         validate: validatePaidAmount
//                                     }}
//                                 />
//                                 {errors.paidAmount && (
//                                     <span className="text-error">{errors.paidAmount.message}</span>
//                                 )}
//                             </div>
//                         </div>

//                         <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
//                             <div className="sc-form-group">
//                                 <label className="form-label">
//                                     {isEditMode ? 'New Amount to pay' : 'Rest Amount to pay'}
//                                 </label>
//                                 <p className="fw-bold">₹{newRestAmount}</p>
//                             </div>
//                         </div>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default CreateOrder;