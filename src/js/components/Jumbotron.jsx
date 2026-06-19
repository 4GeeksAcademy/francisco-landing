import React from "react"
  const Jumbotron=()=>
  {
    return (

    <>
    <h1>Jumbotron</h1>
    <div id="carouselExample" className="carousel slide" style={{color:"black"}}>
  <div className="carousel-inner">
    <div className="carousel-item active" style={{color:"black"}}>
      <img src="..." className="d-block w-100" alt="..."/>
      <p>Vnetana 1</p>
      <button type="button" className="btn btn-primary" >AÑADIR AL CARRITO</button>
    </div>
    <div className="carousel-item">
      <img src="..." className="d-block w-100" alt="..."/>
      <p>Vnetana 2</p>
      <button type="button" className="btn btn-primary">AÑADIR AL CARRITO</button>
    </div>
    <div className="carousel-item">
      <img src="..." className="d-block w-100" alt="..."/>
      <p>Vnetana 3</p>
      <button type="button" className="btn btn-primary">AÑADIR AL CARRITO</button>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
 

    </>
    )
  }
   export default Jumbotron

   