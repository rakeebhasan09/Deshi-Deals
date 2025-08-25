const buttons = document.querySelectorAll(".add-to-cart");
// Add Product & Calculate Price
for (const button of buttons) {
	button.addEventListener("click", function () {
		const card = button.closest(".bg-white");
		const imgSrc = card.querySelector("img").src;
		const titleText = card.querySelector("h3").innerText;
		const price = card.querySelector(".product-price").innerText;

		// Get Cart List Container
		const cartListContainer = document.getElementById("cart-list");
		const newProduct = document.createElement("div");
		newProduct.innerHTML = `
						<div
							class="py-[10px] px-4 bg-[#F4F1F1] rounded-[13px] flex items-center gap-x-5"
						>
							<img
								class="w-24"
								src="${imgSrc}"
								alt=""
							/>
							<div>
								<p
									class="text-[#111] text-[20px] font-semibold mb-[18px]"
								>
									${titleText}
								</p>
								<span
									class="text-[rgba(17,17,17,0.50)] text-[20px]"
									>${price} TK</span
								>
							</div>
						</div>
					`;

		cartListContainer.appendChild(newProduct);

		// Price Calculation
		const totalPrice = document.getElementById("total-price").innerText;
		const newTotal = Number(totalPrice) + Number(price);
		document.getElementById("total-price").innerText = newTotal;
		document.getElementById("paybale-total").innerText = newTotal;
	});
}
// Calculate Discount
const applyCouponBtn = document.getElementById("apply-coupon");
applyCouponBtn.addEventListener("click", function () {
	const myCoupon = "D2O8M688";
	const couponCode = document.getElementById("coupon-number").value;
	const totalPrice = document.getElementById("total-price").innerText;
	const discountPrice = document.getElementById("discount").innerText;

	if (myCoupon === couponCode) {
		const discountedPrice = totalPrice - totalPrice * 0.1;
		document.getElementById("discount").innerText = (
			totalPrice * 0.1
		).toFixed(2);
		document.getElementById("paybale-total").innerText =
			discountedPrice.toFixed(2);
	}
});
