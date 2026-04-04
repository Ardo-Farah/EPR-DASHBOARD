document.addEventListener('DOMContentLoaded', () => {
    // Buttons interaction
    const btnExport = document.getElementById('btn-export');
    const btnShare = document.getElementById('btn-share');
    const btnReportAlert = document.getElementById('btn-report-alert');
    const btnInteractiveMap = document.getElementById('btn-interactive-map');

    if (btnExport) {
        btnExport.addEventListener('click', () => {
            const originalText = btnExport.innerHTML;
            btnExport.innerHTML = '<span class="material-symbols-outlined animate-spin">downloading</span> Exporting...';
            setTimeout(() => {
                btnExport.innerHTML = '<span class="material-symbols-outlined">check</span> Exported';
                setTimeout(() => {
                    btnExport.innerHTML = originalText;
                }, 2000);
            }, 1500);
        });
    }

    if (btnShare) {
        btnShare.addEventListener('click', () => {
            const originalText = btnShare.innerHTML;
            btnShare.innerHTML = '<span class="material-symbols-outlined">check</span> Link Copied!';
            setTimeout(() => {
                btnShare.innerHTML = originalText;
            }, 2000);
        });
    }

    if (btnReportAlert) {
        btnReportAlert.addEventListener('click', () => {
            alert("Opening report alert modal...");
        });
    }

    if (btnInteractiveMap) {
        btnInteractiveMap.addEventListener('click', () => {
            alert("This would open the full interactive map view in a production environment.");
        });
    }

    // Add CSS for spinning icon
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes spin {
            100% { transform: rotate(360deg); }
        }
        .animate-spin {
            animation: spin 1s linear infinite;
        }
    `;
    document.head.appendChild(style);
});
