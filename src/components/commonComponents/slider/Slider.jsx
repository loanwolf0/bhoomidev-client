  import React from 'react';
  import Carousel from 'react-multi-carousel';
  import 'react-multi-carousel/lib/styles.css';

  const Slider = ({ data ,type = ''}) => {
    // responsive settings for different screen sizes
    const responsive = {
      superLargeDesktop: {
        breakpoint: { max: 4000, min: 1024 },
        items: 1,
      },
      desktop: {
        breakpoint: { max: 1024, min: 768 },
        items: 1,
      },
      tablet: {
        breakpoint: { max: 768, min: 464 },
        items: 1,
      },
      mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
      },
    };


    return (
      <div>
        <Carousel responsive={responsive} infinite autoPlay autoPlaySpeed={2000}>
          {data.map((item, index) => (
            <div key={index} style={{ padding: '0px', textAlign: 'center' }}>
              <img
                src={item.image}
                alt={item.name}
                className={`w-full object-cover rounded-none ${type === 'GALLERY' ? 'gallery-modal-height' : 'slider-height'}`}
                // style={{ width: '100%', height: '350px', objectFit: 'cover', borderRadius: '0px' }}
              />
              {/* <p style={{ marginTop: '10px' }}>{item.name}</p> */}
            </div>
          ))}
        </Carousel>
      </div>
    );
  };

  export default Slider;