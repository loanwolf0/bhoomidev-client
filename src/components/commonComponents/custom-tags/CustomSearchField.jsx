// import React from 'react'

// const CustomSearchField = ({
//     placeholder = '',
//     onChange,
//     onBlur,
//     value,
//     type,
//     className,
//     disabled,

// }) => {
//     return (
//         <div className={` ${className} d-flex position-relative input-search`}>
//             <i className="fa fa-search search-icon"></i>
//             <input
//                 className={`sc-search-input`}
//                 type={type}
//                 value={value}
//                 placeholder={placeholder}
//                 disabled={disabled}
//                 onChange={(event) => {
//                     typeof onChange === 'function' && onChange(event.target.value)
//                 }}
//                 onBlur={(event) => {
//                     typeof onBlur === 'function' && onBlur(event.target.value)
//                 }}
//             />
//             {value &&
//                 <button className='x-btn' type='button' >
//                     <i id='reset' className='close-btn fa fa-close' onClick={() => onChange('')}></i>
//                 </button>
//             }
//         </div>
//     )
// }

// export default CustomSearchField


import React from 'react';
import {
  InputAdornment,
  IconButton,
  TextField
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';

const CustomSearchField = ({
  placeholder = '',
  onChange,
  onBlur,
  value = '',
  type = 'text',
  className = '',
  disabled = false
}) => {
  return (
    <TextField
      type={type}
      placeholder={placeholder}
      value={value}
      disabled={disabled}
      onChange={(e) => typeof onChange === 'function' && onChange(e.target.value)}
      onBlur={(e) => typeof onBlur === 'function' && onBlur(e.target.value)}
      variant="outlined"
      size="small"
      className={className}
      fullWidth
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
        endAdornment: value ? (
          <InputAdornment position="end">
            <IconButton onClick={() => onChange('')} edge="end" size="small">
              <CloseIcon />
            </IconButton>
          </InputAdornment>
        ) : null
      }}
    />
  );
};

export default CustomSearchField;

