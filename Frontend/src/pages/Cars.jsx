// import React, { useState, useEffect } from 'react';
// import { Link, useSearchParams } from 'react-router-dom';
// import axios from 'axios';
// import './Cars.css';

// function Cars() {
//   const [cars, setCars] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showFilters, setShowFilters] = useState(false);
//   const [filters, setFilters] = useState({
//     search: '',
//     priceMin: '',
//     priceMax: '',
//     fuelType: '',
//     seating: ''
//   });
//   const [searchParams, setSearchParams] = useSearchParams();

//   useEffect(() => {
//     const params = Object.fromEntries(searchParams.entries());
//     setFilters(prev => ({ ...prev, ...params }));
//     fetchCars(params);
//   }, [searchParams]);

//   const fetchCars = (params) => {
//     setLoading(true);
//     axios.get('/api/cars', { params })
//       .then(res => {
//         setCars(res.data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error(err);
//         setLoading(false);
//       });
//   };

//   const handleFilterChange = (e) => {
//     const { name, value } = e.target;
//     setFilters(prev => ({ ...prev, [name]: value }));
//   };

//   const applyFilters = () => {
//     const params = {};
//     Object.keys(filters).forEach(key => {
//       if (filters[key]) params[key] = filters[key];
//     });
//     setSearchParams(params);
//     setShowFilters(false);
//   };

//   const clearFilters = () => {
//     setFilters({ search: '', priceMin: '', priceMax: '', fuelType: '', seating: '' });
//     setSearchParams({});
//     setShowFilters(false);
//   };

//   // Handle image error
//   const handleImageError = (e) => {
//     e.target.style.display = 'none';
//     const parent = e.target.parentElement;
//     const placeholder = parent.querySelector('.car-image-error');
//     if (placeholder) {
//       placeholder.style.display = 'flex';
//     }
//   };

//   if (loading) {
//     return <div className="loading" style={{ textAlign: 'center', padding: '3rem' }}>Loading cars...</div>;
//   }

//   return (
//     <div className="cars-page">
//       {/* Filter Toggle Button */}
//       <div className="filter-header">
//         <h2>All Cars</h2>
//         <button 
//           className="filter-toggle-btn" 
//           onClick={() => setShowFilters(!showFilters)}
//         >
//           {showFilters ? '✕' : '⚙️'} Filters
//         </button>
//       </div>

//       {/* Filter Panel */}
//       {showFilters && (
//         <div className="filters">
//           <input
//             type="text"
//             name="search"
//             placeholder="Search cars..."
//             value={filters.search}
//             onChange={handleFilterChange}
//           />
//           <input
//             type="number"
//             name="priceMin"
//             placeholder="Min price"
//             value={filters.priceMin}
//             onChange={handleFilterChange}
//           />
//           <input
//             type="number"
//             name="priceMax"
//             placeholder="Max price"
//             value={filters.priceMax}
//             onChange={handleFilterChange}
//           />
//           <select name="fuelType" value={filters.fuelType} onChange={handleFilterChange}>
//             <option value="">All Fuel</option>
//             <option value="Petrol">Petrol</option>
//             <option value="Diesel">Diesel</option>
//             <option value="Hybrid">Hybrid</option>
//             <option value="Electric">Electric</option>
//           </select>
//           <select name="seating" value={filters.seating} onChange={handleFilterChange}>
//             <option value="">Any Seats</option>
//             <option value="4">4 Seats</option>
//             <option value="5">5 Seats</option>
//             <option value="6">6 Seats</option>
//             <option value="7">7 Seats</option>
//           </select>
//           <button onClick={applyFilters} className="btn btn-primary">Apply</button>
//           <button onClick={clearFilters} className="btn btn-outline">Clear</button>
//         </div>
//       )}

//       {cars.length === 0 ? (
//         <p style={{ textAlign: 'center', padding: '2rem' }}>No cars found matching your criteria.</p>
//       ) : (
//         <div className="car-grid">
//           {cars.map(car => (
//             <div key={car._id} className="car-card">
//               {/* FIXED: Image with fallback */}
//               {car.image ? (
//                 <img 
//                   src={car.image} 
//                   alt={car.name}
//                   className="car-image"
//                   onError={handleImageError}
//                 />
//               ) : (
//                 <div className="car-image-error">🚗</div>
//               )}
//               {/* Hidden placeholder for error fallback */}
//               <div className="car-image-error" style={{ display: 'none' }}>🚗</div>
              
//               <h3>{car.name}</h3>
//               <p className="car-model">{car.model}</p>
//               <p className="price">₹{car.pricePerDay}/day</p>
//               <p className="car-meta">{car.fuelType} • {car.seatingCapacity} Seats • {car.transmission}</p>
//               <Link to={`/cars/${car._id}`} className="btn btn-primary">View Details</Link>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// export default Cars;

// ------------------------------------ 111111111111111111111111111---------------------------


import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './Cars.css';

function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    priceMin: '',
    priceMax: '',
    fuelType: '',
    seating: '',
    brand: '',
    carType: ''
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilters, setActiveFilters] = useState(0);

  useEffect(() => {
    const params = Object.fromEntries(searchParams.entries());
    setFilters(prev => ({ ...prev, ...params }));
    countActiveFilters(params);
    fetchCars(params);
  }, [searchParams]);

  const fetchCars = (params) => {
    setLoading(true);
    axios.get('/api/cars', { params })
      .then(res => {
        setCars(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  const countActiveFilters = (filterObj) => {
    const count = Object.values(filterObj).filter(v => v && v !== '').length;
    setActiveFilters(count);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const applyFilters = () => {
    const params = {};
    Object.keys(filters).forEach(key => {
      if (filters[key]) params[key] = filters[key];
    });
    setSearchParams(params);
    countActiveFilters(params);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({ search: '', priceMin: '', priceMax: '', fuelType: '', seating: '', brand: '', carType: '' });
    setSearchParams({});
    setActiveFilters(0);
    setShowFilters(false);
  };

  const removeFilter = (filterName) => {
    const updatedFilters = { ...filters, [filterName]: '' };
    setFilters(updatedFilters);
    const params = {};
    Object.keys(updatedFilters).forEach(key => {
      if (updatedFilters[key]) params[key] = updatedFilters[key];
    });
    setSearchParams(params);
  };

  // Handle image error
  const handleImageError = (e) => {
    e.target.style.display = 'none';
    const parent = e.target.parentElement;
    const placeholder = parent.querySelector('.car-image-error');
    if (placeholder) {
      placeholder.style.display = 'flex';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading amazing cars...</p>
      </div>
    );
  }

  return (
    <div className="cars-page">
      {/* Page Header */}
      <div className="cars-header">
        <div className="header-content">
          <h1>Find Your Perfect Car</h1>
          <p>Browse our extensive collection of premium rental vehicles</p>
        </div>
      </div>

      <div className="cars-container">
        {/* Filter Toggle & Header */}
        <div className="filter-header">
          <div className="filter-header-left">
            <h2 style={{"color":"darkblue"}}>{cars.length} Cars Available</h2>
            {activeFilters > 0 && (
              <span className="active-filters-badge">{activeFilters} filters applied</span>
            )}
          </div>
          <button 
            className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <i className="ti ti-adjustments-alt"></i>
            <span>Filters</span>
            {activeFilters > 0 && <span className="badge">{activeFilters}</span>}
          </button>
        </div>

        <div className="cars-wrapper">
          {/* Filter Sidebar */}
          <aside className={`filter-sidebar ${showFilters ? 'show' : ''}`}>
            <div className="filter-header-mobile">
              <h3>Filters</h3>
              <button 
                className="close-filters"
                onClick={() => setShowFilters(false)}
              >
                <i className="ti ti-x"></i>
              </button>
            </div>

            <div className="filter-group">
              <label htmlFor="search" className="filter-label">Search Car</label>
              <input
                id="search"
                type="text"
                name="search"
                placeholder="Car name or model..."
                value={filters.search}
                onChange={handleFilterChange}
                className="filter-input"
              />
            </div>

            <div className="filter-group">
              <label className="filter-label">Price Range</label>
              <div className="price-inputs">
                <input
                  type="number"
                  name="priceMin"
                  placeholder="Min"
                  value={filters.priceMin}
                  onChange={handleFilterChange}
                  className="filter-input price-input"
                />
                <span className="separator">-</span>
                <input
                  type="number"
                  name="priceMax"
                  placeholder="Max"
                  value={filters.priceMax}
                  onChange={handleFilterChange}
                  className="filter-input price-input"
                />
              </div>
            </div>

            <div className="filter-group">
              <label htmlFor="fuelType" className="filter-label">Fuel Type</label>
              <select 
                id="fuelType"
                name="fuelType" 
                value={filters.fuelType} 
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Fuel Types</option>
                <option value="Petrol">🅿️ Petrol</option>
                <option value="Diesel">🛢️ Diesel</option>
                <option value="Hybrid">🔋 Hybrid</option>
                <option value="Electric">⚡ Electric</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="brand" className="filter-label">Car Brand</label>
              <select
                id="brand"
                name="brand"
                value={filters.brand}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Brands</option>
                <option value="Mahindra">Mahindra</option>
                <option value="Maruti Suzuki">Maruti Suzuki</option>
                <option value="Suzuki">Suzuki</option>
                <option value="Hyundai">Hyundai</option>
                <option value="Toyota">Toyota</option>
                <option value="Tata">Tata</option>
                <option value="Kia">Kia</option>
                <option value="Volkswagen">Volkswagen</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="carType" className="filter-label">Car Type</label>
              <select
                id="carType"
                name="carType"
                value={filters.carType}
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">All Car Types</option>
                <option value="SUV">SUV</option>
                <option value="Sedan">Sedan</option>
                <option value="MPV">MPV</option>
                <option value="Hatchback">Hatchback</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="seating" className="filter-label">Seating Capacity</label>
              <select 
                id="seating"
                name="seating" 
                value={filters.seating} 
                onChange={handleFilterChange}
                className="filter-select"
              >
                <option value="">Any Seating</option>
                <option value="4">👥 4 Seats</option>
                <option value="5">👥 5 Seats</option>
                <option value="6">👥 6 Seats</option>
                <option value="7">👥 7 Seats</option>
              </select>
            </div>

            <div className="filter-actions">
              <button onClick={applyFilters} className="btn btn-primary btn-block">
                <i className="ti ti-search"></i>
                Apply Filters
              </button>
              {activeFilters > 0 && (
                <button onClick={clearFilters} className="btn btn-outline btn-block">
                  <i className="ti ti-trash"></i>
                  Clear All
                </button>
              )}
            </div>
          </aside>

          {/* Active Filters Tags */}
          {activeFilters > 0 && (
            <div className="active-filters">
              {filters.search && (
                <span className="filter-tag">
                  🔍 {filters.search}
                  <button onClick={() => removeFilter('search')}><i className="ti ti-x"></i></button>
                </span>
              )}
              {filters.priceMin && (
                <span className="filter-tag">
                  💰 Min: ₹{filters.priceMin}
                  <button onClick={() => removeFilter('priceMin')}><i className="ti ti-x"></i></button>
                </span>
              )}
              {filters.priceMax && (
                <span className="filter-tag">
                  💰 Max: ₹{filters.priceMax}
                  <button onClick={() => removeFilter('priceMax')}><i className="ti ti-x"></i></button>
                </span>
              )}
              {filters.fuelType && (
                <span className="filter-tag">
                  ⛽ {filters.fuelType}
                  <button onClick={() => removeFilter('fuelType')}><i className="ti ti-x"></i></button>
                </span>
              )}
              {filters.seating && (
                <span className="filter-tag">
                  👥 {filters.seating} Seats
                  <button onClick={() => removeFilter('seating')}><i className="ti ti-x"></i></button>
                </span>
              )}
              {filters.brand && (
                <span className="filter-tag">
                  🏷️ {filters.brand}
                  <button onClick={() => removeFilter('brand')}><i className="ti ti-x"></i></button>
                </span>
              )}
              {filters.carType && (
                <span className="filter-tag">
                  🚙 {filters.carType}
                  <button onClick={() => removeFilter('carType')}><i className="ti ti-x"></i></button>
                </span>
              )}
            </div>
          )}

          {/* Main Content */}
          <main className="cars-main">
            {cars.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🚗</div>
                <h3>No Cars Found</h3>
                <p>No vehicles match your search criteria. Try adjusting your filters.</p>
                <button onClick={clearFilters} className="btn btn-primary">
                  <i className="ti ti-refresh"></i>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="car-grid">
                {cars.map((car, index) => (
                  <div key={car._id} className="car-card" style={{ animationDelay: `${index * 0.05}s` }}>
                    {/* Image Section */}
                    <div className="car-image-wrapper">
                      {car.image ? (
                        <img 
                          src={car.image} 
                          alt={car.name}
                          className="car-image"
                          onError={handleImageError}
                        />
                      ) : (
                        <div className="car-image-error">
                          <i className="ti ti-car"></i>
                        </div>
                      )}
                      {/* Hidden placeholder for error fallback */}
                      <div className="car-image-error" style={{ display: 'none' }}>
                        <i className="ti ti-car"></i>
                      </div>

                      <div className="car-overlay">
                        <Link to={`/cars/${car._id}`} className="quick-view-btn">
                          Quick View
                        </Link>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="car-content">
                      <h3 className="car-name">{car.name}</h3>
                      <p className="car-model">{car.model}</p>

                      {/* Specs */}
                      <div className="car-specs">
                        <div className="spec">
                          <i className="ti ti-fuel"></i>
                          <span>{car.fuelType}</span>
                        </div>
                        <div className="spec">
                          <i className="ti ti-users"></i>
                          <span>{car.seatingCapacity} Seats</span>
                        </div>
                        <div className="spec">
                          <i className="ti ti-steering-wheel"></i>
                          <span>{car.transmission}</span>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="car-footer">
                        <div className="price-block">
                          <span className="price-label">From</span>
                          <span className="price-amount">₹{car.pricePerDay}</span>
                          <span className="price-period">/day</span>
                        </div>
                        <Link to={`/cars/${car._id}`} className="btn btn-primary btn-sm">
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Cars;
