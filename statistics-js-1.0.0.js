// 网站运行时间和访问人数统计组件
(function() {
    'use strict';
    const config = {
        launchDate: new Date('2023-01-01T00:00:00'),
        debug: true,
        storageKey: 'websiteStats',
        containerId: 'websiteStatsContainer',
        statsClass: 'website-stats',
        statItemClass: 'stat-item',
        statLabelClass: 'stat-label',
        statValueClass: 'stat-value'
    };
    function init() {
        let container = document.getElementById(config.containerId);
        if (!container) {
            container = document.createElement('div');
            container.id = config.containerId;
            container.className = config.statsClass;
            document.body.appendChild(container);
        }
        addStyles();
        createStatsElements(container);
        updateUptime();
        updateVisitorCount();
        setInterval(updateUptime, 1000);
    }
    function addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .website-stats {
                display: flex;
                justify-content: center;
                gap: 30px;
                padding: 15px;
                background: #2c3e50;
                color: white;
                font-family: Arial, sans-serif;
                flex-wrap: wrap;
                border-top: 3px solid #3498db;
                width: 100%;
                box-sizing: border-box;
            }
            
            .stat-item {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 10px 20px;
                background: rgba(255, 255, 255, 0.1);
                border-radius: 8px;
                min-width: 200px;
            }
            
            .stat-label {
                font-size: 14px;
                margin-bottom: 8px;
                color: #ecf0f1;
            }
            
            .stat-value {
                font-size: 20px;
                font-weight: bold;
                background: linear-gradient(45deg, #ff8a00, #e52e71, #5e17eb);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                animation: gradientMove 5s ease infinite;
            }
            
            @keyframes gradientMove {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            @media (max-width: 600px) {
                .website-stats {
                    flex-direction: column;
                    align-items: center;
                    gap: 15px;
                }
                
                .stat-item {
                    width: 100%;
                    max-width: 300px;
                    min-width: unset;
                }
            }
        `;
        document.head.appendChild(style);
    }
    function createStatsElements(container) {
        container.innerHTML = '';
        const uptimeItem = document.createElement('div');
        uptimeItem.className = config.statItemClass;
        const uptimeLabel = document.createElement('div');
        uptimeLabel.className = config.statLabelClass;
        uptimeLabel.textContent = '网站已运行时间';
        const uptimeValue = document.createElement('div');
        uptimeValue.className = config.statValueClass;
        uptimeValue.id = 'websiteUptime';
        uptimeValue.textContent = '0 天 00:00:00';
        uptimeItem.appendChild(uptimeLabel);
        uptimeItem.appendChild(uptimeValue);
        const visitorsItem = document.createElement('div');
        visitorsItem.className = config.statItemClass;
        const visitorsLabel = document.createElement('div');
        visitorsLabel.className = config.statLabelClass;
        visitorsLabel.textContent = '今日访问人数';
        const visitorsValue = document.createElement('div');
        visitorsValue.className = config.statValueClass;
        visitorsValue.id = 'websiteVisitors';
        visitorsValue.textContent = '0';
        visitorsItem.appendChild(visitorsLabel);
        visitorsItem.appendChild(visitorsValue);
        container.appendChild(uptimeItem);
        container.appendChild(visitorsItem);
    }
    function updateUptime() {
        const now = new Date();
        const diff = now - config.launchDate;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        const formattedTime = `${days} 天 ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
        const uptimeElement = document.getElementById('websiteUptime');
        if (uptimeElement) {
            uptimeElement.textContent = formattedTime;
        }
    }
    function updateVisitorCount() {
        const today = new Date().toDateString();
        const storage = window.localStorage;
        const dataKey = `${config.storageKey}_visitorData`;
        let data = { count: 0, date: today };
        try {
            const storedData = storage.getItem(dataKey);
            if (storedData) {
                data = JSON.parse(storedData);
            }
        } catch (e) {
            if (config.debug) {
                console.error('统计组件: 读取本地存储数据失败', e);
            }
        }
        if (data.date !== today) {
            data = { count: 0, date: today };
        }
        data.count++;
        try {
            storage.setItem(dataKey, JSON.stringify(data));
        } catch (e) {
            if (config.debug) {
                console.error('统计组件: 保存本地存储数据失败', e);
            }
        }
        const visitorsElement = document.getElementById('websiteVisitors');
        if (visitorsElement) {
            visitorsElement.textContent = data.count;
        }
    }
    function pad(num) {
        return num.toString().padStart(2, '0');
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    window.WebsiteStatsConfig = config;
})();