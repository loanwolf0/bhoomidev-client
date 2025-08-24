import React from 'react'

const CustomCheckbox = ({
    name,
    checked,
    className = '',
    label = '',
    disabled,
    onChange,
    onBlur,
    getInputRef,
}) => {
    return (
        <label className={className}>
            <input
                className='me-2'
                type="checkbox"
                name={name}
                checked={checked}
                disabled={disabled}
                ref={getInputRef}
                onChange={(e) => {
                    typeof onChange === 'function' && onChange(e.target.checked)
                }}
                onBlur={(e) => {
                    typeof onBlur === 'function' && onBlur(e)
                }}
            />
            {label}
        </label>
    )
}

export default CustomCheckbox;
