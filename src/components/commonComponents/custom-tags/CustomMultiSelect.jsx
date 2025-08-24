// import React from 'react'
// import ReactSelect from 'react-select'
// import makeAnimated from 'react-select/animated';

// const CustomMultiSelect = ({
//     options = [],
//     placeholder = '',
//     className = '',
//     onChange,
//     onBlur,
//     value,
//     disabled,
//     ...rest
// }) => {

//     const animatedComponents = makeAnimated();

//     return (
//         <ReactSelect
//             menuPosition="fixed"
//             className={`fu-select-wrapper ${className}`}
//             classNamePrefix="fu-select"
//             value={value ?? (rest.isMulti ? [] : '')}
//             options={options}
//             placeholder={placeholder}
//             components={animatedComponents}
//             onChange={(value) => {
//                 typeof onChange === 'function' && onChange(value)
//             }}
//             onBlur={(e) => {
//                 typeof onBlur === 'function' && onBlur(value)
//             }}
//             isDisabled={disabled}
//             {...rest}
//         />
//     )
// }

// export default CustomMultiSelect


import React from 'react';
import ReactSelect from 'react-select';
import makeAnimated from 'react-select/animated';
import { useTheme } from '@mui/material/styles';

const CustomMultiSelect = ({
  options = [],
  placeholder = '',
  className = '',
  onChange,
  onBlur,
  value,
  disabled,
  ...rest
}) => {
  const theme = useTheme();
  const animatedComponents = makeAnimated();

  const customStyles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: disabled ? theme.palette.action.disabledBackground : '#fff',
      borderColor: state.isFocused
        ? theme.palette.primary.main
        : theme.palette.divider,
      boxShadow: state.isFocused ? `0 0 0 1px ${theme.palette.primary.main}` : 'none',
      '&:hover': {
        borderColor: theme.palette.primary.main,
      },
      minHeight: 40,
      fontSize: 14,
    }),
    menu: (base) => ({
      ...base,
      zIndex: 1300, // to overlay on modals/dialogs
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: theme.palette.primary.light,
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: theme.palette.primary.contrastText,
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: theme.palette.primary.contrastText,
      ':hover': {
        backgroundColor: theme.palette.primary.main,
        color: '#fff',
      },
    }),
  };

  return (
    <ReactSelect
      menuPosition="fixed"
      className={className}
      classNamePrefix="fu-select"
      value={value ?? (rest.isMulti ? [] : '')}
      options={options}
      placeholder={placeholder}
      components={animatedComponents}
      styles={customStyles}
      onChange={(value) => typeof onChange === 'function' && onChange(value)}
      onBlur={(e) => typeof onBlur === 'function' && onBlur(value)}
      isDisabled={disabled}
      {...rest}
    />
  );
};

export default CustomMultiSelect;
