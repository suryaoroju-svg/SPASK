const movies = [
    { title: "Varanasi", genre: "Action • UA", price: 250, img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=400" },
    { title: "Sprite", genre: "Sci-Fi • U", price: 200, img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=400" },
    { title: "Peddi", genre: "Drama • A", price: 180, img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=400" }
];

let selectedSeats = [];
let activeMovie = null;

// Initialize Movie Grid
const init = () => {
    const grid = document.getElementById('movieGrid');
    grid.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <img src="${movie.img}" class="poster-img">
            <div class="card-details">
                <h3>${movie.title}</h3>
                <p>${movie.genre}</p>
                <button class="btn-main" style="margin-top:1rem; width:100%" onclick="openBooking('${movie.title}')">Quick Book</button>
            </div>
        </div>
    `).join('');
};

// Authentication Simulation
function showAuth() {
    const phone = prompt("Enter Rebelwood Registered Phone Number:");
    if(phone && phone.length === 10) {
        alert("OTP sent to " + phone);
        const otp = prompt("Enter 4-digit OTP (Try 1234):");
        if(otp === "1234") {
            document.getElementById('navLinks').innerHTML = `<span>Rebel ID: RW_${phone.slice(-4)}</span>`;
        }
    }
}

// Seat Management
function openBooking(movieTitle) {
    activeMovie = movies.find(m => m.title === movieTitle);
    document.getElementById('targetMovie').innerText = movieTitle;
    document.getElementById('bookingModal').classList.remove('hidden');
    renderSeats();
}

function renderSeats() {
    const map = document.getElementById('seatMap');
    map.innerHTML = '';
    selectedSeats = [];
    updatePrice();
    
    for(let i=1; i<=40; i++) {
        const isOccupied = Math.random() < 0.2;
        const seat = document.createElement('div');
        seat.className = `seat ${isOccupied ? 'occupied' : ''}`;
        if(!isOccupied) {
            seat.onclick = () => {
                seat.classList.toggle('selected');
                const idx = selectedSeats.indexOf(i);
                idx > -1 ? selectedSeats.splice(idx, 1) : selectedSeats.push(i);
                updatePrice();
            };
        }
        map.appendChild(seat);
    }
}

function updatePrice() {
    document.getElementById('totalPrice').innerText = selectedSeats.length * (activeMovie ? activeMovie.price : 0);
}

function proceedToPayment() {
    if(selectedSeats.length === 0) return alert("Please select a seat!");
    
    document.getElementById('bookingModal').classList.add('hidden');
    document.getElementById('ticketModal').classList.remove('hidden');
    
    const bookingId = "RW-" + Math.floor(Math.random() * 900000 + 100000);
    document.getElementById('ticketBody').innerHTML = `
        <div style="text-align:center; padding: 20px;">
            <p><strong>Movie:</strong> ${activeMovie.title}</p>
            <p><strong>Seats:</strong> ${selectedSeats.join(', ')}</p>
            <p><strong>ID:</strong> ${bookingId}</p>
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${bookingId}" style="margin-top:20px; border:5px solid white;">
        </div>
    `;
}

function closeModal() {
    document.getElementById('bookingModal').classList.add('hidden');
}

init();