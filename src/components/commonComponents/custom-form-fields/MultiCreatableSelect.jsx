// import React from 'react'
// import { Controller } from 'react-hook-form';
// import CreatableSelect from 'react-select/creatable';
// import makeAnimated from 'react-select/animated';

// const MultiCreatableSelect = ({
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
//             <CreatableSelect
//                 menuPosition="fixed"
//                 placeholder={placeholder}
//                 components={animatedComponents}
//                 options={options}  
//                 isMulti = {isMulti}  
//                 onChange={(value) => {
//                     typeof onChange === 'function' && onChange(value)
//                 }}
//                 isDisabled={disabled}
//                 {...rest}
//             />         
//     )
// }

// export default MultiCreatableSelect



import React from 'react';
import CreatableSelect from 'react-select/creatable';
import makeAnimated from 'react-select/animated';
import { useTheme } from '@mui/material/styles';

const MultiCreatableSelect = ({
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
    <CreatableSelect
      isMulti={isMulti}
      menuPosition="fixed"
      placeholder={placeholder}
      components={animatedComponents}
      options={options}
      styles={customStyles}
      onChange={(value) => typeof onChange === 'function' && onChange(value)}
      isDisabled={disabled}
      {...rest}
    />
  );
};

export default MultiCreatableSelect;
