import React from "react";


import "./Bikes.css";

 function Bikes() 
{
  return (

    <div className="bike-section">


      <div className="bike-section">

        <h2>Popular Bikes</h2>

        <div className="bike-container">

          <div className="bike-card">
            <img 
    src="https://imgd.aeplcdn.com/664x374/n/bw/models/colors/yamaha-select-model-metallic-red-1704802630538.png?q=80"
    alt="Yamaha R15"
  />
            <h3>Yamaha R15</h3>
            <p>Sport Bike • ₹999day</p>
            <button className="btn">Rent Now</button>
          </div>

          <div className="bike-card">
             <img 
    src="https://imgd.aeplcdn.com/1056x594/n/oxqqleb_1768251.jpg?q=80"
    alt="Royal Enfield Classic 350"
  />
            <h3>Royal Enfield Classic 350</h3>
            <p>Cruiser • ₹1200/day</p>
            <button className="btn">Rent Now</button>
          </div>

          <div className="bike-card">
            <img 
       src="https://imgd.aeplcdn.com/664x374/n/cw/ec/129743/duke-200-right-side-view.jpeg?isig=0&q=80"
    alt="KTM Duke 200"
  />
            <h3>KTM Duke 200</h3>
            <p>Street Bike • ₹1100/day</p>
            <button className="btn">Rent Now</button>
          </div>

          <div className="bike-card">
             <img 
      src="https://bubhandari.net/wp-content/uploads/2020/09/Bike-1.jpg"
    alt="Honda CB Hornet 2.0"
  />
      <h3>Honda CB Hornet 2.0</h3>
      <p>City Bike • ₹900/day</p>
      <button className="btn">Rent Now</button>
    </div>

    <div className="bike-card">
       <img 
      src="https://imgd.aeplcdn.com/1056x594/n/bw/models/colors/ktm-select-model-orange-1709625525904.png?q=80"
    alt="KTM RC 390"
  />
      <h3>KTM RC 390</h3>
      <p>Racing Bike • ₹1600/day</p>
      <button className="btn">Rent Now</button>
    </div>

    <div className="bike-card">
       <img 
      src="https://www.royalenfield.com/content/dam/royal-enfield/usa/motorcycles/himalayan/colours/new-colors/studio-shots/mirage-silver/side-view.png"
      alt="Royal Enfield Himalayan"
  />
      <h3>Royal Enfield Himalayan</h3>
      <p>Adventure Bike • ₹1400/day</p>
      <button className="btn">Rent Now</button>
    </div>

    <div className="bike-card">
       <img
    src="https://cdn.bikedekho.com/processedimages/bajaj/2025-dominar-400/source/2025-dominar-40068d1482ef3d04.jpg"
    alt="Bajaj Dominar 400"
  />
      <h3>Bajaj Dominar 400</h3>
      <p>Touring Bike • ₹1500/day</p>
      <button className="btn">Rent Now</button>
    </div>

    <div className="bike-card">
       <img 
    src="https://imgd.aeplcdn.com/476x268/bw/models/yamaha-mt-15-bs-vi20200204191522.jpg"
    alt="Yamaha MT-15"
  />
      <h3>Yamaha MT-15</h3>
      <p>Naked Sport • ₹1000/day</p>
      <button className="btn">Rent Now</button>
    </div>

    <div className="bike-card">
       <img 
    src="https://cdn.bikedekho.com/processedimages/hero/xpulse-200/source/xpulse-20068d23076426ed.jpg?tr=w-360"
    alt="Hero Xpulse 200"
  />
      <h3>Hero Xpulse 200</h3>
      <p>Adventure Bike • ₹1050/day</p>
      <button className="btn">Rent Now</button>
    </div>

    <div className="bike-card">
       <img 
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtq3zxiDpGpOI8r_K3PfyyfPIRt-eoXDD0wA&s"
    alt="Suzuki Gixxer SF"
  />
      <h3>Suzuki Gixxer SF</h3>
      <p>Sport Bike • ₹950/day</p>
      <button className="btn">Rent Now</button>
    </div>


        </div>

      </div>

    </div>
  );
}

export default Bikes;