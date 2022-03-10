import React, { ReactNode } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { NormalText } from "src/components/styled/text.styled";

interface Props {
  open: boolean;
  handleClose?: React.MouseEventHandler<HTMLDivElement>;
  description?: string;
  title?: string;
}

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: "10px",
  boxShadow: 24,
  p: 4,
};

const PopUp = ({ open, handleClose, title, description }: Props) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-description"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        {title && <NormalText>{title}</NormalText>}
        {description && <NormalText>{description}</NormalText>}
      </Box>
    </Modal>
  );
};

export default PopUp;
