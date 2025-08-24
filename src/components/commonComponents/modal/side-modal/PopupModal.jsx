const SideModalContainer = ({ 
    children, 
    show, 
    size = '', 
    position = 'right'  // Default to right
}) => {
    console.log("check contyainer position =",position);
    
    return (
        <div className={`custom-modal-overlay ${show ? 'show' : ''}`}>
      <div className={`custom-modal ${size} ${position === 'left' ? 'left' : 'right'}`}>
                {children}
            </div>
        </div>
    );
};

const ModalHeader = ({ title, onClose }) => (
    <div className="modal-header">
        <h3 className="modal-title">{title}</h3>
        <button type="button" className="modal-close" onClick={onClose}>
            &times;
        </button>
    </div>
);

const ModalBody = ({ children }) => (
    <div className="modal-body">
        {children}
    </div>
);

const ModalFooter = ({ children }) => (
    <div className="modal-footer">
        {children}
    </div>
);

const Modal = {
    SideContainer: SideModalContainer,
    Header: ModalHeader,
    Body: ModalBody,
    Footer: ModalFooter
};

export default Modal;















// // Modal.js
// const SideModalContainer = ({ children, show, size = '', position = 'right' }) => {
//     if (!show) return null;
//     return (
//         <div className={`custom-modal-overlay ${show ? 'show' : ''}`}>
//             <div className={`custom-modal ${size} ${position === 'right' ? 'slide-in-right' : ''}`}>
//                 {children}
//             </div>
//         </div>
//     );
// };

// const ModalHeader = ({ title, onClose }) => (
//     <div className="modal-header">
//         <h5 className="modal-title">{title}</h5>
//         <button type="button" className="btn-close" onClick={onClose}>
//             ×
//         </button>
//     </div>
// );

// const ModalBody = ({ children }) => (
//     <div className="modal-body">
//         {children}
//     </div>
// );

// const ModalFooter = ({ children }) => (
//     <div className="modal-footer">
//         {children}
//     </div>
// );

// const Modal = {
//     SideContainer: SideModalContainer,
//     Header: ModalHeader,
//     Body: ModalBody,
//     Footer: ModalFooter
// };

// export default Modal;
