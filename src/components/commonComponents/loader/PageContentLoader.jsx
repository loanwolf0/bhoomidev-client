import React from 'react'

const PageContentLoader = ({ height }) => {
    return (
        <div className='content-loader-section' style={{ height: height ? height : "80px" }}>
            <div className="loading-dots"><span className="Futura-PT-Demi mr-2">Loading &nbsp;</span>
                <div className="loading-dots--dot"></div>
                <div className="loading-dots--dot"></div>
                <div className="loading-dots--dot"></div>
            </div>
        </div>
    )
}

export default PageContentLoader

