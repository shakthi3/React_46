import { useState } from "react";

import {
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Typography,
} from "@mui/material";

function GenderRadio() {
  const [gender, setGender] = useState("");

  const handleChange = (e) => {
    setGender(e.target.value);
  };

  return (
    <FormControl
      sx={{
        marginTop: 10,
        marginLeft: 10,
      }}
    >
      <FormLabel>Gender</FormLabel>

      <RadioGroup value={gender} onChange={handleChange}>
        <FormControlLabel value="Male" control={<Radio />} label="Male" />

        <FormControlLabel value="Female" control={<Radio />} label="Female" />
      </RadioGroup>

      <Typography sx={{ marginTop: 2 }}>Selected: {gender}</Typography>
    </FormControl>
  );
}

export default GenderRadio;
