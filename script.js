AOS.init({
    duration: 1200,
    once: true
});
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    setTimeout(() => {
        preloader.style.display = "none";
    }, 1000);
});
const greetingText = document.getElementById("greeting-text");
const hour = new Date().getHours();
if (hour < 12) {
    greetingText.innerHTML = "☀️ Good Morning!";
}
else if (hour < 18) {
    greetingText.innerHTML = "🌤️ Good Afternoon!";
}
else {
    greetingText.innerHTML = "🌙 Good Evening!";
}
function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString();
    document.getElementById("clock").innerHTML = time;
}
setInterval(updateClock, 1000);
updateClock();
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerHTML = "☀️";
    }
    else{
        themeBtn.innerHTML = "🌙";
    }
});
const texts = [
    "Authentic Italian Flavours...",
    "Fresh Ingredients...",
    "Made With Love...",
    "Wood Fired Pizza...",
    "Experience Italy On A Plate..."
];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
function type(){
    if(count === texts.length){
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);
    document.querySelector(".typing").textContent = letter;
    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type, 1500);
    }
    else{
        setTimeout(type, 100);
    }
}
type();
let slides = document.querySelectorAll(".slide");
let currentSlide = 0;
function showSlides(){
    slides.forEach(slide => {
        slide.classList.remove("active");
    });
    currentSlide++;
    if(currentSlide >= slides.length){
        currentSlide = 0;
    }
    slides[currentSlide].classList.add("active");
}
setInterval(showSlides, 3000);
let cart = [];
function addToCart(item, price){
    cart.push({
        item,
        price
    });
    updateCart();
    alert(item + " added to cart!");
}
function updateCart(){
    const cartItems =
    document.getElementById("cart-items");
    const total =
    document.getElementById("total");
    const cartCount =
    document.getElementById("cart-count");
    cartItems.innerHTML = "";
    let totalPrice = 0;
    cart.forEach((product,index)=>{
        totalPrice += product.price;
        cartItems.innerHTML += `
        <div style="
        padding:15px;
        margin:10px;
        background:white;
        border-radius:10px;
        box-shadow:0 2px 8px rgba(0,0,0,0.1);">
            <h3>${product.item}</h3>
            <p>₹${product.price}</p>
            <button onclick="removeItem(${index})">
                Remove
            </button>
        </div>
        `;
    });
    total.innerHTML = totalPrice;
    cartCount.innerHTML = cart.length;
}
function removeItem(index){
    cart.splice(index,1);
    updateCart();
}
document
.getElementById("checkoutBtn")
.addEventListener("click", () => {
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }
    alert(
        "Order placed successfully!\nThank you for choosing Dibya Italia."
    );
    cart = [];
    updateCart();
});
const textarea =
document.getElementById("message");
const charCount =
document.getElementById("charCount");
textarea.addEventListener("input", ()=>{
    charCount.innerHTML =
    textarea.value.length;
});
document
.getElementById("contactForm")
.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name =
    document.getElementById("name").value.trim();
    const email =
    document.getElementById("email").value.trim();
    const message =
    document.getElementById("message").value.trim();
    if(name === ""){
        alert("Please enter your name.");
        return;
    }
    if(email === ""){
        alert("Please enter your email.");
        return;
    }
    if(message.length < 10){
        alert(
        "Message should contain at least 10 characters."
        );
        return;
    }
    alert(
    "Query submitted successfully!"
    );
    document
    .getElementById("contactForm")
    .reset();
    charCount.innerHTML = 0;
});
const topBtn =
document.getElementById("topBtn");
window.addEventListener("scroll",()=>{
    if(window.scrollY > 400){
        topBtn.style.display = "block";
    }
    else{
        topBtn.style.display = "none";
    }
});
topBtn.addEventListener("click",()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
const chatBtn =
document.getElementById("chatBtn");
const chatBox =
document.querySelector(".chatbox");
chatBtn.addEventListener("click",()=>{
    if(chatBox.style.display === "block"){
        chatBox.style.display = "none";
    }
    else{
        chatBox.style.display = "block";
    }
});
$(document).ready(function(){
    $("nav a").click(function(e){
        e.preventDefault();
        let target =
        $(this).attr("href");
        $("html, body").animate({
            scrollTop:
            $(target).offset().top - 80
        },1000);
    });
    $(".question").click(function(){
        $(this)
        .next(".answer")
        .slideToggle();
        $(".answer")
        .not($(this).next())
        .slideUp();
    });
    $("#chatBtn").click(function(){
        $(".chatbox")
        .fadeToggle();
    });
    $(".food-card").hover(
        function(){
            $(this).stop().animate({
                marginTop:"-15px"
            },300);
        },
        function(){
            $(this).stop().animate({
                marginTop:"0px"
            },300);
        }
    );
    $(".counter").each(function(){
        let counter =
        $(this);
        let target =
        parseInt(counter.attr("data-target"));
        $({countNum:0})
        .animate({
            countNum:target

        },
        {
            duration:3000,
            easing:"swing",
            step:function(){
                counter.text(
                Math.floor(this.countNum)
                );
            },
            complete:function(){
                counter.text(target);
            }
        });
    });
});
document
.querySelector(".order-btn")
.addEventListener("click",()=>{
    document
    .querySelector("#menu")
    .scrollIntoView({
        behavior:"smooth"
    });
});
document.addEventListener("keydown",(e)=>{
    if(e.key === "d" ||
       e.key === "D"){
        document.body
        .classList
        .toggle("dark-mode");
    }
});
setTimeout(()=>{
    alert(
    "🍝 Welcome to Dibya Italia!\nEnjoy authentic Italian cuisine."
    );
},1500);