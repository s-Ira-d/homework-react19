import { useEffect } from "react";

import { Overlay, ModalWindow, ModalImage } from "./Modal.styled";

export default function Modal({ image, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <Overlay onClick={handleBackdropClick}>
      <ModalWindow>
        <ModalImage src={image} alt="" />
      </ModalWindow>
    </Overlay>
  );
}
