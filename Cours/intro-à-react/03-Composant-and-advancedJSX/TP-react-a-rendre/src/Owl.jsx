import React from 'react';

const Owl = ({imageUrl,  description} ) => {
 if (!imageUrl || !description) {
    return (
        <div>
                <p>Image ou description manquante</p>
        </div>
    );
  }
  
  return (
    <div className="owl-card">
      <img src={imageUrl} alt="Owl" className="owl-image" />
      <p className="owl-description">{description}</p>
    </div>
  );
    
}
export default Owl;