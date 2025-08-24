// import React, { useEffect, useState } from 'react'

// const CustomInput = ({
//     name,
//     type='text',
//     className = '',
//     placeholder = '',
//     disabled,
//     onChange,
//     value,
//     onBlur,
//     getInputRef,
// }) => {

//     const [inputValue, setInputValue] = useState(value)

//     useEffect(() => {
//         setInputValue(value ?? '');
//     }, [value])

//     const handleInputRef = (ref) => {
//         if (getInputRef instanceof Function) getInputRef(ref)
//     }

//     return (
//         <input
//             name={name}
//             ref={handleInputRef}
//             type={type}
//             className={className}
//             value={inputValue}
//             placeholder={placeholder}
//             disabled={disabled}
//             onChange={(event) => {
//                 setInputValue(event.target.value)
//                 typeof onChange === 'function' && onChange(event.target.value.trim())
//             }}
//             onBlur={(event) => {
//                 typeof onBlur === 'function' && onBlur(event.target.value.trim())
//             }}
//         />
//     )
// }

// export default CustomInput


import React, { useEffect, useState } from 'react';
import { TextField } from '@mui/material';

const CustomInput = ({
  name,
  type = 'text',
  className = '',
  placeholder = '',
  disabled = false,
  onChange,
  onBlur,
  value = '',
  getInputRef,
}) => {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value ?? '');
  }, [value]);

  return (
    <TextField
      name={name}
      type={type}
      fullWidth
      variant="outlined"
      placeholder={placeholder}
      disabled={disabled}
      value={inputValue}
      inputRef={(ref) => typeof getInputRef === 'function' && getInputRef(ref)}
      onChange={(e) => {
        const val = e.target.value;
        setInputValue(val);
        typeof onChange === 'function' && onChange(val.trim());
      }}
      onBlur={(e) => {
        typeof onBlur === 'function' && onBlur(e.target.value.trim());
      }}
      className={className}
      sx={{
        backgroundColor: '#fff',
        borderRadius: 1,
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
        '& .MuiOutlinedInput-input': {
          padding: '10px 14px',
        },
      }}
    />
  );
};

export default CustomInput;
