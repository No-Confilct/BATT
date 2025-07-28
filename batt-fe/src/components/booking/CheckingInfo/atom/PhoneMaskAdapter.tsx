import * as React from 'react';
import { IMaskInput } from 'react-imask';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';

interface Props {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
}

const PhoneMaskAdapter = React.forwardRef<HTMLInputElement, Props>(
  function PhoneMaskAdapter(props, ref) {
    const { onChange, ...other } = props;
    return (
      <IMaskInput
        {...other}
        mask="000-0000-0000"
        definitions={{
          '0': /[0-9]/,
        }}
        inputRef={ref}
        onAccept={(value: any) => onChange({ target: { name: props.name, value } })}
        overwrite
      />
    );
  },
);

// export default function InputReactImask() {
//   const [value, setValue] = React.useState('010-1234-5678');
//   return (
//     <FormControl>
//       <FormLabel>Label</FormLabel>
//       <Input
//         value={value}
//         onChange={(event) => setValue(event.target.value)}
//         placeholder="Placeholder"
//         slotProps={{ input: { component: PhoneMaskAdapter } }}
//       />
//     </FormControl>
//   );
// }
