import * as React from "react";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

interface DatePickerProps {
  value: any;
  onChange: any;
  minDate?: Date;
}

export default function InputDate({
  value,
  onChange,
  minDate,
}: DatePickerProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DesktopDatePicker
        value={value}
        onError={() => null}
        minDate={minDate}
        onChange={onChange}
        InputProps={{
          sx: { height: 45 },
        }}
        renderInput={(params: JSX.IntrinsicAttributes & TextFieldProps) => (
          <TextField {...params} />
        )}
      />
    </LocalizationProvider>
  );
}
