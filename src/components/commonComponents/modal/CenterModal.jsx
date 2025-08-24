import CircleLoader from "./CircleLoader";
import Modal from "./Modal";

const CenterModal = ({
    show,
    title,
    onClose,
    onConfirm,
    modalBody = "NOT FOUND",
    bodyLoader = false,
    btnLoader,
    setLoader,
    confirmButtonText = 'Yes',
    confirmButtonVariant = 'sc-btn-sm sc-btn--primary',
    showFooter = true,
    closeButtonText = 'No',
    size = 'dialog-centered',
    data = {},
    formId = ""
}) => {
    return (
        <Modal.Container show={show} size={size}>
            <Modal.Header title={title} onClose={onClose} />

            <Modal.Body>
                {bodyLoader ? (
                    <div className="modal-loader">
                        <CircleLoader />
                    </div>
                ) : (
                    modalBody
                )}
            </Modal.Body>

            {showFooter && (
                <Modal.Footer>
                    {closeButtonText === 'No' && confirmButtonText === 'Yes' ? (
                        <>
                            {(onConfirm || formId) && (
                                <button
                                    type="button"
                                    className={`btn ${confirmButtonVariant}`}
                                    onClick={() => {
                                        setLoader?.(!btnLoader);
                                        onConfirm?.(data);
                                    }}
                                    disabled={btnLoader}
                                >
                                    {btnLoader ? (
                                        <>
                                            <div className="submit-loader">
                                                <div className="loader"></div>
                                            </div>
                                            {confirmButtonText}
                                        </>
                                    ) : confirmButtonText}
                                </button>
                            )}
                            <button
                                type="button"
                               className="sc-btn-sm sc-btn--secondary"
                                onClick={onClose}
                            >
                                {closeButtonText}
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                className="sc-btn-sm sc-btn--secondary"
                                onClick={onClose}
                            >
                                {closeButtonText}
                            </button>
                            {(onConfirm || formId) && (
                                <button
                                    type={formId ? "submit" : "button"}
                                    className={`btn ${confirmButtonVariant}`}
                                    onClick={() => {
                                        setLoader?.(!btnLoader);
                                        onConfirm?.(data);
                                    }}
                                    form={formId}
                                    disabled={btnLoader}
                                >
                                    {btnLoader ? (
                                        <>
                                            <div className="submit-loader">
                                                <div className="loader"></div>
                                            </div>
                                            {confirmButtonText}
                                        </>
                                    ) : confirmButtonText}
                                </button>
                            )}
                        </>
                    )}
                </Modal.Footer>
            )}
        </Modal.Container>
    );
};

export default CenterModal;






// import React from "react";
// import { Dialog, DialogTitle, DialogContent, DialogActions, Button, CircularProgress } from "@mui/material";
// import CircleLoader from "./CircleLoader";

// const CenterModal = ({
//   show,
//   title,
//   onClose,
//   onConfirm,
//   modalBody = "NOT FOUND",
//   bodyLoader = false,
//   btnLoader,
//   setLoader,
//   confirmButtonText = "Yes",
//   confirmButtonVariant = "contained",
//   showFooter = true,
//   closeButtonText = "No",
//   size = "sm",
//   data = {},
//   formId = ""
// }) => {
//   return (
//     <Dialog
//       open={show}
//       onClose={onClose}
//       fullWidth
//       maxWidth={size}
//       sx={{
//         "& .MuiDialog-paper": {
//           borderRadius: "12px",
//           padding: "8px",
//         }
//       }}
//     >
//       <DialogTitle
//         sx={{
//           fontWeight: "bold",
//           fontSize: "1.2rem",
//           borderBottom: "1px solid #eee",
//         }}
//       >
//         {title}
//       </DialogTitle>

//       <DialogContent
//         sx={{
//           padding: "20px",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           minHeight: "100px",
//         }}
//       >
//         {bodyLoader ? <CircleLoader /> : modalBody}
//       </DialogContent>

//       {showFooter && (
//         <DialogActions
//           sx={{
//             padding: "16px",
//             borderTop: "1px solid #eee",
//           }}
//         >
//           <Button
//             variant="outlined"
//             size="small"
//             color="secondary"
//             onClick={onClose}
//           >
//             {closeButtonText}
//           </Button>

//           {(onConfirm || formId) && (
//             <Button
//               type={formId ? "submit" : "button"}
//               variant={confirmButtonVariant}
//               size="small"
//               onClick={() => {
//                 setLoader?.(!btnLoader);
//                 onConfirm?.(data);
//               }}
//               form={formId}
//               disabled={btnLoader}
//             >
//               {btnLoader ? (
//                 <>
//                   <CircularProgress size={16} sx={{ marginRight: "8px" }} />
//                   {confirmButtonText}
//                 </>
//               ) : (
//                 confirmButtonText
//               )}
//             </Button>
//           )}
//         </DialogActions>
//       )}
//     </Dialog>
//   );
// };

// export default CenterModal;
