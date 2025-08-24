import React from 'react'
import { Controller } from 'react-hook-form';
import CustomTextarea from '../custom-tags/CustomTextarea';

const CustomTextareaField = ({
    name,
    control,
    rules = {},
    defaultValue = '',
    placeholder = '',
    className = '',
    onChange,
    onBlur,
    autoHeight,
    disabled,
}) => {

    return (
        <Controller
            control={control}
            name={name}
            defaultValue={defaultValue}
            rules={rules}
            render={({ field }) => (
                <CustomTextarea
                    className={className}
                    name={field.name}
                    value={field.value}
                    placeholder={placeholder}
                    autoHeight={autoHeight}
                    disabled={field.disabled || disabled}
                    onChange={(value) => {
                        field.onChange(value);
                        typeof onChange === 'function' && onChange(value)
                    }}
                    onBlur={(value) => {
                        field.onBlur(value);
                        typeof onBlur === 'function' && onBlur(value)
                    }}
                    getInputRef={field.ref}
                />
            )}
        />
    )
}

export default CustomTextareaField