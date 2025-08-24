import React from 'react'
import { Controller } from 'react-hook-form';
import CustomCheckbox from '../custom-tags/CustomCheckbox';

const CustomCheckboxField = ({
    name,
    control,
    rules = {},
    defaultValue = false,
    className = '',
    onChange,
    onBlur,
    label = '',
    disabled,
}) => {
    return (
        <Controller
            control={control}
            name={name}
            defaultValue={defaultValue}
            rules={rules}
            render={({ field }) => (
                <CustomCheckbox
                    name={field.name}
                    checked={field.value}
                    className={className}
                    label={label}
                    disabled={disabled}
                    onChange={(checked) => {
                        field.onChange(checked);
                        typeof onChange === 'function' && onChange(checked);
                    }}
                    onBlur={() => {
                        field.onBlur();
                        typeof onBlur === 'function' && onBlur();
                    }}
                    getInputRef={field.ref}
                />
            )}
        />
    )
}

export default CustomCheckboxField;
