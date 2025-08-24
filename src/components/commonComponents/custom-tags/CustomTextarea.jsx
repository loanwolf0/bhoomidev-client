'use client'
import React, { useEffect, useRef, useState } from 'react'

const CustomTextarea = ({
    name,
    className = '',
    placeholder = '',
    disabled,
    onChange,
    value,
    onBlur,
    autoHeight,
    getInputRef,
}) => {

    const [inputValue, setInputValue] = useState(value)
    const textareaRef = useRef(null)

    useEffect(() => {
        if (value != inputValue) setInputValue(value)
    }, [value])

    useEffect(() => {
        updateHeight()
    }, [inputValue])

    const handleInputRef = (ref) => {
        if (getInputRef instanceof Function) getInputRef(ref)
        textareaRef.current = ref
    }

    const updateHeight = () => {
        if (autoHeight) {
            textareaRef.current.style.height = "";
            textareaRef.current.style.height = (textareaRef.current.scrollHeight + 2) + "px";
        }
    }

    return (
        <textarea
            name={name}
            ref={handleInputRef}
            className={className}
            value={inputValue}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(event) => {
                setInputValue(event.target.value)
                typeof onChange === 'function' && onChange(event.target.value.trim())
            }}
            onBlur={(event) => {
                typeof onBlur === 'function' && onBlur(event.target.value.trim())
            }}
        />
    )
}

export default CustomTextarea;