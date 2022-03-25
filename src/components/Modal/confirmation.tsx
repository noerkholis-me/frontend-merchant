import React, { ReactNode } from "react";
import { Box, Stack } from "@mui/material";
import Modal from "@mui/material/Modal";
import { NormalText } from "src/components/styled/text.styled";
import { Button } from "../styled/button.styled";

interface Props {
  open: boolean;
  handleClose?: () => void;
  description?: string;
  title?: string;
  confirmText?: string;
  cancelText?: string;
  titleStyle?: React.CSSProperties;
  descriptionStyle?: React.CSSProperties;
  handleConfirm: () => void;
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

const ConfirmationModal = ({
  open,
  handleClose,
  title,
  description,
  confirmText,
  cancelText,
  titleStyle,
  descriptionStyle,
  handleConfirm,
}: Props) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-description"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        {title && <NormalText style={titleStyle}>{title}</NormalText>}
        {description && (
          <NormalText style={descriptionStyle}>{description}</NormalText>
        )}
        <Stack direction={"row"} spacing={1} margin={"10px 0 0 0"}>
          <Button variant="primary" onClick={handleConfirm}>
            {confirmText ?? "Ya"}
          </Button>
          <Button variant="secondary" onClick={handleClose}>
            {cancelText ?? "Tidak"}
          </Button>
        </Stack>
      </Box>
    </Modal>
  );
};

export default ConfirmationModal;
