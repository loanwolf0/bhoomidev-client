// import React from 'react';
// import makeAnimated from 'react-select/animated';
// import AsyncReactSelect from 'react-select/async';

// const CustomAsyncMultiSelect = ({
//     loadOptions = () => { },
//     className = '',
//     placeholder = '',
//     onChange,
//     value,
//     disabled,
//     ...rest
// }) => {

//     const animatedComponents = makeAnimated();

//     return (
//         <AsyncReactSelect
//             menuPosition="fixed"
//             className={`fu-select-wrapper ${className}`}
//             classNamePrefix="fu-select"
//             placeholder={placeholder}
//             components={animatedComponents}
//             loadOptions={loadOptions}
//             cacheOptions
//             value={value || []}
//             defaultOptions
//             onChange={(value) => {
//                 typeof onChange === 'function' && onChange(value)
//             }}
//             isDisabled={disabled}
//             {...rest}
//         />)
// }

// export default CustomAsyncMultiSelect



import React from 'react';
import makeAnimated from 'react-select/animated';
import AsyncReactSelect from 'react-select/async';
import { useTheme } from '@mui/material/styles';

const CustomAsyncMultiSelect = ({
  loadOptions = () => {},
  className = '',
  placeholder = '',
  onChange,
  value,
  disabled,
  ...rest
}) => {
  const animatedComponents = makeAnimated();
  const theme = useTheme();

  const customStyles = {
    control: (provided, state) => ({
      ...provided,
      backgroundColor: disabled ? theme.palette.action.disabledBackground : '#fff',
      borderColor: state.isFocused ? theme.palette.primary.main : theme.palette.divider,
      boxShadow: state.isFocused ? `0 0 0 2px ${theme.palette.primary.light}` : 'none',
      '&:hover': {
        borderColor: theme.palette.primary.main,
      },
      minHeight: 40,
      fontFamily: theme.typography.fontFamily,
      fontSize: 14,
    }),
    menu: (provided) => ({
      ...provided,
      zIndex: 9999,
      fontFamily: theme.typography.fontFamily,
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected
        ? theme.palette.primary.main
        : state.isFocused
        ? theme.palette.action.hover
        : undefined,
      color: state.isSelected
        ? theme.palette.primary.contrastText
        : theme.palette.text.primary,
      fontSize: 14,
    }),
    multiValue: (provided) => ({
      ...provided,
      backgroundColor: theme.palette.primary.light,
    }),
    multiValueLabel: (provided) => ({
      ...provided,
      color: theme.palette.primary.contrastText,
    }),
    multiValueRemove: (provided) => ({
      ...provided,
      color: theme.palette.primary.contrastText,
      ':hover': {
        backgroundColor: theme.palette.primary.dark,
        color: theme.palette.common.white,
      },
    }),
    placeholder: (provided) => ({
      ...provided,
      color: theme.palette.text.secondary,
    }),
  };

  return (
    <AsyncReactSelect
      menuPosition="fixed"
      styles={customStyles}
      placeholder={placeholder}
      components={animatedComponents}
      loadOptions={loadOptions}
      cacheOptions
      value={value || []}
      defaultOptions
      isDisabled={disabled}
      className={className}
      onChange={(value) => {
        typeof onChange === 'function' && onChange(value);
      }}
      {...rest}
    />
  );
};

export default CustomAsyncMultiSelect;
