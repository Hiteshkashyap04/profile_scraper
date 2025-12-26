document.getElementById('send-btn').addEventListener('click', async () => {
    const statusText = document.getElementById('status-text');
    const resultArea = document.getElementById('result-area');
    const jsonOutput = document.getElementById('json-output');

    statusText.textContent = "Capturing page...";
    resultArea.classList.add('hidden');

    // 1. Get the active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // 2. Validate URL (Basic Client-Side Check)
    if (!tab.url.includes("linkedin.com/in/") && !tab.url.includes("instagram.com/")) {
        statusText.textContent = "❌ Error: Not a valid LinkedIn or Instagram Profile.";
        statusText.style.color = "red";
        return;
    }

    try {
        // 3. Inject script to get the full HTML
        const injectionResults = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                return document.documentElement.outerHTML;
            }
        });

        // The result is an array; the first element contains our return value
        const pageHtml = injectionResults[0].result;

        statusText.textContent = "Sending to backend...";

        // 4. Send to Backend API
        const response = await fetch('http://localhost:3000/api/scrape-profile', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                url: tab.url,
                html: pageHtml
            })
        });

        const data = await response.json();

        // 5. Handle Response
        if (data.success) {
            statusText.textContent = "✅ Success!";
            statusText.style.color = "green";
            jsonOutput.textContent = JSON.stringify(data, null, 2);
            resultArea.classList.remove('hidden');
        } else {
            throw new Error(data.error || "Unknown error");
        }

    } catch (error) {
        console.error(error);
        statusText.textContent = `❌ Error: ${error.message}`;
        statusText.style.color = "red";
    }
});