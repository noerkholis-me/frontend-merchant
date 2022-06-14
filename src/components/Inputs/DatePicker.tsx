import * as React from "react";
import TextField, { TextFieldProps } from "@mui/material/TextField";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DesktopDatePicker } from "@mui/x-date-pickers/DesktopDatePicker";

interface DatePickerProps {
  value: any;
  onChange: any;
  minDate?: Date;
  disableFuture?: boolean;
}

export default function InputDate({
  value,
  onChange,
  minDate,
  disableFuture
}: DatePickerProps) {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <DesktopDatePicker
        value={value ?? null}
        disableFuture={disableFuture}
        onError={(ev) => console.log("Error callback", ev)}
        minDate={minDate}
        onChange={onChange}
        onMonthChange={(ev) => console.log("EVENT ON Month Change", ev)}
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
