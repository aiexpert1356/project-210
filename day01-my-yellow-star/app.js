const star = 
document.querySelector(".star");

star .addEventListener("click", () => {
    star .animate(
        [
            {transform:
                "rotate(0deg)"},
                {transform:
                    "rotate(360deg)"}
                ],
                1000
            );
        });