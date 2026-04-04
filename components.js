class AppTopNav extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const activePage = this.getAttribute('active-page') || '';
        
        const summaryClass = activePage === 'summary' ? 'text-primary dark:text-primary border-b-2 border-primary dark:border-primary pb-1 font-manrope tracking-tight font-bold' : 'text-slate-600 dark:text-slate-400 font-medium hover:text-primary transition-colors duration-200';
        const opsClass = activePage === 'operations' ? 'text-primary dark:text-primary border-b-2 border-primary dark:border-primary pb-1 font-manrope tracking-tight font-bold' : 'text-slate-600 dark:text-slate-400 font-medium hover:text-primary transition-colors duration-200';
        const resourcesClass = activePage === 'resources' ? 'text-primary dark:text-primary border-b-2 border-primary dark:border-primary pb-1 font-manrope tracking-tight font-bold' : 'text-slate-600 dark:text-slate-400 font-medium hover:text-primary transition-colors duration-200';
        const archivesClass = activePage === 'archives' ? 'text-primary dark:text-primary border-b-2 border-primary dark:border-primary pb-1 font-manrope tracking-tight font-bold' : 'text-slate-600 dark:text-slate-400 font-medium hover:text-primary transition-colors duration-200';

        this.innerHTML = `
        <nav class="bg-[#f9f9fa] dark:bg-slate-950 backdrop-blur-xl bg-opacity-80 shadow-sm dark:shadow-none docked full-width top-0 sticky z-50">
            <div class="flex justify-between items-center w-full px-6 py-4 max-w-[1440px] mx-auto">
                <div class="flex items-center gap-8">
                    <div class="flex items-center gap-3">
                        <img alt="WHO Kenya" class="h-10 w-auto object-contain" src="https://lh3.googleusercontent.com/aida/ADBb0ug8GvPPp82XFCTD18RqZrhVJG2i-Dmi6pxdpCb4MMTjXE_ffpj49X44CO3pC6A4Qhh64BR88FqLZya0sIyTe8TT5eRCakiexj4JrKb6w2uQaRgc-C0Is5DCI1CTZfErzDZJNCBhNsPH34a1Ef5ZB8EvDOmP1NVAtot8dhMb_paIMqC_eG4x13owQcv1V8f3L8cOcL0cyKWhgFX69wvPIA5XCfJAdDdrywz6VnZXwCIdN9t3na12XB5pAZBA7nLnZHSgC85-A7KwEbI"/>
                        <div class="h-8 w-[1px] bg-outline-variant mx-2 hidden md:block"></div>
                        <span class="text-lg font-extrabold text-primary dark:text-primary font-manrope tracking-tight hidden md:inline">Health Emergencies</span>
                    </div>
                    <div class="hidden md:flex gap-6">
                        <a class="${summaryClass}" href="summary.html">Summary</a>
                        <a class="${opsClass}" href="operations.html">Operations</a>
                        <a class="${resourcesClass}" href="resources.html">Resources</a>
                        <a class="${archivesClass}" href="archives.html">Archives</a>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:opacity-80">notifications</span>
                    <span class="material-symbols-outlined text-on-surface-variant cursor-pointer hover:opacity-80">settings</span>
                    <div class="w-8 h-8 rounded-full overflow-hidden bg-surface-container-highest">
                        <img alt="User Profile" data-alt="professional portrait of a health administrator in a clean office setting, soft daylight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD98cYIj59Zy_eUUeOa1X6V_HI054mLon_YTnwu9dID3eawMKPtVriPOm7eJEewtyU4dWnxEy_hdJv58FL4sERHxqOcZqHrM7GzI3kPl5cWSz65vTct6InSC-XZShSgJqRvpNNkC3ajwsqfhihfYMpPePEZiwqaXlQXe1q3Ff8jqjYgWRizjj1cOq7lPE7cz1yLlV4ivICyyCp1MdZ4SXlj4SuvKE0yq1F7cOF8OP9kzkArizDxlRWuPjJoKTSdDhIim84RWGluicp6"/>
                    </div>
                </div>
            </div>
        </nav>
        `;
    }
}

class AppSideNav extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const activePage = this.getAttribute('active-page') || '';
        
        const baseClass = "flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-transform duration-200 hover:translate-x-1 rounded-xl";
        const activeClass = "flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 text-primary dark:text-primary rounded-xl shadow-sm transition-transform duration-200 hover:translate-x-1";

        const mpoxClass = activePage === 'mpox' ? activeClass : baseClass;
        const measlesClass = activePage === 'measles' ? activeClass : baseClass;
        const floodsClass = activePage === 'floods' ? activeClass : baseClass;
        // Assume 'dashboard' links to summary for now
        const dashClass = activePage === 'summary' ? activeClass : baseClass;

        this.innerHTML = `
        <aside class="bg-[#f3f4f5] dark:bg-slate-900 h-screen w-64 fixed left-0 top-0 hidden lg:flex flex-col z-40 border-r border-transparent">
            <div class="p-6 pb-2">
                <div class="flex items-center gap-3 mb-6">
                    <div class="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">medical_services</span>
                    </div>
                    <div>
                        <p class="font-manrope font-bold text-[#191c1d] dark:text-white leading-tight">Emergency Ops</p>
                        <p class="text-xs text-slate-500">National Surveillance</p>
                    </div>
                </div>
            </div>
            <nav class="flex flex-col h-full p-4 gap-2">
                <a class="${dashClass}" href="summary.html">
                    <span class="material-symbols-outlined">dashboard</span>
                    <span class="font-inter text-sm font-medium">Dashboard</span>
                </a>
                <a class="${mpoxClass}" href="index.html">
                    <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">coronavirus</span>
                    <span class="font-inter text-sm font-medium">Mpox</span>
                </a>
                <a class="${measlesClass}" href="measles.html">
                    <span class="material-symbols-outlined">medical_services</span>
                    <span class="font-inter text-sm font-medium">Measles</span>
                </a>
                <a class="${floodsClass}" href="floods.html">
                    <span class="material-symbols-outlined">flood</span>
                    <span class="font-inter text-sm font-medium">Floods</span>
                </a>
                <a class="${baseClass}" href="operations.html">
                    <span class="material-symbols-outlined">query_stats</span>
                    <span class="font-inter text-sm font-medium">Response Tracking</span>
                </a>

                <div class="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
                    <button id="btn-report-alert" class="w-full py-3 px-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 active:scale-95 transition-all">
                        <span class="material-symbols-outlined text-sm">add_alert</span>
                        Report Alert
                    </button>
                    <a class="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-primary transition-colors" href="#">
                        <span class="material-symbols-outlined">help_outline</span>
                        <span class="text-sm">Help Center</span>
                    </a>
                    <a class="flex items-center gap-3 px-4 py-2 text-error hover:opacity-80 transition-colors" href="#">
                        <span class="material-symbols-outlined">logout</span>
                        <span class="text-sm">Log Out</span>
                    </a>
                </div>
            </nav>
        </aside>
        `;
    }
}

class AppMobileNav extends HTMLElement {
    constructor() {
        super();
    }
    
    connectedCallback() {
        const activePage = this.getAttribute('active-page') || '';
        
        const baseClass = "flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 px-4 py-2";
        const activeClass = "flex flex-col items-center justify-center bg-primary text-white rounded-xl px-4 py-2 scale-90";

        const homeClass = activePage === 'summary' ? activeClass : baseClass;
        const alertsClass = (activePage === 'mpox' || activePage === 'measles' || activePage === 'floods') ? activeClass : baseClass;
        const mapClass = activePage === 'map' ? activeClass : baseClass; // Just dummy
        const reportsClass = activePage === 'archives' ? activeClass : baseClass;

        this.innerHTML = `
        <nav class="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-[#f9f9fa]/90 dark:bg-slate-950/90 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 lg:hidden z-50">
            <a class="${homeClass}" href="summary.html">
                <span class="material-symbols-outlined">home</span>
                <span class="font-inter text-[10px] font-semibold uppercase tracking-wider mt-1">Home</span>
            </a>
            <a class="${alertsClass}" href="index.html">
                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">warning</span>
                <span class="font-inter text-[10px] font-semibold uppercase tracking-wider mt-1">Alerts</span>
            </a>
            <a class="${mapClass}" href="#">
                <span class="material-symbols-outlined">map</span>
                <span class="font-inter text-[10px] font-semibold uppercase tracking-wider mt-1">Map</span>
            </a>
            <a class="${reportsClass}" href="archives.html">
                <span class="material-symbols-outlined">description</span>
                <span class="font-inter text-[10px] font-semibold uppercase tracking-wider mt-1">Reports</span>
            </a>
        </nav>
        `;
    }
}

customElements.define('app-top-nav', AppTopNav);
customElements.define('app-side-nav', AppSideNav);
customElements.define('app-mobile-nav', AppMobileNav);
