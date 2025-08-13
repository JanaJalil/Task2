document.addEventListener('DOMContentLoaded', () => {
    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price);
    };

    const getIdFromUrl = () => {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        return id ? parseInt(id, 10) : null;
    };

    const renderPropertyDetails = (property) => {
        const primaryPhoto = property.photos.find(p => p.role === 'primary');
        if (primaryPhoto) {
            document.getElementById('primary-property-img').src = primaryPhoto.url;
            document.getElementById('primary-property-img').alt = `${property.city}, ${property.country}`;
        }

        document.getElementById('property-location').textContent = `${property.city}, ${property.country}`;
        document.getElementById('property-price').textContent = formatPrice(property.price);

        document.getElementById('property-description').textContent = property.description;

        const statsContainer = document.getElementById('property-stats');
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="property-detail">
                    <svg class="size-svg" width="25px" height="25px" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M11.5 3.04999C11.7485 3.04999 11.95 3.25146 11.95 3.49999V7.49999C11.95 7.74852 11.7485 7.94999 11.5 7.94999C11.2515 7.94999 11.05 7.74852 11.05 7.49999V4.58639L4.58638 11.05H7.49999C7.74852 11.05 7.94999 11.2515 7.94999 11.5C7.94999 11.7485 7.74852 11.95 7.49999 11.95L3.49999 11.95C3.38064 11.95 3.26618 11.9026 3.18179 11.8182C3.0974 11.7338 3.04999 11.6193 3.04999 11.5L3.04999 7.49999C3.04999 7.25146 3.25146 7.04999 3.49999 7.04999C3.74852 7.04999 3.94999 7.25146 3.94999 7.49999L3.94999 10.4136L10.4136 3.94999L7.49999 3.94999C7.25146 3.94999 7.04999 3.74852 7.04999 3.49999C7.04999 3.25146 7.25146 3.04999 7.49999 3.04999L11.5 3.04999Z" fill="white" />
                    </svg>
                    <p>${property.space}</p>
                </div>
                <div class="property-detail">
                    <svg class="bedroom-svg" fill="white" width="25px" height="25px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" xml:space="preserve">
                        <g><g><path d="M478.609,225.48v-86.35c0-46.03-37.448-83.478-83.478-83.478H116.87c-46.03,0-83.478,37.448-83.478,83.478v86.35 C13.959,232.372,0,250.93,0,272.696c0,12.589,0,89.885,0,100.174c0,9.22,7.475,16.696,16.696,16.696h16.696v50.087 c0,9.22,7.475,16.696,16.696,16.696h66.783c9.22,0,16.696-7.475,16.696-16.696v-50.087h244.87v50.087 c0,9.22,7.475,16.696,16.696,16.696h66.783c9.22,0,16.696-7.475,16.696-16.696v-50.087h16.696c9.22,0,16.696-7.475,16.696-16.696 c0-9.493,0-86.461,0-100.174C512,250.93,498.041,232.372,478.609,225.48z M66.783,139.13c0-27.618,22.469-50.087,50.087-50.087 H395.13c27.618,0,50.087,22.469,50.087,50.087v83.478h-33.391v-16.696c0-27.618-22.469-50.087-50.087-50.087h-72.348 c-12.819,0-24.523,4.846-33.391,12.794c-8.869-7.948-20.572-12.794-33.391-12.794h-72.348c-27.618,0-50.087,22.469-50.087,50.087 v16.696H66.783V139.13z M378.435,205.913v16.696H272.696v-16.696c0-9.206,7.49-16.696,16.696-16.696h72.348 C370.945,189.217,378.435,196.707,378.435,205.913z M239.304,205.913v16.696H133.565v-16.696c0-9.206,7.49-16.696,16.696-16.696 h72.348C231.815,189.217,239.304,196.707,239.304,205.913z M100.174,422.957H66.783v-33.391h33.391V422.957z M445.217,422.957 h-33.391v-33.391h33.391V422.957z M478.609,356.174c-14.401,0-412.865,0-445.217,0v-33.391h445.217V356.174z M478.609,289.391 H33.391v-16.696c0-9.206,7.49-16.696,16.696-16.696c12.832,0,401.17,0,411.826,0c9.206,0,16.696,7.49,16.696,16.696V289.391z"/></g></g>
                    </svg>
                    <p>${property.bedrooms}</p>
                </div>
                <div class="property-detail">
                    <svg class="shower-svg" width="25px" height="25px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 6C15.3137 6 18 8.68629 18 12V13H6L6 12C6 8.68629 8.68629 6 12 6ZM12 6V4M8 17H8.01M8 20H8.01M12 17H12.01M12 20H12.01M16 17H16.01M16 20H16.01" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <p>${property.bathrooms}</p>
                </div>
                <div class="property-detail">
                    <svg class="parking-svg" fill="white" width="25px" height="25px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5,22H19a3,3,0,0,0,3-3V5a3,3,0,0,0-3-3H5A3,3,0,0,0,2,5V19A3,3,0,0,0,5,22ZM4,5A1,1,0,0,1,5,4H19a1,1,0,0,1,1,1V19a1,1,0,0,1-1,1H5a1,1,0,0,1-1-1ZM9,18a1,1,0,0,0,1-1V14h2a4,4,0,0,0,0-8H9A1,1,0,0,0,8,7V17A1,1,0,0,0,9,18ZM10,8h2a2,2,0,0,1,0,4H10Z" />
                    </svg>
                    <p>${property.parking_count}</p>
                </div>
            `;
        }
        
        const otherPhotos = property.photos.filter(p => p.role === 'other' || p.role === 'secondary' || p.role === 'primary');
        const imageElements = [
            document.getElementById('image-1'),
            document.getElementById('image-2'),
            document.getElementById('image-3'),
            document.getElementById('image-4'),
            document.getElementById('image-5'),
            document.getElementById('image-6')
        ];

        otherPhotos.forEach((photo, index) => {
            if (imageElements[index]) {
                imageElements[index].src = photo.url;
                imageElements[index].alt = `Additional photo ${index + 1}`;
            }
        });
    };
    const propertyId = getIdFromUrl();
    if (propertyId) {
        fetch('https://mohammad-elfar-testing.s3.eu-central-1.amazonaws.com/properties.json')
            .then(response => {return response.json();
            })
            .then(data => {
                const property = data.properties.find(p => p.id === propertyId);
                renderPropertyDetails(property);
            })
            .catch(error => {
                console.error('Error fetching property details:', error);
                document.body.innerHTML = `
                    <div class="container text-center mt-5">
                                     Failed to load properties. Please try again later.

                    </div>
                `;
            });
    } else {
        window.location.href = 'listing.html';
    } 
});