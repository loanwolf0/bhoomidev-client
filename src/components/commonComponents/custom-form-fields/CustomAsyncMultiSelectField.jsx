// import React from 'react';
// import { Controller } from 'react-hook-form';
// import makeAnimated from 'react-select/animated';
// import AsyncReactSelect from 'react-select/async';

// const CustomAsyncMultiSelectField = ({
//     name,
//     control,
//     rules = {},
//     loadOptions = () => { },
//     placeholder = '',
//     onChange,
//     disabled,
//     ...rest
// }) => {
//     const animatedComponents = makeAnimated();
//     return (
//         <Controller
//             control={control}
//             name={name}
//             rules={rules}
//             render={({ field }) => (
//                 <AsyncReactSelect
//                     menuPosition="fixed"
//                     className="fu-select-wrapper"
//                     classNamePrefix="fu-select"
//                     placeholder={placeholder}
//                     components={animatedComponents}
//                     loadOptions={loadOptions}
//                     cacheOptions
//                     defaultOptions
//                     {...field}
//                     onChange={(value) => {
//                         field.onChange(value);
//                         typeof onChange === 'function' && onChange(value)
//                     }}
//                     isDisabled={field.disabled || disabled}
//                     {...rest}
//                 />
//             )}
//         />
//     )
// }

// export default CustomAsyncMultiSelectField



import React from 'react';
import { Controller } from 'react-hook-form';
import makeAnimated from 'react-select/animated';
import AsyncReactSelect from 'react-select/async';
import { useTheme } from '@mui/material/styles';

const CustomAsyncMultiSelectField = ({
  name,
  control,
  rules = {},
  loadOptions = () => {},
  placeholder = '',
  onChange,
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
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field }) => (
        <AsyncReactSelect
          menuPosition="fixed"
          styles={customStyles}
          placeholder={placeholder}
          components={animatedComponents}
          loadOptions={loadOptions}
          cacheOptions
          defaultOptions
          {...field}
          isDisabled={field.disabled || disabled}
          onChange={(value) => {
            field.onChange(value);
            typeof onChange === 'function' && onChange(value);
          }}
          {...rest}
        />
      )}
    />
  );
};

export default CustomAsyncMultiSelectField;
