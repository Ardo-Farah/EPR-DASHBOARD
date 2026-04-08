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
                        <img alt="WHO Kenya Logo" class="h-9 w-auto object-contain" src="https://upload.wikimedia.org/wikipedia/commons/c/c2/WHO_logo.svg"/>
                        <div class="h-8 w-[1px] bg-outline-variant mx-2 hidden md:block"></div>
                        <span class="text-lg font-extrabold text-on-surface dark:text-white font-manrope tracking-tight hidden md:inline">WHO Kenya<span class="text-primary font-normal ml-2">| Health Emergencies</span></span>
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
        const parentBaseClass = "flex items-center justify-between px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden select-none";
        
        const subBaseClass = "block w-full py-2 pl-[44px] pr-3 text-[13px] text-slate-500 dark:text-slate-400 hover:text-primary hover:translate-x-1 transition-transform rounded-lg";
        const subActiveClass = "block w-full py-2 pl-[44px] pr-3 text-[13px] bg-white dark:bg-slate-800 text-primary dark:text-primary rounded-lg shadow-sm font-medium hover:translate-x-1 transition-transform";

        const mpoxClass = activePage === 'mpox' ? subActiveClass : subBaseClass;
        const measlesClass = activePage === 'measles' ? subActiveClass : subBaseClass;
        const floodsClass = activePage === 'floods' ? subActiveClass : subBaseClass;
        
        // Lower links
        const opsClass = activePage === 'operations' ? "flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 text-primary dark:text-primary rounded-xl shadow-sm transition-transform duration-200 hover:translate-x-1" : baseClass;

        this.innerHTML = `
        <aside class="bg-[#f3f4f5] dark:bg-slate-900 h-screen w-64 fixed left-0 top-0 hidden lg:flex flex-col z-40 border-r border-transparent overflow-y-auto">
            <div class="p-6 pb-2 shrink-0">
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
            <nav class="flex flex-col h-full p-4 gap-2 overflow-y-auto pb-6">
                <!-- Section 1: Active Health Emergencies -->
                <details class="group" open>
                    <summary class="${parentBaseClass}">
                        <div class="flex items-center gap-3 w-full">
                            <span class="material-symbols-outlined">dashboard</span>
                            <a href="summary.html" class="font-inter text-sm font-medium hover:text-primary transition-colors flex-1 text-left truncate" onclick="event.stopPropagation();">Active Health Emergencies</a>
                            <span class="material-symbols-outlined text-sm transition-transform duration-200 group-open:rotate-90">chevron_right</span>
                        </div>
                    </summary>
                    <div class="flex flex-col mt-1 space-y-1">
                        <a class="${mpoxClass}" href="index.html">Mpox</a>
                        <a class="${measlesClass}" href="measles.html">Measles</a>
                        <a class="${floodsClass}" href="floods.html">Floods</a>
                    </div>
                </details>

                <!-- Section 2: IDSR -->
                <details class="group">
                    <summary class="${parentBaseClass}">
                        <div class="flex items-center gap-3 w-full">
                            <span class="material-symbols-outlined">assignment</span>
                            <a href="#" class="font-inter text-sm font-medium hover:text-primary transition-colors flex-1 text-left truncate" onclick="event.stopPropagation();">Integrated Disease...</a>
                            <span class="material-symbols-outlined text-sm transition-transform duration-200 group-open:rotate-90">chevron_right</span>
                        </div>
                    </summary>
                    <div class="flex flex-col mt-1 space-y-1 pb-1">
                        <a class="${subBaseClass}" href="#">Routine Reporting</a>
                        <a class="${subBaseClass}" href="#">Event-Based Surveillance</a>
                        <a class="${subBaseClass}" href="#">Threshold & Alert Monitoring</a>
                        <a class="${subBaseClass}" href="#">Laboratory Network</a>
                        <a class="${subBaseClass}" href="#">Timeliness and Completeness</a>
                        <a class="${subBaseClass}" href="#">Zero Reporting</a>
                        <a class="${subBaseClass}" href="#">Cross-Border & Points of Entry</a>
                        <a class="${subBaseClass}" href="#">Community-Based Surv.</a>
                    </div>
                </details>

                <!-- Section 3: Health Service Delivery -->
                <details class="group">
                    <summary class="${parentBaseClass}">
                        <div class="flex items-center gap-3 w-full">
                            <span class="material-symbols-outlined">local_hospital</span>
                            <a href="#" class="font-inter text-sm font-medium hover:text-primary transition-colors flex-1 text-left truncate" onclick="event.stopPropagation();">Health Service Delivery</a>
                            <span class="material-symbols-outlined text-sm transition-transform duration-200 group-open:rotate-90">chevron_right</span>
                        </div>
                    </summary>
                    <div class="flex flex-col mt-1 space-y-1 pb-1">
                        <a class="${subBaseClass}" href="#">OPD Utilisation</a>
                        <a class="${subBaseClass}" href="#">Inpatient Admissions</a>
                        <a class="${subBaseClass}" href="#">Maternal and Newborn Health</a>
                        <a class="${subBaseClass}" href="#">Immunisation & Vaccination</a>
                        <a class="${subBaseClass}" href="#">Nutrition Services</a>
                        <a class="${subBaseClass}" href="#">Mental Health & Psychosocial</a>
                        <a class="${subBaseClass}" href="#">Health Workforce Availability</a>
                        <a class="${subBaseClass}" href="#">Supply Chain and Medicines</a>
                        <a class="${subBaseClass}" href="#">Referral Pathway Performance</a>
                    </div>
                </details>

                <!-- Existing Lower Links untouched -->
                <div class="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <a class="${opsClass} mb-2" href="operations.html">
                        <span class="material-symbols-outlined">query_stats</span>
                        <span class="font-inter text-sm font-medium">Response Tracking</span>
                    </a>
                </div>

                <div class="mt-auto flex flex-col gap-2 shrink-0 pt-2 border-t border-slate-200 dark:border-slate-800">
                    <button id="btn-report-alert" class="w-full py-3 px-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 active:scale-95 transition-all">
                        <span class="material-symbols-outlined text-sm">add_alert</span>
                        Report Alert
                    </button>
                    <a class="flex items-center gap-3 px-4 py-2 text-slate-500 hover:text-primary transition-colors rounded-xl" href="#">
                        <span class="material-symbols-outlined">help_outline</span>
                        <span class="text-sm font-medium">Help Center</span>
                    </a>
                    <a class="flex items-center gap-3 px-4 py-2 text-error hover:opacity-80 transition-colors rounded-xl" href="#">
                        <span class="material-symbols-outlined">logout</span>
                        <span class="text-sm font-medium">Log Out</span>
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
