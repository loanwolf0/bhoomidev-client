import popupModal from "./PopupModal"
import CircleLoader from "../CircleLoader";
import EmptyContent from "../EmptyContent";
import "./Sidepopup.css";

const SideModal = ({
    show,
    title,
    onClose,
    onConfirm,
    position='right',
    modalBody = <EmptyContent message="NOT FOUND" />,
    btnLoader,
    setLoader,
    confirmButtonText = 'Save',
    confirmButtonVariant = 'sc-btn-sm sc-btn--primary',
    showFooter = true,
    closeButtonText = 'Cancel',
    size = 'modal-side',
    data = {},
    formId = ""
}) => {
    const handleConfirm = () => {
        if (setLoader) setLoader(true);
        if (onConfirm) onConfirm(data);
    };
console.log("position check =",position);

    return (
        
        <popupModal.SideContainer show={show} size={size} position={position}>
            <popupModal.Header title={title} onClose={onClose} />
            <popupModal.Body>
                {modalBody}
            </popupModal.Body>
            {showFooter && (
                <popupModal.Footer>
                    <button type="button" className="sc-btn-sm sc-btn--secondary" onClick={onClose}>
                        {closeButtonText}
                    </button>
                    {(onConfirm || formId) && (
                        <button
                            type="submit"
                            className={`btn ${confirmButtonVariant}`}
                            onClick={handleConfirm}
                            form={formId}
                            disabled={btnLoader}
                        >
                            {btnLoader ? (
                                <div className="submit-loader">
                                    <CircleLoader size="20px" />
                                    {confirmButtonText}
                                </div>
                            ) : confirmButtonText}
                        </button>
                    )}
                </popupModal.Footer>
            )}
        </popupModal.SideContainer>
    );
};

export default SideModal;
