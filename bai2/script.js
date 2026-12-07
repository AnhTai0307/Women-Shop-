var buttons = document.querySelectorAll("button");

for (var i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function () {
    alert("Đã thêm vào giỏ hàng!");
  };
}