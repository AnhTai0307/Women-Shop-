async function fetchUserData() {
    const container = document.getElementById('food-menu');

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const users = await response.json(); // mảng 10 user

        users.forEach(({ name, email }) => { // destructuring ngay ở tham số
            container.innerHTML += `
                <div class="card">
                    <h2>${name}</h2>
                    <p><strong>email:</strong> ${email}</p>
                </div>
            `;
        });
    } catch (error) {
        console.error('Error fetching user data:', error);
        container.textContent = 'Không tải được dữ liệu.';
    }
}

fetchUserData();