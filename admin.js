// --- 1. Security Check ---
window.onload = function() {
    let pass = prompt("Enter Admin Password:");
    if (pass === "admin123") {
        document.body.style.display = "block";
        displayAdminProducts();
    } else {
        alert("Access Denied!");
        window.location.href = "index.html";
    }
};

/**
 * --- 2. Smart Auto-URL Function ---
 * Photo select hote hi URL box mein data aa jayega
 */
function autoUrl(input, slot) {
    const file = input.files[0];
    if (file) {
        if (file.size > 1024 * 1024) {
            alert("Photo 1MB se chhoti rakhein!");
            input.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            const generatedUrl = e.target.result;
            // Input box mein URL bharo
            const urlInput = document.getElementById(`url${slot}`);
            if (urlInput) urlInput.value = generatedUrl;

            // Preview dikhao
            const previewImg = document.getElementById(`pre${slot}`);
            if (previewImg) previewImg.src = generatedUrl;
        };
        reader.readAsDataURL(file);
    }
}

// --- 3. Save Product Logic ---
function saveProduct() {
    const name = document.getElementById('pName').value.trim();
    const price = document.getElementById('pPrice').value.trim();
    const category = document.getElementById('pCategory').value;
    const video = document.getElementById('pVideo').value.trim();

    let finalGallery = [];
    for (let i = 1; i <= 5; i++) {
        let urlValue = document.getElementById(`url${i}`).value.trim();
        if (urlValue) finalGallery.push(urlValue);
    }

    if (!name || !price || finalGallery.length === 0) {
        alert("Name, Price aur 1 Photo zaroori hai!");
        return;
    }

    let products = JSON.parse(localStorage.getItem('myProducts')) || [];

    const newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        category: category,
        // Yahan 'img' aur 'mainImg' dono save kar rahe hain safety ke liye
        img: finalGallery[0], 
        mainImg: finalGallery[0], 
        gallery: finalGallery,
        video: video,
        rating: (Math.random() * (4.9 - 3.8) + 3.8).toFixed(1)
    };

    products.push(newProduct);

    try {
        localStorage.setItem('myProducts', JSON.stringify(products));
        alert("Product Add Ho Gaya!");
        location.reload(); 
    } catch (e) {
        alert("Memory Full! Purane products delete karein.");
    }
}

// --- 4. Display Products in Admin ---
function displayAdminProducts() {
    const list = document.getElementById('adminProductList');
    let products = JSON.parse(localStorage.getItem('myProducts')) || [];
    
    if (products.length === 0) {
        list.innerHTML = "<p style='text-align:center; color:#888;'>No Products.</p>";
        return;
    }

    list.innerHTML = products.map(p => `
        <div class="p-card">
            <button class="delete-btn" onclick="deleteProduct(${p.id})">×</button>
            <img src="${p.mainImg || p.img}" onerror="this.src='https://via.placeholder.com/150';">
            <p style="font-size:12px; font-weight:bold;">${p.name}</p>
            <p style="color:#9c27b0; font-weight:bold;">₹${p.price}</p>
        </div>
    `).reverse().join('');
}

function deleteProduct(id) {
    if (confirm("Delete karein?")) {
        let products = JSON.parse(localStorage.getItem('myProducts'));
        products = products.filter(p => p.id !== id);
        localStorage.setItem('myProducts', JSON.stringify(products));
        displayAdminProducts();
    }
}

function logout() { window.location.href = "index.html"; }