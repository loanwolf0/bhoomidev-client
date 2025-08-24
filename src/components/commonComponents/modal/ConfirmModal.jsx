import React, { useState } from 'react'
import Modal from './Modal'
import CircleLoader from './CircleLoader'

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title = 'Confirmation',
    message = 'Are you sure you want to proceed?',
    icons = [],
    confirmButtonText = 'Yes',
    confirmButtonVariant = 'sc-btn-sm sc-btn--primary',
    closeButtonText = 'No',
    showFooter = true,
    data = {}
}) => {
    const [isLoading, setIsLoading] = useState(false)

    const handleConfirm = async () => {
        if (isLoading) return
        setIsLoading(true)
        try {
            await onConfirm?.(data)
        } finally {
            setIsLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <Modal.Container show={isOpen} className="type-confirm dialog-centered">
            <Modal.Header title={title} onClose={onClose} />

            <Modal.Body>
                {icons.length > 0 && <i className={icons.join(' ')}></i>}
                <div className="d-flex flex-column gap-8 text-center">
                  
                    <p>{message}</p>
                </div>
            </Modal.Body>

            {showFooter && (
                <Modal.Footer>
                    <button
                        type="button"
                       className="sc-btn-sm sc-btn--secondary"
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        {closeButtonText}
                    </button>

                    {onConfirm && (
                        <button
                            type="button"
                            className={`btn ${confirmButtonVariant}`}
                            onClick={handleConfirm}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <div className="submit-loader">
                                        <div className="loader"></div>
                                    </div>
                                    {confirmButtonText}
                                </>
                            ) : (
                                confirmButtonText
                            )}
                        </button>
                    )}
                </Modal.Footer>
            )}
        </Modal.Container>
    )
}

export default ConfirmModal
