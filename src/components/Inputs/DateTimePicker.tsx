import TextField from "@mui/material/TextField";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";

interface InputDateTimeProps {
  value: Date | string | null;
  onChange: any;
}

const InputDateTime = ({ value, onChange }: InputDateTimeProps) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DateTimePicker
        label=""
        value={value}
        disableIgnoringDatePartForTimeValidation
        onError={() => null}
        onChange={onChange}
        ampm={false}
        renderInput={(params) => <TextField size={"small"} {...params} />}
      />
    </LocalizationProvider>
  );
};

export default InputDateTime;
