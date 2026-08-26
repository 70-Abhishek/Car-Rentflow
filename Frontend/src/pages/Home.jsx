// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Home.css';

// function Home() {
//   const [cars, setCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get('/api/cars')
//       .then(res => {
//         setCars(res.data);
//         setLoading(false);
//       })
//       .catch(err => console.error(err));
//   }, []);

//   const handleBrowse = () => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       navigate('/cars');
//     } else {
//       // If not logged in, go to register page (or login?)
//       // The user said: "if the user already register redirect to login page"
//       // So we can go to /login and they can login or register from there.
//       // But to be safe, we'll send them to /login.
//       navigate('/login');
//     }
//   };

//   if (loading) {
//     return <div className="loading">Loading cars...</div>;
//   }

//   // Duplicate the array for seamless scrolling
//   const doubledCars = [...cars, ...cars, ...cars];

//   return (
//     <div className="home">
//       {/* Hero Section */}
//       <section className="hero">
//         <h1>🚗 Drive Your Dream Car</h1>
//         <p>Rent the best cars at affordable prices. Explore our fleet and book now.</p>
//         <button onClick={handleBrowse} className="btn btn-primary">Browse All Cars</button>
//       </section>

//       {/* Featured Cars - Continuous Scrolling */}
//       <section className="featured">
//         <h2>✨ Featured Cars</h2>
//         <div className="car-scroll-container">
//           <div className="car-scroll-track">
//             {doubledCars.map((car, index) => (
//               <div key={`${car._id}-${index}`} className="car-slide">
//                 <img 
//                   src={car.image || 'https://via.placeholder.com/400x300?text=Car'} 
//                   alt={car.name}
//                   className="car-slide-image"
//                 />
//                 <div className="car-slide-info">
//                   <h3>{car.name}</h3>
//                   <p className="car-slide-price">₹{car.pricePerDay}/day</p>
//                   <p className="car-slide-meta">{car.fuelType} • {car.seatingCapacity} Seats</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Quick Stats */}
//       <section className="stats-section">
//         <div className="stat-item">
//           <h3>🚗 {cars.length}+</h3>
//           <p>Cars Available</p>
//         </div>
//         <div className="stat-item">
//           <h3>⭐ 4.8</h3>
//           <p>Average Rating</p>
//         </div>
//         <div className="stat-item">
//           <h3>🏆 500+</h3>
//           <p>Happy Customers</p>
//         </div>
//         <div className="stat-item">
//           <h3>📍 10+</h3>
//           <p>Locations</p>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;

// ---------------------------------------------------------------------------
// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Home.css';

// function Home() {
//   const [cars, setCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get('/api/cars')
//       .then(res => {
//         setCars(res.data);
//         setLoading(false);
//       })
//       .catch(err => console.error(err));
//   }, []);

//   const handleBrowse = () => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       navigate('/cars');
//     } else {
//       navigate('/login');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//         <p>Loading amazing cars...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="home">
//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1 className="hero-title">Drive Your Dream Car</h1>
//           <p className="hero-subtitle">Rent premium vehicles at unbeatable prices. Adventure awaits.</p>
//           <button onClick={handleBrowse} className="btn btn-primary btn-lg">
//             <span>Browse All Cars</span>
//             <i className="ti ti-arrow-right"></i>
//           </button>
//         </div>
//         <div className="hero-background">
//           <div className="hero-accent accent-1"></div>
//           <div className="hero-accent accent-2"></div>
//         </div>
//       </section>

//       {/* Featured Cars Section */}
//       <section className="featured-section">
//         <div className="section-header">
//           <h2>Featured Fleet</h2>
//           <p>Handpicked vehicles for every journey</p>
//         </div>

//         {cars.length > 0 ? (
//           <div className="cars-grid">
//             {cars.slice(0, 6).map((car) => (
//               <div key={car._id} className="car-card">
//                 <div className="car-image-wrapper">
//                   <img 
//                     src={car.image || 'https://via.placeholder.com/400x300?text=Car'} 
//                     alt={car.name}
//                     className="car-image"
//                   />
//                   <div className="car-badge">
//                     <span className="badge-fuel">{car.fuelType}</span>
//                   </div>
//                 </div>
                
//                 <div className="car-details">
//                   <h3 className="car-name">{car.name}</h3>
                  
//                   <div className="car-specs">
//                     <div className="spec">
//                       <i className="ti ti-users"></i>
//                       <span>{car.seatingCapacity} seats</span>
//                     </div>
//                     <div className="spec">
//                       <i className="ti ti-fuel"></i>
//                       <span>{car.fuelType}</span>
//                     </div>
//                   </div>

//                   <div className="car-footer">
//                     <div className="price-section">
//                       <span className="price-label">From</span>
//                       <span className="price-amount">₹{car.pricePerDay}</span>
//                       <span className="price-period">/day</span>
//                     </div>
//                     <button className="btn btn-outline btn-sm">
//                       View Details
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="empty-state">
//             <p>No cars available at the moment</p>
//           </div>
//         )}

//         <div className="view-all">
//           <button onClick={handleBrowse} className="btn btn-secondary">
//             View All {cars.length} Cars
//           </button>
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="benefits-section">
//         <div className="section-header">
//           <h2>Why Choose Us</h2>
//           <p>Industry-leading rental experience</p>
//         </div>

//         <div className="benefits-grid">
//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-currency-rupee"></i>
//             </div>
//             <h3>Best Prices</h3>
//             <p>Competitive rates without compromising on quality or service</p>
//           </div>

//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-shield-check"></i>
//             </div>
//             <h3>Safe & Secure</h3>
//             <p>All vehicles inspected and fully insured for your peace of mind</p>
//           </div>

//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-24-hours"></i>
//             </div>
//             <h3>24/7 Support</h3>
//             <p>Round-the-clock customer support for any assistance needed</p>
//           </div>

//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-location"></i>
//             </div>
//             <h3>Multiple Locations</h3>
//             <p>Convenient pickup and drop-off at 10+ premium locations</p>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="stats-section">
//         <div className="stats-grid">
//           <div className="stat-card">
//             <div className="stat-number">{cars.length}+</div>
//             <div className="stat-label">Premium Vehicles</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-number">4.8★</div>
//             <div className="stat-label">Average Rating</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-number">500+</div>
//             <div className="stat-label">Happy Customers</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-number">10+</div>
//             <div className="stat-label">Locations</div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="cta-section">
//         <div className="cta-content">
//           <h2>Ready for Your Next Adventure?</h2>
//           <p>Start your journey today with our premium vehicle rental service</p>
//           <button onClick={handleBrowse} className="btn btn-primary btn-lg">
//             Rent Now
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;

// ------------------------------------------------------------------- 22222222222222222222----------------------------

// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import './Home.css';

// function Home() {
//   const [cars, setCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     axios.get('/api/cars')
//       .then(res => {
//         setCars(res.data);
//         setLoading(false);
//       })
//       .catch(err => console.error(err));
//   }, []);

//   const handleBrowse = () => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       navigate('/cars');
//     } else {
//       navigate('/login');
//     }
//   };

//   if (loading) {
//     return (
//       <div className="loading-container">
//         <div className="spinner"></div>
//         <p>Loading amazing cars...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="home">
//       {/* Hero Section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1 className="hero-title">Drive Your Dream Car</h1>
//           <p className="hero-subtitle">Rent premium vehicles at unbeatable prices. Adventure awaits.</p>
//           <button onClick={handleBrowse} className="btn btn-primary btn-lg">
//             <span>Browse All Cars</span>
//             <i className="ti ti-arrow-right"></i>
//           </button>
//         </div>
//         <div className="hero-background">
//           <div className="hero-accent accent-1"></div>
//           <div className="hero-accent accent-2"></div>
//         </div>
//       </section>

//       {/* Featured Cars Section */}
//       <section className="featured-section">
//         <div className="section-header">
//           <h2>Featured Fleet</h2>
//           <p>Handpicked vehicles for every journey</p>
//         </div>

//         {cars.length > 0 ? (
//           <div className="cars-grid">
//             {cars.slice(0, 6).map((car) => (
//               <div key={car._id} className="car-card">
//                 <div className="car-image-wrapper">
//                   <img 
//                     src={car.image || 'https://via.placeholder.com/400x300?text=Car'} 
//                     alt={car.name}
//                     className="car-image"
//                   />
//                   <div className="car-badge">
//                     <span className="badge-fuel">{car.fuelType}</span>
//                   </div>
//                 </div>
                
//                 <div className="car-details">
//                   <h3 className="car-name">{car.name}</h3>
                  
//                   <div className="car-specs">
//                     <div className="spec">
//                       <i className="ti ti-users"></i>
//                       <span>{car.seatingCapacity} seats</span>
//                     </div>
//                     <div className="spec">
//                       <i className="ti ti-fuel"></i>
//                       <span>{car.fuelType}</span>
//                     </div>
//                   </div>

//                   <div className="car-footer">
//                     <div className="price-section">
//                       <span className="price-label">From</span>
//                       <span className="price-amount">₹{car.pricePerDay}</span>
//                       <span className="price-period">/day</span>
//                     </div>
//                     <button className="btn btn-outline btn-sm">
//                       View Details
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="empty-state">
//             <p>No cars available at the moment</p>
//           </div>
//         )}

//         <div className="view-all">
//           <button onClick={handleBrowse} className="btn btn-secondary">
//             View All {cars.length} Cars
//           </button>
//         </div>
//       </section>

//       {/* Why Choose Us */}
//       <section className="benefits-section">
//         <div className="section-header">
//           <h2>Why Choose Us</h2>
//           <p>Industry-leading rental experience</p>
//         </div>

//         <div className="benefits-grid">
//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-currency-rupee"></i>
//             </div>
//             <h3>Best Prices</h3>
//             <p>Competitive rates without compromising on quality or service</p>
//           </div>

//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-shield-check"></i>
//             </div>
//             <h3>Safe & Secure</h3>
//             <p>All vehicles inspected and fully insured for your peace of mind</p>
//           </div>

//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-24-hours"></i>
//             </div>
//             <h3>24/7 Support</h3>
//             <p>Round-the-clock customer support for any assistance needed</p>
//           </div>

//           <div className="benefit-card">
//             <div className="benefit-icon">
//               <i className="ti ti-location"></i>
//             </div>
//             <h3>Multiple Locations</h3>
//             <p>Convenient pickup and drop-off at 10+ premium locations</p>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="stats-section">
//         <div className="stats-grid">
//           <div className="stat-card">
//             <div className="stat-number">{cars.length}+</div>
//             <div className="stat-label">Premium Vehicles</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-number">4.8★</div>
//             <div className="stat-label">Average Rating</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-number">500+</div>
//             <div className="stat-label">Happy Customers</div>
//           </div>
//           <div className="stat-card">
//             <div className="stat-number">10+</div>
//             <div className="stat-label">Locations</div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="cta-section">
//         <div className="cta-content">
//           <h2>Ready for Your Next Adventure?</h2>
//           <p>Start your journey today with our premium vehicle rental service</p>
//           <button onClick={handleBrowse} className="btn btn-primary btn-lg">
//             Rent Now
//           </button>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;

// ---------------------------------  33333333333333333333--------------------------
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [suggestion, setSuggestion] = useState('popular');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/cars')
      .then(res => {
        setCars(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  const handleBrowse = () => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/cars');
    } else {
      navigate('/login');
    }
  };

  const handleViewDetails = (carId) => {
    const token = localStorage.getItem('token');
    navigate(token ? `/cars/${carId}` : '/login');
  };

  const suggestionOptions = [
    { id: 'popular', label: 'Popular picks', icon: 'ti-star' },
    { id: 'family', label: 'Family trips', icon: 'ti-users' },
    { id: 'budget', label: 'Best value', icon: 'ti-wallet' },
    { id: 'electric', label: 'Electric drive', icon: 'ti-bolt' }
  ];

  const recommendedCars = cars.filter((car) => {
    if (suggestion === 'family') return car.seatingCapacity >= 7;
    if (suggestion === 'budget') return car.pricePerDay <= 4000;
    if (suggestion === 'electric') return car.fuelType === 'Electric';
    return car.availability !== false;
  }).slice(0, 3);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading amazing cars...</p>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Drive Your Dream Car</h1>
          <p className="hero-subtitle">Rent premium vehicles at unbeatable prices. Adventure awaits.</p>
          <button onClick={handleBrowse} className="btn btn-primary btn-lg">
            <span>Browse All Cars</span>
            <i className="ti ti-arrow-right"></i>
          </button>
        </div>
        <div className="hero-background">
          <div className="hero-accent accent-1"></div>
          <div className="hero-accent accent-2"></div>
        </div>
      </section>

      <section className="suggestions-section" aria-labelledby="suggestions-title">
        <div className="suggestions-copy">
          <span className="suggestions-kicker">Find your match</span>
          <h2 id="suggestions-title">A better car for every plan</h2>
          <p>Tell us what your trip needs and we will point you toward a few strong choices.</p>
        </div>
        <div className="suggestion-options" role="group" aria-label="Choose a car recommendation">
          {suggestionOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`suggestion-option ${suggestion === option.id ? 'active' : ''}`}
              onClick={() => setSuggestion(option.id)}
              aria-pressed={suggestion === option.id}
            >
              <i className={`ti ${option.icon}`}></i>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
        <div className="suggestion-results">
          {recommendedCars.length > 0 ? recommendedCars.map((car) => (
            <button
              key={car._id}
              type="button"
              className="suggestion-car"
              onClick={() => handleViewDetails(car._id)}
            >
              <img src={car.image || 'https://via.placeholder.com/400x300?text=Car'} alt={car.name} />
              <span className="suggestion-car-info">
                <strong>{car.name}</strong>
                <small>₹{car.pricePerDay}/day · {car.seatingCapacity} seats</small>
              </span>
              <i className="ti ti-arrow-up-right"></i>
            </button>
          )) : (
            <p className="suggestion-empty">No exact matches yet. Browse the full fleet for more choices.</p>
          )}
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="featured-section">
        <div className="section-header">
          <h2>Featured Fleet</h2>
          <p>Handpicked vehicles for every journey</p>
        </div>

        {cars.length > 0 ? (
          <div className="cars-grid">
            {cars.slice(0, 6).map((car) => (
              <div key={car._id} className="car-card">
                <div className="car-image-wrapper">
                  <img 
                    src={car.image || 'https://via.placeholder.com/400x300?text=Car'} 
                    alt={car.name}
                    className="car-image"
                  />
                  <div className="car-badge">
                    <span className="badge-fuel">{car.fuelType}</span>
                  </div>
                </div>
                
                <div className="car-details">
                  <h3 className="car-name">{car.name}</h3>
                  
                  <div className="car-specs">
                    <div className="spec">
                      <i className="ti ti-users"></i>
                      <span>{car.seatingCapacity}</span>
                    </div>
                    <div className="spec">
                      <i className="ti ti-fuel"></i>
                      <span>{car.fuelType}</span>
                    </div>
                  </div>

                  <div className="car-footer">
                    <div className="price-section">
                      <span className="price-label">Price</span>
                      <span className="price-amount">₹{car.pricePerDay}</span>
                      <span className="price-period">/day</span>
                    </div>
                    <button
                      onClick={() => handleViewDetails(car._id)}
                      className="btn btn-primary btn-sm"
                    >
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No cars available at the moment</p>
          </div>
        )}

        <div className="view-all">
          <button onClick={handleBrowse} className="btn btn-secondary">
            View All {cars.length} Cars
          </button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="benefits-section">
        <div className="section-header">
          <h2>Why Choose Us</h2>
          <p>Industry-leading rental experience</p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">
              <i className="ti ti-currency-rupee"></i>
            </div>
            <h3>Best Prices</h3>
            <p>Competitive rates without compromising on quality or service</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <i className="ti ti-shield-check"></i>
            </div>
            <h3>Safe & Secure</h3>
            <p>All vehicles inspected and fully insured for your peace of mind</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <i className="ti ti-24-hours"></i>
            </div>
            <h3>24/7 Support</h3>
            <p>Round-the-clock customer support for any assistance needed</p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">
              <i className="ti ti-location"></i>
            </div>
            <h3>Multiple Locations</h3>
            <p>Convenient pickup and drop-off at 10+ premium locations</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{cars.length}+</div>
            <div className="stat-label">Premium Vehicles</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4.8★</div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">500+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">10+</div>
            <div className="stat-label">Locations</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready for Your Next Adventure?</h2>
          <p>Start your journey today with our premium vehicle rental service</p>
          <button onClick={handleBrowse} className="btn btn-primary btn-lg">
            Rent Now
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;

