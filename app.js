document.addEventListener('DOMContentLoaded', () => {
    // 通过ID获取按钮元素
    const viewButton = document.getElementById('view-button');
    const surveyButton = document.getElementById('survey-button');

    /**
     * 记录一个操作到 localStorage
     * @param {string} buttonText - 被点击按钮的文本描述
     */
    const logAction = (buttonText) => {
        const now = new Date();
        
        // 一个帮助函数，用于格式化数字，确保月份、日期等始终为两位数
        const pad = (num) => String(num).padStart(2, '0');

        // 格式化时间戳，例如: "2025-12-06 14:05:01"
        const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
        
        // 创建最终的日志条目
        const logEntry = `${timestamp} ${buttonText} 点击`;

        // 从localStorage获取已有的日志
        let logs = [];
        try {
            // 使用 'clickLogs' 作为键来存储我们的日志
            const storedLogs = localStorage.getItem('clickLogs');
            if (storedLogs) {
                // 如果存在日志，就将其从JSON字符串解析为数组
                logs = JSON.parse(storedLogs);
                // 确保解析出的确实是数组
                if (!Array.isArray(logs)) {
                    logs = [];
                }
            }
        } catch (e) {
            console.error("读取或解析localStorage中的日志时出错:", e);
            logs = []; // 如果数据损坏，则重置为一个空数组
        }

        // 将新的日志条目添加到数组中，并存回localStorage
        logs.push(logEntry);
        localStorage.setItem('clickLogs', JSON.stringify(logs));

        // 在控制台打印刚刚发生的操作，以便立即看到反馈
        console.log(`操作已记录: "${logEntry}"`);
    };

    /**
     * 在控制台中显示所有已保存的日志记录
     */
    const displayAllLogs = () => {
        console.log("--- 所有已保存的记录 ---");
        try {
            const storedLogs = localStorage.getItem('clickLogs');
            const logs = storedLogs ? JSON.parse(storedLogs) : [];
            
            if (logs.length > 0) {
                // 遍历并打印每一条记录
                logs.forEach(log => console.log(log));
            } else {
                // 如果没有记录，则显示提示信息
                console.log("localStorage 中尚无任何记录。");
            }
        } catch (e) {
            console.error("无法从 localStorage 检索或解析记录:", e);
        }
        console.log("------------------------");
    };

    // 为“去查看”按钮绑定点击事件
    if (viewButton) {
        viewButton.addEventListener('click', () => {
            logAction('去查看');
        });
    }

    // 为“填写问卷”按钮绑定点击事件
    if (surveyButton) {
        surveyButton.addEventListener('click', () => {
            logAction('填写问卷');
        });
    }

    // 页面加载完成后，立即在控制台显示所有已经存储的日志
    displayAllLogs();
});