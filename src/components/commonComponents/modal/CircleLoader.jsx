import React from 'react'

const CircleLoader = ({ isLoading, children = <></> }) => {
    return (
        <>
            {isLoading &&
                <div className="mt-3 d-flex align-items-center justify-content-center">
                    <span className="Futura-PT-Demi mr-1">Loading </span>
                    <div className="loading-dots">
                        <div className="loading-dots--dot"></div>
                        <div className="loading-dots--dot"></div>
                        <div className="loading-dots--dot"></div>
                    </div>
                </div>}
            {!isLoading && children}
        </>
    )
}

export default CircleLoader;