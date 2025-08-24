// import React from 'react'
// import { Controller } from 'react-hook-form';
// import CreatableSelect from 'react-select/creatable';
// import makeAnimated from 'react-select/animated';

// const CustomMultiCreatableSelectField = ({
//     name,
//     control,
//     rules = {},
//     options = [],
//     placeholder = '',
//     onChange,
//     disabled,
//     isMulti,
//     ...rest
// }) => {

//     const animatedComponents = makeAnimated();

//     return (
//         <Controller
//             control={control}
//             name={name}
//             rules={rules}
//             render={({ field }) => (
//                 <CreatableSelect
//                     className={`fu-select-wrapper `}
//                     classNamePrefix="fu-select"
//                     menuPosition="fixed"
//                     placeholder={placeholder}
//                     components={animatedComponents}
//                     options={options}
//                     isMulti = {isMulti}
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

// export default CustomMultiCreatableSelectField



import React from 'react';
import { Controller } from 'react-hook-form';
import CreatableSelect from 'react-select/creatable';
import makeAnimated from 'react-select/animated';
import { useTheme } from '@mui/material/styles';

const CustomMultiCreatableSelectField = ({
  name,
  control,
  rules = {},
  options = [],
  placeholder = '',
  onChange,
  disabled,
  isMulti = true,
  ...rest
}) => {
  const theme = useTheme();
  const animatedComponents = makeAnimated();

  const customStyles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: disabled ? theme.palette.action.disabledBackground : '#fff',
      borderColor: state.isFocused ? theme.palette.primary.main : theme.palette.divider,
      boxShadow: state.isFocused ? `0 0 0 1px ${theme.palette.primary.main}` : 'none',
      '&:hover': {
        borderColor: theme.palette.primary.main,
      },
      minHeight: 40,
      fontSize: 14,
    }),
    menu: (base) => ({
      ...base,
      zIndex: 1300,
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
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field }) => (
        <CreatableSelect
          isMulti={isMulti}
          menuPosition="fixed"
          placeholder={placeholder}
          components={animatedComponents}
          options={options}
          styles={customStyles}
          {...field}
          onChange={(value) => {
            field.onChange(value);
            typeof onChange === 'function' && onChange(value);
          }}
          isDisabled={field.disabled || disabled}
          {...rest}
        />
      )}
    />
  );
};

export default CustomMultiCreatableSelectField;
