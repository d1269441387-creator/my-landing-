document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Select the buttons ---
    const viewButton = document.querySelector('a[href="sample.html"]');
    const surveyButton = document.querySelector('a[href*="docs.google.com/forms"]');

    // --- 2. Function to log button clicks ---
    function logButtonClick(buttonName) {
        const now = new Date();
        // Format: YYYY-MM-DD HH:MM:SS
        const timestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

        const logMessage = `${timestamp} ${buttonName}按钮被点击`;

        let logs = [];
        try {
            const storedLogs = localStorage.getItem('buttonClickLogs');
            if (storedLogs) {
                logs = JSON.parse(storedLogs);
            }
        } catch (e) {
            console.error('Error parsing logs from localStorage:', e);
            logs = []; // Reset if data is corrupted
        }

        logs.push(logMessage);
        localStorage.setItem('buttonClickLogs', JSON.stringify(logs));

        console.log(`Log saved: "${logMessage}"`);
        showAllLogs(); // Show all logs after adding a new one
    }

    // --- 3. Add click event listeners ---
    if (viewButton) {
        viewButton.addEventListener('click', (e) => {
            logButtonClick('查看');
        });
    }

    if (surveyButton) {
        surveyButton.addEventListener('click', (e) => {
            logButtonClick('参与调查');
        });
    }

    // --- 4. Function to display all logs from localStorage ---
    function showAllLogs() {
        console.log('--- All Saved Logs ---');
        try {
            const storedLogs = localStorage.getItem('buttonClickLogs');
            const logs = storedLogs ? JSON.parse(storedLogs) : [];

            if (logs.length > 0) {
                logs.forEach((log, index) => {
                    console.log(`${index + 1}: ${log}`);
                });
            } else {
                console.log('No logs found in localStorage.');
            }
        } catch (e) {
            console.error('Could not retrieve or parse logs:', e);
        }
        console.log('----------------------');
    }

    // --- 5. Make the log viewing function globally accessible ---
    window.showAllLogs = showAllLogs;

    // Initial message
    console.log('app.js loaded. Click "查看" or "参与调查" to log actions.');
    console.log('Type "showAllLogs()" in the console to view stored logs.');
});
