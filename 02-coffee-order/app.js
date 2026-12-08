const order =
document.querySelector("#order");
const message =
document.querySelector("#message");

function makeCoffee() {
    return new Primise((resolve) => {
        setTimeout(() => {
            resolve("Your coffee is ready!");
        }, 3000);
    });
}
order .addEventListener("click", async () => {
    message. textContent = "Making coffee...";
    const result = await
    makeCoffee();
    message.textContent = result;
});
