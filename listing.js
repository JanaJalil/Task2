document.addEventListener('DOMContentLoaded', () => {

  const displayCards = document.querySelector('.display-cards');
  const searchInput = document.querySelector('.search-input ');
  const filterLow = document.getElementById('low-high');
  const filterHigh = document.getElementById('high-low');
  const filterNew = document.getElementById('new-list');
  const filterOld = document.getElementById('old-list');

  const buyButton = document.getElementById('buy-button');
  const rentButton = document.getElementById('rent-button');



  let allProperties = [];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const renderProperties = (properties, search = '') => {
    if (!displayCards) return;
    displayCards.innerHTML = '';
    const lowercasedSearchTerm = search.toLowerCase();

    const filteredCards = properties.filter(pro => {
      const destination = `${pro.city}, ${pro.country}`.toLowerCase();
      return destination.includes(lowercasedSearchTerm);
    });

    if (filteredCards.length === 0) {
      return displayCards.innerHTML = `<div class="col-12 text-center fs-4 ">No matching cards</div>`;
    }

    filteredCards.forEach(pro => {
      const primaryPhoto = pro.photos.find(photo => photo.role === 'primary');
      const imageUrl = primaryPhoto ? primaryPhoto.url : '/placeholder.svg?height=300&width=400';

      const cardHtml = `
       <div class="col-lg-4">
        <div class="card">
        <a href="details.html?id=${pro.id}">
          <img src="${imageUrl}" class="card-img-top" alt="${pro.city}, ${pro.country}">
        </a>
             <div class="card-body">
                <div class="info-tag">
                   <svg class="size" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" fill="currentColor">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M11.5 3.04999C11.7485 3.04999 11.95 3.25146 11.95 3.49999V7.49999C11.95 7.74852 11.7485 7.94999 11.5 7.94999C11.2515 7.94999 11.05 7.74852 11.05 7.49999V4.58639L4.58638 11.05H7.49999C7.74852 11.05 7.94999 11.2515 7.94999 11.5C7.94999 11.7485 7.74852 11.95 7.49999 11.95L3.49999 11.95C3.38064 11.95 3.26618 11.9026 3.18179 11.8182C3.0974 11.7338 3.04999 11.6193 3.04999 11.5L3.04999 7.49999C3.04999 7.25146 3.25146 7.04999 3.49999 7.04999C3.74852 7.04999 3.94999 7.25146 3.94999 7.49999L3.94999 10.4136L10.4136 3.94999L7.49999 3.94999C7.25146 3.94999 7.04999 3.74852 7.04999 3.49999C7.04999 3.25146 7.25146 3.04999 7.49999 3.04999L11.5 3.04999Z" />
                   </svg>
                   ${pro.space}
                </div>
                <div class="info-tag">
                   <svg class="size" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none">
                      <path d="M12 6C15.3137 6 18 8.68629 18 12V13H6L6 12C6 8.68629 8.68629 6 12 6ZM12 6V4M8 17H8.01M8 20H8.01M12 17H12.01M12 20H12.01M16 17H16.01M16 20H16.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                   </svg>
                   ${pro.bathrooms}
                </div>
                <div class="info-tag">
                   <svg class="size" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                      <g>
                         <g>
                            <path d="M478.609,225.48v-86.35c0-46.03-37.448-83.478-83.478-83.478H116.87c-46.03,0-83.478,37.448-83.478,83.478v86.35
                         C13.959,232.372,0,250.93,0,272.696c0,12.589,0,89.885,0,100.174c0,9.22,7.475,16.696,16.696,16.696h16.696v50.087
                         c0,9.22,7.475,16.696,16.696,16.696h66.783c9.22,0,16.696-7.475,16.696-16.696v-50.087h244.87v50.087
                         c0,9.22,7.475,16.696,16.696,16.696h66.783c9.22,0,16.696-7.475,16.696-16.696v-50.087h16.696c9.22,0,16.696-7.475,16.696-16.696
                         c0-9.493,0-86.461,0-100.174C512,250.93,498.041,232.372,478.609,225.48z M66.783,139.13c0-27.618,22.469-50.087,50.087-50.087
                         H395.13c27.618,0,50.087,22.469,50.087,50.087v83.478h-33.391v-16.696c0-27.618-22.469-50.087-50.087-50.087h-72.348
                         c-12.819,0-24.523,4.846-33.391,12.794c-8.869-7.948-20.572-12.794-33.391-12.794h-72.348c-27.618,0-50.087,22.469-50.087,50.087
                         v16.696H66.783V139.13z M378.435,205.913v16.696H272.696v-16.696c0-9.206,7.49-16.696,16.696-16.696h72.348
                         C370.945,189.217,378.435,196.707,378.435,205.913z M239.304,205.913v16.696H133.565v-16.696c0-9.206,7.49-16.696,16.696-16.696
                         h72.348C231.815,189.217,239.304,196.707,239.304,205.913z M100.174,422.957H66.783v-33.391h33.391V422.957z M445.217,422.957
                         h-33.391v-33.391h33.391V422.957z M478.609,356.174c-14.401,0-412.865,0-445.217,0v-33.391h445.217V356.174z M478.609,289.391
                         H33.391v-16.696c0-9.206,7.49-16.696,16.696-16.696c12.832,0,401.17,0,411.826,0c9.206,0,16.696,7.49,16.696,16.696V289.391z"/>
                         </g>
                      </g>
                   </svg>
                   ${pro.bedrooms}
                </div>
                <div class="info-tag">
                   <svg class="size" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path d="M5,22H19a3,3,0,0,0,3-3V5a3,3,0,0,0-3-3H5A3,3,0,0,0,2,5V19A3,3,0,0,0,5,22ZM4,5A1,1,0,0,1,5,4H19a1,1,0,0,1,1,1V19a1,1,0,0,1-1,1H5a1,1,0,0,1-1-1ZM9,18a1,1,0,0,0,1-1V14h2a4,4,0,0,0,0-8H9A1,1,0,0,0,8,7V17A1,1,0,0,0,9,18ZM10,8h2a2,2,0,0,1,0,4H10Z"/>
                   </svg>
                   ${pro.parking_count}
                </div>
             </div>
             <h1 class="destination">${pro.city}, ${pro.country}</h1>
             <h1 class="price">${formatPrice(pro.price)}</h1>
            </div>
          </div>
      `;

      displayCards.insertAdjacentHTML("beforeend", cardHtml);
    });
  };
const priceCheckboxes = [...document.querySelectorAll('.price-filter')];
const bedroomCheckboxes = [...document.querySelectorAll('.bedroom-filter')];
const areaRange = document.getElementById('areaRange');
const currentAreaLabel = document.getElementById('currentAreaLabel');
const applyFiltersBtn = document.getElementById('apply-sort-button');
const offcanvasFilterEl = document.getElementById('offcanvasFilter');

if (areaRange && currentAreaLabel) {
  const updateLabel = () => currentAreaLabel.textContent = `${areaRange.value}m²`;
  updateLabel();
  areaRange.addEventListener('input', updateLabel);
}

const parseRange = str => {
  const [min, max] = str.split('-').map(n => isNaN(+n) ? (n === str.split('-')[0] ? 0 : Infinity) : +n);
  return [min, max];
};

const getSelectedRanges = checkboxes => {
  const ranges = checkboxes.filter(cb => cb.checked).map(cb => parseRange(cb.value));
  return ranges.length ? ranges : null;
};

const matchesRange = (val, ranges) => !ranges || ranges.some(([min, max]) => val >= min && val <= max);

const toNumber = val => {
  if (typeof val === 'number') return val;
  const n = parseFloat(String(val).replace(/[^\d.]/g, ''));
  return isNaN(n) ? 0 : n;
};

const applyFilters = () => {
  const priceRanges = getSelectedRanges(priceCheckboxes);
  const bedroomRanges = getSelectedRanges(bedroomCheckboxes);
  const maxArea = areaRange ? +areaRange.value : Infinity;
  const searchTerm = searchInput?.value || '';

  const filtered = allProperties.filter(({ price = 0, bedrooms = 0, space, area }) => {
    const p = +price || 0;
    const b = +bedrooms || 0;
    const a = toNumber(space ?? area ?? 0);

    return matchesRange(p, priceRanges) &&
           matchesRange(b, bedroomRanges) &&
           a <= maxArea;
  });

  renderProperties(filtered, searchTerm);

  if (offcanvasFilterEl && window.bootstrap) {
    bootstrap.Offcanvas.getOrCreateInstance(offcanvasFilterEl).hide();
  }
};

applyFiltersBtn?.addEventListener('click', applyFilters);


  fetch('https://mohammad-elfar-testing.s3.eu-central-1.amazonaws.com/properties.json')
    .then(Response => Response.json())
    .then(data => {
      allProperties = data.properties;
      renderProperties(allProperties);
    }).catch(error => {
      console.error('Error fetching properties:', error);
      if (displayCards) {
        displayCards.innerHTML = `
           <div class="col-12 text-center text-red-500 text-xl">
             Failed to load properties. Please try again later.
           </div>
         `;
      }
    });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      renderProperties(allProperties, searchInput.value);
    });
  }

  filterLow.addEventListener('click', () => {
    const sorted = [...allProperties].sort((a, b) => a.price - b.price);
    renderProperties(sorted);
  });
  
  filterHigh.addEventListener('click', () => {
    const sorted = [...allProperties].sort((a, b) => b.price - a.price);
    renderProperties(sorted);
  });
  

  filterNew.addEventListener('click', () => {
    const sorted = [...allProperties].sort((a, b) => new Date(b.date) - new Date(a.date));
    renderProperties(sorted);
  });
  
  filterOld.addEventListener('click', () => {
    const sorted = [...allProperties].sort((a, b) => new Date(a.date) - new Date(b.date));
    renderProperties(sorted);
  });

buyButton.addEventListener('click', () => {
  buyButton.classList.add('active-button');
  rentButton.classList.remove('active-button');

  const forSaleFilter = allProperties.filter(pro => pro.is_for_sale === true);
  renderProperties(forSaleFilter);
});

rentButton.addEventListener('click', () => {
  rentButton.classList.add('active-button');
  buyButton.classList.remove('active-button');

  const forRentFilter = allProperties.filter(pro => pro.is_for_rent === true);
  renderProperties(forRentFilter);
});

});