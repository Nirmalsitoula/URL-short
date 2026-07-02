async function shortenURL() {
    const url = document.getElementById("urlInput").value;
    const result = document.getElementById("result");

    if (!url) {
        result.innerHTML = "Please enter a URL";
        return;
    }

    try {
        const response = await fetch("https://cleanuri.com/api/v1/shorten", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `url=${encodeURIComponent(url)}`
        });

        const data = await response.json();

        if (data.result_url) {
            result.innerHTML = `
                <a href="${data.result_url}" target="_blank">
                    ${data.result_url}
                </a>
            `;
        } else {
            result.innerHTML = "Failed to shorten URL.";
            console.log(data);
        }

    } catch (error) {
        console.error(error);
        result.innerHTML = "Network Error";
    }
}