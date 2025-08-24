import React, { useEffect } from 'react';
import CustomInputField from '../../components/commonComponents/custom-form-fields/CustomInputField';
import CustomMultiSelectField from '../../components/commonComponents/custom-form-fields/CustomMultiSelectField';
import CustomPhoneField from '../../components/commonComponents/custom-form-fields/CustomPhoneField';
import CustomAddressField from '../../components/commonComponents/custom-form-fields/CustomAddressField';

const CreateCustomer = ({ initialData, control, reset, errors, isEditMode, areaOptions }) => {

    // Prefill form in edit mode
    useEffect(() => {
        if (isEditMode && initialData) {
            reset({
                area: initialData.area,
                shopName: initialData.shopName || '',
                phone: initialData.phone || '',
                address: initialData.address || '',
                email: initialData.email || '',
                notes: initialData.notes || ''
            });
        } else {
            reset({
                area: null,
                shopName: '',
                phone: '',
                address: '',
                email: '',
                notes: ''
            });
        }
    }, [initialData, isEditMode, reset]);

    console.log(initialData, "initialData");
    

    return (
        <div className="w-100 p-3">
            <div className="card-body">
                <form>
                    <div className='p-3'>
                        <div className="row">
                            <div className="sc-form-group">
                                {errors.area && <span className="text-error">{errors.area.message}</span>}
                                <label className="form-label">Area<span>*</span></label>
                                <CustomMultiSelectField
                                    name="area"
                                    placeholder="Select Area"
                                    control={control}
                                    options={areaOptions}
                                    rules={{ required: "Area is required" }}
                                />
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
                                        rules={{ required: "Shop name is required" }}
                                    />
                                </div>
                            </div>

                            <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                <div className="sc-form-group">
                                    {errors.phone && <span className="text-error">{errors.phone.message}</span>}
                                    <label className="form-label">Phone *</label>
                                    <CustomPhoneField
                                        className="form-input"
                                        placeholder="Phone"
                                        control={control}
                                        name="phone"
                                        rules={{ required: "Phone is required" }}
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
                                        rules={{ required: "Address is required" }}
                                    />
                                </div>
                            </div>

                            <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                <div className="sc-form-group">
                                    <label className="form-label">Email</label>
                                    <CustomInputField
                                        className="form-input"
                                        placeholder="Email"
                                        control={control}
                                        name="email"
                                    />
                                </div>
                            </div>

                            <div className="col-xl-3 col-lg-4 col-sm-6 col-12">
                                <div className="sc-form-group">
                                    <label className="form-label">Notes</label>
                                    <CustomInputField
                                        className="form-input"
                                        placeholder="Notes"
                                        control={control}
                                        name="notes"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateCustomer;
