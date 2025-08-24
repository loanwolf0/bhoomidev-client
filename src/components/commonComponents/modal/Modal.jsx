// import { useEffect, useRef, useState } from 'react';

// // Modal Container Component
// const ModalContainer = ({ 
//   show, 
//   size = 'dialog-centered', 
//   className = "", 
//   children ,
//   onClose
// }) => {
//   const [isVisible, setIsVisible] = useState(false);
//   const modalRef = useRef(null);

//   useEffect(() => {
//     if (show) {
//       setIsVisible(true);
//       document.body.style.overflow = 'hidden';
//     } else {
//       const timer = setTimeout(() => setIsVisible(false), 300);
//       document.body.style.overflow = '';
//       return () => clearTimeout(timer);
//     }
//   }, [show]);

//   useEffect(() => {
//     const handleEscape = (e) => {
//       if (e.key === 'Escape' && show) {
//         onClose?.();
//       }
//     };
//     window.addEventListener('keydown', handleEscape);
//     return () => window.removeEventListener('keydown', handleEscape);
//   }, [show]);

//   if (!isVisible) return null;

//   return (
//     <div 
//       ref={modalRef}
//       className={`modal ${show ? 'modal-show' : ''}`}
//       onClick={(e) => e.target === modalRef.current && onClose?.()}
//     >
//       <div className={`modal-dialog ${size} ${className}`}>
//         <div className="modal-content">
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Modal Header Component
// const ModalHeader = ({ title, onClose, children }) => {
//   return (
//     <div className="modal-header">
//       <h3 className="modal-title">{title}</h3>
//       {children}
//       <button 
//         type="button" 
//         className="modal-close" 
//         onClick={onClose}
//         aria-label="Close"
//       >
//         &times;
//       </button>
//     </div>
//   );
// };

// // Modal Body Component
// const ModalBody = ({ children, className = "" }) => {
//   return (
//     <div className={`modal-body ${className}`}>
//       {children}
//     </div>
//   );
// };

// // Modal Footer Component
// const ModalFooter = ({ children }) => {
//   return (
//     <div className="modal-footer">
//       {children}
//     </div>
//   );
// };

// const Modal = {
//   Container: ModalContainer,
//   Header: ModalHeader,
//   Body: ModalBody,
//   Footer: ModalFooter
// };

// export default Modal




import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ModalContainer = ({
  show,
  size = "md", // sm, md, lg
  className = "",
  children,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  // Handle mount/unmount animation logic
  useEffect(() => {
    if (show) {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = "";
      return () => clearTimeout(timer);
    }
  }, [show]);

  // Escape key close
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && show) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [show]);

  if (!isVisible) return null;

  return (
    <Dialog
      open={show}
      onClose={onClose}
      maxWidth={size}
      fullWidth
      className={className}
    >
      {children}
    </Dialog>
  );
};

const ModalHeader = ({ title, onClose, children }) => {
  return (
    <DialogTitle
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        pr: 2,
      }}
    >
      <span>{title}</span>
      {children}
      <IconButton
        aria-label="close"
        onClick={onClose}
        sx={{
          color: (theme) => theme.palette.grey[500],
        }}
      >
        <CloseIcon />
      </IconButton>
    </DialogTitle>
  );
};

const ModalBody = ({ children, className = "" }) => {
  return (
    <DialogContent dividers className={className}>
      {children}
    </DialogContent>
  );
};

const ModalFooter = ({ children }) => {
  return <DialogActions>{children}</DialogActions>;
};

const Modal = {
  Container: ModalContainer,
  Header: ModalHeader,
  Body: ModalBody,
  Footer: ModalFooter,
};

export default Modal;





