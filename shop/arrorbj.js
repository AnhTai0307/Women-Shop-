var man = [
    { id: 1, name: "Quần Kaki", price: 200000, code: "QK001",
      img: "https://pubcdn.ivymoda.com/files/product/thumab/1400/2024/08/15/26243a11e2c99e93bab5f7e0d1c1ebfb.jpg" },
    { id: 2, name: "Quần Jean", price: 250000, code: "QJ001",
      img: "https://down-vn.img.susercontent.com/file/cn-11134207-820l4-mfky2othkowf71" },
    { id: 3, name: "Quần Short", price: 150000, code: "QS001",
      img: "https://toplist.vn/images/800px/4men-shop-175469.jpg" },
    { id: 4, name: "Áo Thun", price: 100000, code: "AT001",
      img: "https://toplist.vn/images/800px/4men-shop-175469.jpg" }
];

var woman = [
    { id: 1, name: "Váy Xòe", price: 200000, code: "VX001",
      img: "https://tse3.mm.bing.net/th/id/OIP.odliLASL7CMpueezO9OLewHaLH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 2, name: "Váy Dài", price: 250000, code: "VD001",
      img: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lv9wzunrnf6iec" },
    { id: 3, name: "Váy Ngắn", price: 150000, code: "VN001",
      img: "https://sakurafashion.vn/upload/sanpham/large/798691599-ao-khoac-blazer-nu-from-ngan-4.jpg" },
    { id: 4, name: "Áo Sơ Mi", price: 100000, code: "ASM001",
      img: "https://down-vn.img.susercontent.com/file/vn-11134207-7qukw-lhx5lz4aau9tb6" }
];

function renderProducts(products, containerId) {
    const html = products.map(p => `
        <div class="col-12 col-sm-6 col-lg-3 mb-4">
            <div class="card h-100">
                <img src="${p.img}" class="card-img-top" alt="${p.name}">
                <div class="card-body">
                    <h5 class="card-title">${p.name}</h5>
                    <p class="card-text">${p.price.toLocaleString('vi-VN')} ₫</p>
                    <a href="#" class="btn btn-primary">Đặt mua</a>
                </div>
            </div>
        </div>
    `).join('');

    document.getElementById(containerId).innerHTML += html;
}

function ListProduct() {
    renderProducts(man, 'men');
    renderProducts(woman, 'women');
}