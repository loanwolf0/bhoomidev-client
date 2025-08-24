import React from 'react'

const CustomRadio = ({
    name,
    value,
    options = [],
    className = '',
    disabled,
    onChange,
    onBlur,
    getInputRef
}) => {
    return (
        <div className={className}>
            {options.map((opt) => (
                <label key={opt.value}>
                    <input
                        type="radio"
                        name={name}
                        value={opt.value}
                        checked={value === opt.value}
                        disabled={disabled}
                        ref={getInputRef}
                        onChange={(e) => {
                            typeof onChange === 'function' && onChange(e.target.value)
                        }}
                        onBlur={(e) => {
                            typeof onBlur === 'function' && onBlur(e.target.value)
                        }}
                    />
                    {opt.label}
                </label>
            ))}
        </div>
    )
}

export default CustomRadio;
