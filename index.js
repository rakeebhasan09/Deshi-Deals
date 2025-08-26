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
// Generate Coupon Code
document.getElementById("get-coupon").addEventListener("click", function () {
	document.getElementById("show-coupon").classList.remove("hidden");
});
// Calculate Discount
const applyCouponBtn = document.getElementById("apply-coupon");
applyCouponBtn.addEventListener("click", function () {
	console.log("Apply Coupon Button Clicked.");
	const myCoupon = "D2c8A0";
	const couponCode = document.getElementById("coupon-number").value;
	const totalPrice = document.getElementById("total-price").innerText;

	if (myCoupon === couponCode) {
		const discountedPrice = totalPrice - totalPrice * 0.1;
		document.getElementById("discount").innerText = (
			totalPrice * 0.1
		).toFixed(2);
		document.getElementById("paybale-total").innerText =
			discountedPrice.toFixed(2);
		document.getElementById("coupon-number").value = "";
	}
	document.getElementById("show-coupon").classList.add("hidden");
});

// Hide Products And Display User Information Form
document.getElementById("make-parchase").addEventListener("click", function () {
	const paybleAmount = document.getElementById("paybale-total").innerText;
	if (paybleAmount > 0) {
		document.getElementById("get-coupon").setAttribute("disabled", true);
		document.getElementById("products-rows").classList.add("hidden");
		document
			.getElementById("shipping-address-form")
			.classList.remove("hidden");
		document.getElementById("make-parchase").style.display = "none";
		return;
	}
});

// Place Order
document.getElementById("place-order").addEventListener("click", function () {
	const firstName = document.getElementById("FirstName").value;
	const lastName = document.getElementById("lastName").value;
	const email = document.getElementById("email").value;
	const phone = document.getElementById("mobile").value;
	const paymentMethod = document.getElementById("PaymentMethod").value;
	const transactionID = document.getElementById("TransactionID").value;
	const address = document.getElementById("shippingAddress").value;

	// Validation
	if (
		firstName !== "" &&
		lastName !== "" &&
		email !== "" &&
		phone !== "" &&
		paymentMethod !== "" &&
		transactionID !== "" &&
		address !== ""
	) {
		const modalContainer = document.getElementById("my_modal_1");
		modalContainer.innerHTML = `
			<div class="modal-box">
				<div>
					<img class='w-[60px] block mx-auto' src='./images/success-iocn.png'/>
				</div>
				<p class="py-4 text-center text-[30px] md:text-6xl">
					Order Placed!
				</p>
				<div class="modal-action">
					<form method="dialog">
						<!-- if there is a button in form, it will close the modal -->
						<button id='successPopupClose' class="btn">Close</button>
					</form>
				</div>
			</div>
		`;
		document
			.getElementById("successPopupClose")
			.addEventListener("click", function () {
				console.log("successPopupClose btn clicked.");
				window.location.href = "index.html";
			});
		my_modal_1.showModal();
	} else {
		const modalContainer = document.getElementById("my_modal_1");
		modalContainer.innerHTML = `
			<div class="modal-box">
				<div>
					<img class='w-[60px] block mx-auto' src='./images/red-cross-mark.png'/>
				</div>
				<p class="py-4 text-center text-[30px] md:text-6xl">
					Failed.
				</p>
				<div class="modal-action">
					<form method="dialog">
						<!-- if there is a button in form, it will close the modal -->
						<button class="btn">Close</button>
					</form>
				</div>
			</div>
		`;
		my_modal_1.showModal();
	}
});
