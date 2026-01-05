import React from "react";
import Footer from "../components/Footer";
import PageHeader from "../components/PageHeader";

const Gallery = () => {
  return (
    <div>
      <PageHeader pageTitle="Our Gallery" />
      <div className="gallery-cards">
        <div className="filters">
          <ul> 
            <li>
              <button>All</button>
            </li>
            <li>
              <button>Kids</button>
            </li>
            <li>
              <button>Adults</button>
            </li>
          </ul>
          <div className="Image-Holder"></div>
          <h2>Videos</h2>
          <div className="Video-Holder"></div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Gallery;
