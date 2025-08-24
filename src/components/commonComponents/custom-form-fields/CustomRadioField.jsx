// import React from 'react'
// import { Controller } from 'react-hook-form';

// const CustomRadioFields = ({
//     name,
//     control,
//     options,
//     labels = {},
//     direction = "row",
//     disabled = false,
//     error,
// }) => (
//     <Controller
//         name={name}
//         control={control}
//         render={({ field }) => (
//             <div className={`d-flex gap-4 flex-${direction}`}>
//                 {options.map((opt) => (
//                     <div key={opt} className="cursor-pointer">
//                         <input
//                             type="radio"
//                             id={`${name}-${opt}`}
//                             value={opt}
//                             className="form-check-input me-2"
//                             checked={field.value === opt}
//                             onChange={() => field.onChange(opt)}
//                             disabled={disabled}
//                         />
//                         <label htmlFor={`${name}-${opt}`}>{labels[opt] || opt}</label>
//                     </div>
//                 ))}
//                 {error && <small className="text-danger">{error.message}</small>}
//             </div>
//         )}
//     />
// );

// export default CustomRadioFields;


import React from 'react';
import { Controller } from 'react-hook-form';
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
  FormHelperText
} from '@mui/material';

const CustomRadioFields = ({
  name,
  control,
  options = [],
  labels = {},
  direction = 'row',
  disabled = false,
  error,
  label, // Optional group label
}) => (
  <Controller
    name={name}
    control={control}
    render={({ field }) => (
      <FormControl component="fieldset" error={!!error} disabled={disabled}>
        {label && <FormLabel component="legend">{label}</FormLabel>}
        <RadioGroup
          row={direction === 'row'}
          {...field}
          onChange={(e) => field.onChange(e.target.value)}
        >
          {options.map((opt) => (
            <FormControlLabel
              key={opt}
              value={opt}
              control={<Radio />}
              label={labels[opt] || opt}
              disabled={disabled}
            />
          ))}
        </RadioGroup>
        {error && <FormHelperText>{error.message}</FormHelperText>}
      </FormControl>
    )}
  />
);

export default CustomRadioFields;
