// --- Polyfill Config ---
if (window.MobileDragDrop) {
    MobileDragDrop.polyfill({
        dragImageTranslateOverride: MobileDragDrop.scrollBehaviourDragImageTranslateOverride
    });
    window.addEventListener('touchmove', function() {}, {passive: false});
}

// --- React Application ---
const { useState, useEffect, useCallback, useMemo, memo } = React;

const U_PIXELS = 44; 
const DEFAULT_RACK_SIZE = 42;

// --- Icons ---
const Icons = {
    Server: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="8" x="2" y="2" rx="2" ry="2" /><rect width="20" height="8" x="2" y="14" rx="2" ry="2" /><line x1="6" x2="6.01" y1="6" y2="6" /><line x1="6" x2="6.01" y1="18" y2="18" /></svg>,
    Network: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>,
    Zap: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>,
    Box: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>,
    Trash2: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>,
    Download: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
    Upload: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>,
    AlertTriangle: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>,
    Info: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>,
    X: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 6 6 18"/><path d="m6 6 18 18"/></svg>,
    Edit3: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
    Settings: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.09a2 2 0 0 1-1-1.74v-.51a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
    Move: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>,
    FileJson: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>,
    Image: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
    FileText: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    Wifi: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
    Activity: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    Camera: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>,
    HardDrive: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/></svg>,
    Minus: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    Layers: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>,
    MoreHorizontal: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>,
    Grid: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    List: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>,
    Monitor: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
    Shield: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
    Printer: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>,
    ArrowLeft: (props) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
};

const Icon = ({ name, size = 16, className }) => {
    const IconComponent = Icons[name];
    return IconComponent ? <IconComponent width={size} height={size} className={className} /> : null;
};

// --- Data ---
const CATEGORIES = { 
    COMMON: '常用設備', 
    HOST: '大型主機', 
    ACCESSORY: '機櫃配件',
    SMALL: '小型裝置'
};

const DEVICE_TYPES = [
    { id: 'server-1u', category: 'COMMON', name: '1U 伺服器', u: 1, power: 350, color: 'bg-blue-600', icon: 'Server', width: 'full' },
    { id: 'server-2u', category: 'COMMON', name: '2U 伺服器', u: 2, power: 500, color: 'bg-blue-700', icon: 'Server', width: 'full' },
    { id: 'server-4u', category: 'COMMON', name: '4U 高效能', u: 4, power: 1200, color: 'bg-blue-800', icon: 'Server', width: 'full' },
    { id: 'kvm', category: 'COMMON', name: '1U LCD KVM', u: 1, power: 30, color: 'bg-slate-600', icon: 'Monitor', width: 'full' },
    { id: 'firewall', category: 'COMMON', name: '1U 防火牆/路由', u: 1, power: 120, color: 'bg-red-900', icon: 'Shield', width: 'full' },
    { id: 'switch', category: 'COMMON', name: '1U 交換器', u: 1, power: 150, color: 'bg-sky-900', icon: 'Activity', width: 'full' },
    { id: 'ups-1u', category: 'HOST', name: '1U UPS 不斷電', u: 1, power: 300, color: 'bg-zinc-700', icon: 'Zap', width: 'full' },
    { id: 'ups-2u', category: 'HOST', name: '2U UPS 不斷電', u: 2, power: 600, color: 'bg-zinc-700', icon: 'Zap', width: 'full' },
    { id: 'ups-3u', category: 'HOST', name: '3U UPS 不斷電', u: 3, power: 1000, color: 'bg-zinc-700', icon: 'Zap', width: 'full' },
    { id: 'ups-6u', category: 'HOST', name: '桌上型 UPS (6U)', u: 6, power: 1500, color: 'bg-zinc-800', icon: 'Zap', width: 'half' }, 
    { id: 'nas-6u', category: 'HOST', name: '桌上型 NAS (6U)', u: 6, power: 200, color: 'bg-slate-700', icon: 'HardDrive', width: 'half' }, 
    { id: 'tower-11u', category: 'HOST', name: '直立式 Server (11U)', u: 11, power: 800, color: 'bg-slate-800', icon: 'Server', width: 'half' }, 
    { id: 'patch-panel', category: 'ACCESSORY', name: '1U 跳線面板', u: 1, power: 0, color: 'bg-neutral-800', icon: 'List', width: 'full' },
    { id: 'cable-manager', category: 'ACCESSORY', name: '1U 理線槽', u: 1, power: 0, color: 'bg-neutral-900', icon: 'MoreHorizontal', width: 'full' },
    { id: 'brush-panel', category: 'ACCESSORY', name: '1U 毛刷面板', u: 1, power: 0, color: 'bg-neutral-700', icon: 'Grid', width: 'full' },
    { id: 'blank-panel', category: 'ACCESSORY', name: '1U 檔板', u: 1, power: 0, color: 'bg-gray-800', icon: 'Minus', width: 'full' },
    { id: 'shelf', category: 'ACCESSORY', name: '1U 固定層板', u: 1, power: 0, color: 'bg-gray-700', icon: 'Layers', width: 'full' },
    { id: 'modem', category: 'SMALL', name: '數據機', u: 1, power: 20, color: 'bg-teal-700', icon: 'Wifi', width: 'full' },
    { id: 'small-switch', category: 'SMALL', name: '小型 Switch', u: 1, power: 30, color: 'bg-sky-700', icon: 'Activity', width: 'full' },
    { id: 'dvr', category: 'SMALL', name: 'DVR 主機', u: 1, power: 50, color: 'bg-purple-800', icon: 'Camera', width: 'full' }
];

// --- Common Components ---
const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fadeIn p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-lg shadow-2xl border border-gray-600 w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-4 border-b border-gray-700 sticky top-0 bg-gray-800 z-10">
                    <h3 className="text-lg font-bold text-white">{title}</h3>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-white"><Icon name="X" size={20} /></button>
                </div>
                <div className="p-4">{children}</div>
            </div>
        </div>
    );
};

const PrivacyBanner = memo(() => (
    <div className="bg-yellow-900/50 border-l-4 border-yellow-500 text-yellow-100 p-3 text-sm flex items-center justify-between no-print">
        <div className="flex items-center gap-2">
            <Icon name="AlertTriangle" size={18} />
            <span><strong>🔒 隱私聲明：</strong> 輸入資訊請於個人 Client 端，Server 端並不會儲存任何資訊。</span>
        </div>
    </div>
));

const Toast = memo(({ message, onClose }) => {
    useEffect(() => { const timer = setTimeout(onClose, 3000); return () => clearTimeout(timer); }, [onClose]);
    return (
        <div className="fixed bottom-4 right-4 z-50 bg-red-600 text-white px-4 py-3 rounded shadow-lg flex items-center gap-2 animate-slideIn no-print">
            <Icon name="AlertTriangle" size={20} />
            <span className="font-medium">{message}</span>
        </div>
    );
});

// --- Report Components ---
const RackReport = ({ rackItems, rackSize, clientName, onReturn, onPrint, onSaveImage, onSavePDF }) => {
    // Dynamic U height calculation for report to fit A4
    const reportUHeight = useMemo(() => {
        if (rackSize > 45) return 14;
        if (rackSize > 36) return 16; 
        if (rackSize > 24) return 22;
        return 30;
    }, [rackSize]);

    const bomData = useMemo(() => {
        const summary = {};
        rackItems.forEach(item => {
            const key = item.type; 
            if (!summary[key]) {
                summary[key] = { name: item.name, count: 0, positions: [] };
            }
            summary[key].count++;
            let posStr = `${item.uPos}U`;
            if (item.width === 'half') {
                posStr += item.side === 'left' ? '(左)' : '(右)';
            }
            summary[key].positions.push(posStr);
        });
        return Object.values(summary);
    }, [rackItems]);

    const occupancyMap = useMemo(() => {
        const map = {};
        for(let i=1; i<=rackSize; i++) map[i] = { full: null, left: null, right: null };
        rackItems.forEach(item => {
            for (let i = 0; i < item.height; i++) {
                const u = item.uPos + i;
                if (u > rackSize) continue;
                const entry = { item: item, isHead: (i === item.height - 1) };
                if (item.width === 'full') map[u].full = entry;
                else if (item.side === 'right') map[u].right = entry;
                else map[u].left = entry;
            }
        });
        return map;
    }, [rackItems, rackSize]);

    const renderRack = () => {
        const slots = [];
        for (let u = rackSize; u >= 1; u--) {
            const occupants = occupancyMap[u];
            const renderItem = (occ) => {
                if (!occ || !occ.isHead) return null;
                const { item } = occ;
                const fontSize = reportUHeight < 18 ? '8px' : '10px';
                const iconSize = reportUHeight < 18 ? 10 : 14;

                return (
                    <div 
                        className={`absolute top-0 left-0 h-full flex items-center border-b border-gray-700
                            ${item.color} ${item.width === 'half' ? 'w-1/2' : 'w-full'}
                            ${item.side === 'right' ? 'left-1/2 border-l border-gray-900' : ''}
                            z-10 shadow-sm text-white px-1 overflow-hidden
                        `}
                        style={{ 
                            height: `${item.height * reportUHeight}px`,
                            fontSize: fontSize
                        }} 
                    >
                        <div className="flex items-center gap-1 w-full" style={{overflow: 'visible'}}>
                            <div className="shrink-0"><Icon name={item.icon} size={iconSize} /></div>
                            <div className="leading-tight font-bold whitespace-nowrap" style={{overflow: 'visible'}}>
                                {item.name} 
                                {reportUHeight > 20 && <span className="opacity-75 font-normal ml-1">{item.height}U</span>}
                            </div>
                        </div>
                    </div>
                );
            };
            slots.push(
                <div key={u} className="relative border-b border-gray-800 flex items-center" style={{ height: `${reportUHeight}px` }}>
                    <div className="w-6 h-full bg-gray-800 border-r border-gray-700 flex items-center justify-center text-[8px] text-gray-400">{u}</div>
                    <div className="flex-1 relative h-full bg-gray-950">
                        {renderItem(occupants.full)}
                        {renderItem(occupants.left)}
                        {renderItem(occupants.right)}
                    </div>
                    <div className="w-6 h-full bg-gray-800 border-l border-gray-700 flex flex-col justify-center gap-1 items-center"><div className="rack-hole"></div><div className="rack-hole"></div></div>
                </div>
            );
        }
        return slots;
    };

    return (
        <div className="report-screen-view">
            <div className="fixed top-4 right-4 flex gap-2 z-50 no-print">
                <button onClick={onReturn} className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded shadow-lg hover:bg-gray-700 transition"><Icon name="ArrowLeft" size={18} /> 返回編輯</button>
                <button onClick={onSaveImage} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded shadow-lg hover:bg-purple-500 transition"><Icon name="Image" size={18} /> 儲存 JPG</button>
                <button onClick={onSavePDF} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded shadow-lg hover:bg-blue-500 transition"><Icon name="Printer" size={18} /> 列印 / 存為 PDF</button>
            </div>

            <div id="rack-report-container" className="report-paper print-container">
                <div className="flex justify-between items-start mb-4 border-b-2 border-gray-200 pb-2">
                    <div className="flex items-center gap-3">
                        <div className="bg-black text-white p-2 rounded"><Icon name="Server" size={28} /></div>
                        <div>
                            <h1 className="text-xl font-bold">機櫃配置規劃圖</h1>
                            <div className="text-xs text-gray-500">Rack Configuration Report</div>
                        </div>
                    </div>
                    <div className="text-right bg-gray-100 p-2 rounded">
                        <div className="text-[10px] text-gray-500">PROJECT CODE</div>
                        <div className="font-bold text-base">{clientName || 'N/A'}</div>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 bg-gray-50 p-3 rounded border border-gray-200 text-sm">
                    <div><div className="text-xs text-gray-500 mb-1">客戶名稱 / 專案</div><div className="font-bold">{clientName || '未指定專案'}</div></div>
                    <div><div className="text-xs text-gray-500 mb-1">機櫃規格</div><div className="font-bold">{rackSize} U 標準機櫃</div></div>
                    <div><div className="text-xs text-gray-500 mb-1">規劃日期</div><div className="font-bold">{new Date().toLocaleDateString()}</div></div>
                </div>

                <div className="flex flex-row gap-6 items-start">
                    <div className="w-[35%] shrink-0">
                        <div className="border-4 border-gray-800 bg-black shadow-xl text-gray-100 text-xs">
                            {renderRack()}
                        </div>
                    </div>

                    <div className="flex-1">
                        <div className="border border-gray-300 rounded overflow-hidden mb-4">
                            <div className="bg-gray-100 p-2 font-bold border-b border-gray-300 flex items-center gap-2 text-sm">
                                <Icon name="Activity" size={16} className="text-blue-600"/> 設備配置清單 (BOM)
                            </div>
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-200 text-left">
                                        <th className="p-2 font-semibold text-gray-600">設備名稱</th>
                                        <th className="p-2 font-semibold text-gray-600 w-12 text-center">數量</th>
                                        <th className="p-2 font-semibold text-gray-600 text-right">位置 (U)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bomData.length > 0 ? bomData.map((item, idx) => (
                                        <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="p-2 font-medium">{item.name}</td>
                                            <td className="p-2 text-center">{item.count}</td>
                                            <td className="p-2 text-right text-gray-500">{item.positions.join(', ')}</td>
                                        </tr>
                                    )) : (
                                        <tr><td colSpan="3" className="p-4 text-center text-gray-400">目前無配置設備</td></tr>
                                    )}
                                    <tr className="bg-blue-50 font-bold">
                                        <td className="p-2">總計設備數</td>
                                        <td className="p-2 text-center text-blue-600">{rackItems.length}</td>
                                        <td className="p-2"></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="p-3 border border-gray-200 rounded bg-gray-50 text-[10px] text-gray-600">
                            <div className="font-bold mb-1">備註：</div>
                            <ul className="list-disc pl-3 space-y-1">
                                <li>本表由系統自動生成，實際安裝位置請依現場狀況微調。</li>
                                <li>總功耗預估：{rackItems.reduce((acc,i)=>acc+(i.power||0),0)} W</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Editor Components ---

const RackItemDisplay = memo(({ item, isHalf, onDragStart, onClick }) => (
    <div 
        className={`absolute top-0 left-0 h-full flex items-center group transition-all cursor-grab active:cursor-grabbing border-b border-gray-700
            ${item.color} ${isHalf ? 'w-1/2' : 'w-full'}
            ${item.side === 'right' ? 'left-1/2 border-l border-gray-900' : ''}
            z-10 shadow-sm
        `}
        style={{ height: `${item.height * U_PIXELS}px` }}
        draggable={true}
        onDragStart={(e) => onDragStart(e, item)}
        onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
        <div className="flex-1 px-2 flex items-center justify-between text-white overflow-hidden rack-content-cell min-w-0">
            <div className="flex items-center gap-2 overflow-hidden">
                <div className="shrink-0"><Icon name={item.icon} size={isHalf ? 14 : 18} /></div>
                <div className="flex flex-col min-w-0">
                    <div className={`font-bold truncate leading-tight ${isHalf ? 'text-xs' : 'text-sm'}`}>{item.name}</div>
                    <div className={`text-[10px] opacity-80 leading-none ${isHalf ? 'mt-0.5' : ''}`}>{item.height}U | {item.power}W {item.note ? `| ${item.note}` : ''}</div>
                </div>
            </div>
        </div>
    </div>
));

const RackUnit = memo(({ u, occupants, isHovered, hoverSide, isValidPlacement, selectedTool, onSlotClick, onHover, onDragOver, onDrop, onItemDragStart }) => {
    const renderOccupant = (occupant) => {
        if (!occupant || !occupant.isHead) return null;
        return (
            <RackItemDisplay 
                key={occupant.item.id} 
                item={occupant.item} 
                isHalf={occupant.item.width === 'half'}
                onDragStart={onItemDragStart}
                onClick={() => onSlotClick(u, occupant.item)}
            />
        );
    };

    const getHoverClass = () => {
        if (!isHovered) return '';
        if (!isValidPlacement) return 'bg-red-900/30';
        return ''; 
    };

    const renderHoverOverlay = () => {
        if (!isHovered || !isValidPlacement) return null;
        const heightPx = selectedTool.u * U_PIXELS;
        if (selectedTool.width === 'half') {
            const isRight = hoverSide === 'right';
            return (
                <div 
                    className={`absolute top-0 ${isRight ? 'left-1/2' : 'left-0'} w-1/2 pointer-events-none z-20 ${selectedTool.color} opacity-50`}
                    style={{ height: `${heightPx}px` }}
                ></div>
            );
        } else {
            return (
                <div 
                    className={`absolute top-0 left-0 w-full pointer-events-none z-20 ${selectedTool.color} opacity-50`}
                    style={{ height: `${heightPx}px` }}
                ></div>
            );
        }
    };

    return (
        <div 
            className={`relative border-b border-gray-800 flex items-center transition-colors ${getHoverClass()}`}
            style={{ height: `${U_PIXELS}px` }}
            onClick={() => onSlotClick(u)}
            onMouseEnter={(e) => onHover(u, e)}
            onMouseMove={(e) => onHover(u, e)}
            onMouseLeave={() => onHover(null)}
            onDragOver={(e) => onDragOver(e, u)}
            onDrop={(e) => onDrop(e, u)}
        >
            <div className="w-8 h-full bg-gray-800 border-r border-gray-700 flex flex-col justify-between py-1 items-center select-none shrink-0 z-0">
                <span className="text-[10px] text-gray-500 rack-u-marker">{u}</span>
            </div>
            <div className="flex-1 relative h-full min-w-0">
                {renderOccupant(occupants.full)}
                {renderOccupant(occupants.left)}
                {renderOccupant(occupants.right)}
                {renderHoverOverlay()}
            </div>
            <div className="w-8 h-full bg-gray-800 border-l border-gray-700 flex flex-col justify-center gap-1 items-center shrink-0 z-0">
                <div className="rack-hole"></div><div className="rack-hole"></div>
            </div>
        </div>
    );
});

const RackPanel = memo(({ rackItems, rackSize, selectedTool, onSlotClick, onDrop, onDragStart }) => {
    const [hoveredU, setHoveredU] = useState(null);
    const [hoverSide, setHoverSide] = useState('left'); 

    const occupancyMap = useMemo(() => {
        const map = {};
        for(let i=1; i<=rackSize; i++) map[i] = { full: null, left: null, right: null };

        rackItems.forEach(item => {
            for (let i = 0; i < item.height; i++) {
                const u = item.uPos + i;
                if (u > rackSize) continue;
                
                const entry = { item: item, isHead: (i === item.height - 1) };
                if (item.width === 'full') {
                    map[u].full = entry;
                } else {
                    if (item.side === 'right') map[u].right = entry;
                    else map[u].left = entry; 
                }
            }
        });
        return map;
    }, [rackItems, rackSize]);

    const checkCollision = useCallback((startU, height, widthType, side) => {
        if (startU < 1 || startU + height - 1 > rackSize) return true;
        
        for (let i = 0; i < height; i++) {
            const u = startU + i;
            const occ = occupancyMap[u];
            if (!occ) return true; 

            if (occ.full) return true; 
            
            if (widthType === 'full') {
                if (occ.left || occ.right) return true; 
            } else {
                if (side === 'left' && occ.left) return true;
                if (side === 'right' && occ.right) return true;
            }
        }
        return false;
    }, [rackSize, occupancyMap]);

    const handleHover = useCallback((u, e) => {
        setHoveredU(u);
        if (e && u) {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const width = rect.width;
            setHoverSide(x > width / 2 ? 'right' : 'left');
        }
    }, []);

    const handleDragOver = useCallback((e, u) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
        handleHover(u, e);
    }, [handleHover]);

    const handleDrop = useCallback((e, u) => {
        e.preventDefault();
        onDrop(e, u, hoverSide);
        setHoveredU(null);
    }, [onDrop, hoverSide]);

    const slots = [];
    for (let u = rackSize; u >= 1; u--) {
        const occupants = occupancyMap[u];
        let isValid = false;
        if (hoveredU === u) {
            const targetSide = selectedTool.width === 'half' ? hoverSide : null;
            if (!checkCollision(u, selectedTool.u, selectedTool.width, targetSide)) {
                isValid = true;
            }
        }

        slots.push(
            <RackUnit 
                key={u} u={u} occupants={occupants}
                isHovered={hoveredU === u} 
                hoverSide={hoverSide}
                isValidPlacement={isValid} selectedTool={selectedTool}
                onSlotClick={onSlotClick} onHover={handleHover}
                onDragOver={handleDragOver} onDrop={handleDrop}
                onItemDragStart={onDragStart}
            />
        );
    }

    return (
        <div className="w-full max-w-[600px] bg-black border-x-4 border-gray-700 shadow-2xl relative mx-auto">
            {slots}
        </div>
    );
});

const Sidebar = memo(({ isDragging, onTrashDrop, selectedTool, setSelectedTool, rackSize, tempRackSize, setTempRackSize, handleRackSizeCommit, totalPower, visibleItemsCount, totalU, clientName, setClientName }) => {
    const [expandedCategories, setExpandedCategories] = useState({ COMMON: true, HOST: false, ACCESSORY: false, SMALL: false });
    
    const handleToolDragStart = useCallback((e, tool) => {
        const data = { type: 'new', config: tool };
        e.dataTransfer.setData('application/json', JSON.stringify(data));
        e.dataTransfer.effectAllowed = 'copy';
    }, []);

    const toggleCategory = (key) => {
        setExpandedCategories(prev => {
            const newState = { COMMON: false, HOST: false, ACCESSORY: false, SMALL: false };
            newState[key] = true;
            return newState;
        });
    };

    return (
        <aside className="hidden md:flex w-80 h-full bg-gray-900 border-r border-gray-700 flex-col shadow-xl z-10 relative shrink-0 no-print">
            {isDragging && (
                <div 
                    className="absolute inset-0 bg-red-900/90 z-50 flex flex-col items-center justify-center text-red-200 border-2 border-red-500 border-dashed animate-fadeIn"
                    onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }}
                    onDrop={onTrashDrop}
                >
                    <Icon name="Trash2" size={48} className="mb-2" />
                    <span className="font-bold text-lg">拖曳至此刪除</span>
                </div>
            )}
            <div className="p-4 bg-gray-800 border-b border-gray-700">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">機櫃屬性</h2>
                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between bg-gray-900 p-2 rounded border border-gray-700">
                        <span className="text-sm text-gray-300">客戶/專案</span>
                        <input 
                            type="text" 
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            placeholder="輸入名稱..."
                            className="w-32 bg-gray-800 border-none text-right text-white text-sm focus:ring-0"
                        />
                    </div>
                    <div className="flex items-center justify-between bg-gray-900 p-2 rounded border border-gray-700">
                        <span className="text-sm text-gray-300">總高度</span>
                        <div className="flex items-center gap-2"><input type="number" value={tempRackSize} onChange={(e) => setTempRackSize(e.target.value)} onBlur={handleRackSizeCommit} onKeyDown={(e) => e.key === 'Enter' && handleRackSizeCommit()} className="w-16 bg-gray-800 border-none text-right text-white text-sm focus:ring-0" /><span className="text-xs text-gray-500 font-bold w-4">U</span></div>
                    </div>
                </div>
            </div>
            
            <div className="flex bg-gray-800 border-b border-gray-700 overflow-x-auto hide-scrollbar">
                {Object.entries(CATEGORIES).map(([key, label]) => (
                    <button key={key} onClick={() => toggleCategory(key)} className={`flex-1 min-w-[60px] py-2 px-1 text-xs font-bold text-center transition-colors whitespace-nowrap ${expandedCategories[key] ? 'text-blue-400 border-b-2 border-blue-400 bg-gray-750' : 'text-gray-400 hover:text-gray-200'}`}>{label}</button>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-gray-900">
                {Object.entries(CATEGORIES).map(([key, label]) => (
                    expandedCategories[key] && (
                        <div key={key} className="grid grid-cols-1 gap-2 animate-fadeIn">
                             {DEVICE_TYPES.filter(d => d.category === key).map(type => (
                                <div
                                    key={type.id} draggable={true} onDragStart={(e) => handleToolDragStart(e, type)} onClick={() => setSelectedTool(type)}
                                    className={`flex items-center gap-2 p-2 rounded border transition-all cursor-pointer active:scale-95 touch-none ${selectedTool.id === type.id ? 'bg-blue-900/50 border-blue-500 text-white ring-1 ring-blue-500' : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'}`}
                                >
                                    <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${type.color} text-white shadow`}><Icon name={type.icon} size={18} /></div>
                                    <div className="flex flex-col min-w-0">
                                        <span className="text-xs font-medium truncate">{type.name}</span>
                                        <span className="text-[9px] opacity-60">{type.u}U • {type.power}W {type.width === 'half' ? '• 半寬' : ''}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                ))}
            </div>
            <div className="p-4 bg-gray-800 border-t border-gray-700 text-sm">
                <div className="grid grid-cols-2 gap-2">
                    <div className="bg-gray-900 p-2 rounded border border-gray-700">
                        <div className="text-[10px] text-gray-500 mb-0.5">總功耗</div>
                        <div className="font-bold text-yellow-500">{totalPower} W</div>
                    </div>
                    <div className="bg-gray-900 p-2 rounded border border-gray-700">
                        <div className="text-[10px] text-gray-500 mb-0.5">設備數</div>
                        <div className="font-bold text-purple-400">{visibleItemsCount}</div>
                    </div>
                </div>
            </div>
        </aside>
    );
});

// --- App ---
const App = () => {
    const [viewMode, setViewMode] = useState('edit'); 
    const [rackItems, setRackItems] = useState([]);
    const [rackSize, setRackSize] = useState(DEFAULT_RACK_SIZE);
    const [tempRackSize, setTempRackSize] = useState(DEFAULT_RACK_SIZE);
    const [clientName, setClientName] = useState("");
    
    const [selectedTool, setSelectedTool] = useState(DEVICE_TYPES[0]);
    const [editingItem, setEditingItem] = useState(null); 
    const [editNote, setEditNote] = useState("");
    const [isDragging, setIsDragging] = useState(false);
    const [toastMessage, setToastMessage] = useState(null);
    
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);
    const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGlobalDragStart = useCallback(() => setIsDragging(true), []);
    
    const handleItemDrop = useCallback((e, u, hoverSide) => {
        setIsDragging(false);
        try {
            const rawData = e.dataTransfer.getData('application/json');
            if (!rawData) return;
            const data = JSON.parse(rawData);

            const checkOverlap = (proposedItem) => {
                if (proposedItem.uPos < 1 || proposedItem.uPos + proposedItem.height - 1 > rackSize) return true;
                for (let item of rackItems) {
                    if (item.id === proposedItem.id) continue;
                    const itemStart = item.uPos; const itemEnd = item.uPos + item.height - 1;
                    const propStart = proposedItem.uPos; const propEnd = proposedItem.uPos + proposedItem.height - 1;
                    if (propStart <= itemEnd && propEnd >= itemStart) {
                        const itemWidth = item.width || 'full'; const propWidth = proposedItem.width || 'full';
                        if (itemWidth === 'full' || propWidth === 'full') return true;
                        const itemSide = item.side || 'left'; const propSide = proposedItem.side || 'left';
                        if (itemSide === propSide) return true;
                    }
                }
                return false;
            };

            if (data.type === 'new') {
                let finalSide = 'left';
                if (data.config.width === 'half') finalSide = hoverSide; 
                else finalSide = 'full';

                const newItem = {
                    id: Date.now().toString(), uPos: u, height: data.config.u, type: data.config.id,
                    name: data.config.name, power: data.config.power, color: data.config.color,
                    icon: data.config.icon, width: data.config.width || 'full', side: finalSide,
                    note: ""
                };

                if (checkOverlap(newItem)) {
                    setToastMessage(`衝突：無法放置於 U${u} (重疊或空間不足)`);
                    return;
                }
                setRackItems(prev => [...prev, newItem]);

            } else if (data.type === 'move') {
                const offset = data.offsetU || 0;
                let newUPos = u - offset;
                if (newUPos < 1) newUPos = 1;
                
                const originalItem = rackItems.find(i => i.id === data.id);
                if (!originalItem) return;

                const proposedItem = {
                    ...originalItem, uPos: newUPos,
                    side: originalItem.width === 'half' ? hoverSide : originalItem.side
                };

                if (checkOverlap(proposedItem)) {
                     setToastMessage("衝突：位置已被佔用或超出範圍");
                     return;
                }

                setRackItems(prev => prev.map(item => item.id === data.id ? proposedItem : item));
            }
        } catch (err) { console.error(err); }
    }, [rackItems, rackSize]);

    const handleTrashDrop = useCallback((e) => {
        e.preventDefault(); setIsDragging(false);
        try {
            const rawData = e.dataTransfer.getData('application/json'); if (!rawData) return;
            const data = JSON.parse(rawData);
            if (data.type === 'move' && confirm("確定要刪除此設備嗎？")) setRackItems(prev => prev.filter(i => i.id !== data.id));
        } catch (err) {}
    }, []);

    const handleSlotClick = useCallback((u, existingItem) => {
        if (existingItem) {
            setEditingItem(existingItem); setEditNote(existingItem.note || "");
        } else {
            let finalSide = 'full';
            if (selectedTool.width === 'half') finalSide = 'left';

            const newItem = {
                id: Date.now().toString(), uPos: u, height: selectedTool.u, type: selectedTool.id,
                name: selectedTool.name, power: selectedTool.power, color: selectedTool.color,
                icon: selectedTool.icon, width: selectedTool.width || 'full', side: finalSide, note: ""
            };
            
            const checkOverlap = (proposedItem) => {
                if (proposedItem.uPos < 1 || proposedItem.uPos + proposedItem.height - 1 > rackSize) return true;
                for (let item of rackItems) {
                    if (item.id === proposedItem.id) continue;
                    const itemStart = item.uPos; const itemEnd = item.uPos + item.height - 1;
                    const propStart = proposedItem.uPos; const propEnd = proposedItem.uPos + proposedItem.height - 1;
                    if (propStart <= itemEnd && propEnd >= itemStart) {
                        const itemWidth = item.width || 'full'; const propWidth = proposedItem.width || 'full';
                        if (itemWidth === 'full' || propWidth === 'full') return true;
                        const itemSide = item.side || 'left'; const propSide = proposedItem.side || 'left';
                        if (itemSide === propSide) return true;
                    }
                }
                return false;
            };

            if (checkOverlap(newItem)) {
                if (newItem.width === 'half') {
                    newItem.side = 'right';
                    if (checkOverlap(newItem)) { setToastMessage("衝突：該位置已被佔用"); return; }
                } else { setToastMessage("衝突：該位置已被佔用"); return; }
            }
            setRackItems(prev => [...prev, newItem]);
        }
    }, [rackItems, selectedTool, rackSize]);

    const handleToolDragStart = useCallback((e, tool) => {
        handleGlobalDragStart();
        const data = { type: 'new', config: tool };
        e.dataTransfer.setData('application/json', JSON.stringify(data));
        e.dataTransfer.effectAllowed = 'copy';
    }, [handleGlobalDragStart]);

    const handleItemDragStart = useCallback((e, item) => {
        handleGlobalDragStart();
        const rect = e.currentTarget.getBoundingClientRect();
        const distFromBottom = rect.bottom - e.clientY;
        const offsetU = Math.floor(distFromBottom / U_PIXELS); 
        const data = { type: 'move', id: item.id, height: item.height, offsetU };
        e.dataTransfer.setData('application/json', JSON.stringify(data));
        e.dataTransfer.effectAllowed = 'move';
    }, [handleGlobalDragStart]);

    useEffect(() => {
        const saved = localStorage.getItem('rackSimulatorData');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (parsed?.items) { 
                    const migratedItems = parsed.items.map(i => ({ ...i, width: i.width || 'full', side: i.side || 'full' }));
                    setRackItems(migratedItems); setRackSize(parsed.size || 42); setTempRackSize(parsed.size || 42);
                    if(parsed.clientName) setClientName(parsed.clientName);
                } else if (Array.isArray(parsed)) setRackItems(parsed);
            } catch (e) {}
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('rackSimulatorData', JSON.stringify({ items: rackItems, size: rackSize, clientName }));
    }, [rackItems, rackSize, clientName]);

    const saveEdit = () => {
        if (!editingItem) return;
        setRackItems(prev => prev.map(item => item.id === editingItem.id ? { ...item, note: editNote } : item));
        setEditingItem(null);
    };
    const deleteItem = () => {
        if (!editingItem) return;
        setRackItems(prev => prev.filter(i => i.id !== editingItem.id));
        setEditingItem(null);
    };
    const handleRackSizeCommit = () => {
        let size = parseInt(tempRackSize);
        if (isNaN(size) || size < 6) size = 6; if (size > 60) size = 60;
        setRackSize(size); setTempRackSize(size); setIsSettingsModalOpen(false);
    };
    const handleExportJSON = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({items: rackItems, size: rackSize, clientName}, null, 2));
        const node = document.createElement('a'); node.href = dataStr; node.download = "rack_config.json";
        document.body.appendChild(node); node.click(); node.remove(); setIsExportModalOpen(false);
    };
    // Function only for report mode
    const handleSaveReportImage = async () => {
        setIsGenerating(true);
        await new Promise(r => setTimeout(r, 500));
        try {
            const element = document.getElementById('rack-report-container');
            const canvas = await html2canvas(element, {
                 scale: 2,
                 useCORS: true,
                 backgroundColor: '#ffffff',
                 logging: false,
                 onclone: (clonedDoc) => {
                   const clonedElement = clonedDoc.getElementById('rack-report-container');
                    if (clonedElement) {
                        const allElements = clonedElement.querySelectorAll('*');
                        allElements.forEach(el => {
                           el.style.overflow = 'visible';
                           el.style.textOverflow = 'clip';
                           el.style.whiteSpace = 'normal';
                        });
                    }
                 }
            });
            const link = document.createElement('a');
            link.download = `Rack_Report_${new Date().toISOString().slice(0,10)}.jpg`;
            link.href = canvas.toDataURL('image/jpeg', 0.9);
            link.click();
        } catch(e) {
            alert("儲存圖片失敗");
        }
        setIsGenerating(false);
    };

    const handleSaveReportPDF = async () => {
        setIsGenerating(true);
        await new Promise(r => setTimeout(r, 500));
        try {
            const element = document.getElementById('rack-report-container');
            const canvas = await html2canvas(element, {
                 scale: 2,
                 useCORS: true,
                 backgroundColor: '#ffffff',
                 logging: false,
                 onclone: (clonedDoc) => {
                     const clonedElement = clonedDoc.getElementById('rack-report-container');
                     if (clonedElement) {
                         const allElements = clonedElement.querySelectorAll('*');
                         allElements.forEach(el => {
                             el.style.overflow = 'visible';
                             el.style.textOverflow = 'clip';
                             el.style.whiteSpace = 'normal';
                         });
                     }
                 }
            });
            
            const imgData = canvas.toDataURL('image/jpeg', 1.0);
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'p',
                unit: 'mm',
                format: 'a4'
            });
            
            const imgWidth = 210; 
            const pageHeight = 297; 
            const imgHeight = canvas.height * imgWidth / canvas.width;
            
            pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
            pdf.save(`Rack_Report_${new Date().toISOString().slice(0,10)}.pdf`);
            
        } catch(e) {
            console.error(e);
            alert("PDF 產生失敗");
        }
        setIsGenerating(false);
    };
    
    const goToReportMode = () => {
        setIsExportModalOpen(false);
        setViewMode('report');
    };
    
    const handlePrint = () => {
        setTimeout(() => {
            window.print();
        }, 100);
    };

    const handleImport = (e) => {
        const reader = new FileReader(); if (!e.target.files[0]) return;
        reader.readAsText(e.target.files[0], "UTF-8");
        reader.onload = evt => {
            try {
                const parsed = JSON.parse(evt.target.result);
                if (parsed.items) { 
                    setRackItems(parsed.items); setRackSize(parsed.size || 42); setTempRackSize(parsed.size || 42);
                    if(parsed.clientName) setClientName(parsed.clientName);
                } else if (Array.isArray(parsed)) setRackItems(parsed);
            } catch (err) { alert("無效的 JSON"); }
        }; e.target.value = null;
    };

    const visibleItems = useMemo(() => rackItems.filter(item => (item.uPos + item.height - 1) <= rackSize), [rackItems, rackSize]);
    const totalPower = useMemo(() => visibleItems.reduce((acc, item) => acc + (item.power || 0), 0), [visibleItems]);
    const totalU = useMemo(() => visibleItems.reduce((acc, item) => acc + item.height, 0), [visibleItems]);

    if (viewMode === 'report') {
        return <RackReport 
            rackItems={visibleItems} 
            rackSize={rackSize} 
            clientName={clientName} 
            onReturn={() => setViewMode('edit')} 
            onPrint={handlePrint}
            onSaveImage={handleSaveReportImage}
            onSavePDF={handleSaveReportPDF}
        />;
    }

    return (
        <div className="flex flex-col h-full bg-gray-950 overflow-hidden no-print" onDragEnd={() => setIsDragging(false)} onDrop={() => setIsDragging(false)}>
            {/* Top Bar */}
            <div className="bg-gray-900 border-b border-gray-800 p-2 flex justify-between items-center z-20 shrink-0 shadow-sm">
                <div className="flex items-center gap-2">
                    <button onClick={() => setIsSettingsModalOpen(true)} className="p-2 bg-gray-800 rounded text-gray-300 hover:text-white border border-gray-700 md:hidden"><Icon name="Settings" size={20} /></button>
                    <span className="font-bold text-blue-400 text-lg">Rack Sim</span>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setIsExportModalOpen(true)} className="p-2 bg-blue-700 rounded text-white shadow"><Icon name="Upload" size={20} /></button>
                    <label className="p-2 bg-gray-700 rounded text-white cursor-pointer border border-gray-600"><Icon name="Download" size={20} /><input type="file" accept=".json" onChange={handleImport} className="hidden" /></label>
                </div>
            </div>

            {/* Mobile Status Bar */}
            <div className="md:hidden bg-gray-800 border-b border-gray-700 px-4 py-2 flex justify-between items-center text-xs text-gray-300 shrink-0 z-10 shadow-sm">
                 <div className="flex gap-3">
                     <span><span className="text-yellow-500 font-bold">{totalPower}W</span> 功耗</span>
                     <span><span className="text-blue-400 font-bold">{visibleItems.length}</span> 設備</span>
                 </div>
                 <div><span className="text-gray-400">{totalU} / {rackSize} U</span></div>
            </div>

            {/* Main Area */}
            <div className="flex-1 flex md:flex-row flex-col overflow-hidden">
                <Sidebar 
                    isDragging={isDragging} onTrashDrop={handleTrashDrop} selectedTool={selectedTool} setSelectedTool={setSelectedTool}
                    rackSize={rackSize} tempRackSize={tempRackSize} setTempRackSize={setTempRackSize} handleRackSizeCommit={handleRackSizeCommit}
                    totalPower={totalPower} visibleItemsCount={visibleItems.length} totalU={totalU} clientName={clientName} setClientName={setClientName}
                />

                <main className="flex-1 bg-gray-950 overflow-auto rack-scroll p-4 flex justify-center relative">
                    {isDragging && (
                        <div className="absolute inset-0 bg-red-900/80 z-50 flex flex-col items-center justify-center text-red-100 border-4 border-red-500 border-dashed backdrop-blur-sm animate-fadeIn" onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }} onDrop={handleTrashDrop}>
                            <Icon name="Trash2" size={64} className="mb-4 animate-bounce" /><span className="font-bold text-2xl">拖曳至此刪除</span>
                        </div>
                    )}
                    
                    <div id="rack-capture-target" className="relative inline-block w-full max-w-[600px] bg-gray-950 flex flex-col items-center p-4">
                        <div className="w-full mb-6 flex flex-col items-start tech-bg p-4 rounded border border-gray-800">
                           <div className="bg-blue-800 text-white font-bold text-xl px-4 py-2 mb-3 rounded shadow-lg border-l-4 border-blue-500">機櫃配置規劃圖</div>
                           <div className="text-gray-300 text-sm font-mono space-y-1 w-full">
                               <div className="flex border-b border-gray-800 pb-1 mb-1"><span className="text-blue-400 w-16">客戶:</span><span className="font-bold text-white">{clientName || 'N/A'}</span></div>
                               <div className="flex border-b border-gray-800 pb-1 mb-1"><span className="text-blue-400 w-16">日期:</span><span>{new Date().toLocaleDateString()}</span></div>
                               <div className="flex"><span className="text-blue-400 w-16">規格:</span><span>{rackSize} U</span></div>
                           </div>
                        </div>

                        <div className="h-4 bg-gray-800 border border-gray-600 rounded-t-lg w-full mb-0.5 shadow-md"></div>
                        <RackPanel 
                            rackItems={rackItems} rackSize={rackSize} selectedTool={selectedTool}
                            onSlotClick={handleSlotClick} onDrop={handleItemDrop} onDragStart={handleItemDragStart}
                        />
                        <div className="h-8 bg-gray-800 border border-gray-600 rounded-b-lg w-full mt-0.5 flex justify-center items-center shadow-md">
                            <span className="text-xs text-gray-500 font-mono tracking-widest">RACK SIMULATOR</span>
                        </div>
                    </div>
                </main>
            </div>

            <div className="md:hidden bg-gray-900 border-t border-gray-800 z-30 shrink-0 safe-pb shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.3)]">
                <div className="flex overflow-x-auto p-2 gap-2 hide-scrollbar">
                    {DEVICE_TYPES.map(type => (
                        <div
                            key={type.id} draggable={true} onDragStart={(e) => handleToolDragStart(e, type)} onClick={() => setSelectedTool(type)}
                            className={`shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-lg border transition-all cursor-pointer active:scale-95 touch-none ${selectedTool.id === type.id ? 'bg-blue-900/50 border-blue-500 text-white ring-1 ring-blue-500' : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-750'}`}
                        >
                            <div className={`w-8 h-8 rounded mb-1 flex items-center justify-center ${type.color} text-white shadow`}><Icon name={type.icon} size={18} /></div>
                            <span className="text-[10px] font-medium truncate w-full text-center px-1">{type.name}</span>
                            <span className="text-[9px] opacity-60">{type.u}U {type.width === 'half' ? '½' : ''}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Modal isOpen={!!editingItem} onClose={() => setEditingItem(null)} title="編輯設備">
                {editingItem && (
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-3 bg-gray-700/50 rounded border border-gray-600">
                            <div className={`w-10 h-10 rounded flex items-center justify-center ${editingItem.color}`}><Icon name={editingItem.icon} size={20} /></div>
                            <div><div className="font-bold">{editingItem.name}</div><div className="text-xs text-gray-400">位置: U{editingItem.uPos} ({editingItem.side === 'left' ? '左' : editingItem.side === 'right' ? '右' : '全寬'})</div></div>
                        </div>
                        <input type="text" value={editNote} onChange={(e) => setEditNote(e.target.value)} placeholder="備註..." className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white focus:border-blue-500" />
                        <div className="flex gap-2">
                            <button onClick={saveEdit} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white py-3 rounded font-bold">儲存</button>
                            <button onClick={deleteItem} className="px-4 bg-red-900/50 hover:bg-red-800 text-red-200 border border-red-800 rounded"><Icon name="Trash2" /></button>
                        </div>
                    </div>
                )}
            </Modal>
            <Modal isOpen={isSettingsModalOpen} onClose={() => setIsSettingsModalOpen(false)} title="機櫃設定">
                <div className="space-y-4">
                    <div className="bg-gray-700/30 p-4 rounded border border-gray-700"><label className="block text-sm text-gray-300 mb-2">客戶名稱 / 專案代號</label><input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white" /></div>
                    <div className="bg-gray-700/30 p-4 rounded border border-gray-700"><label className="block text-sm text-gray-300 mb-2">機櫃高度 (U)</label><div className="flex gap-2 items-center"><input type="number" value={tempRackSize} onChange={(e) => setTempRackSize(e.target.value)} className="w-full bg-gray-900 border border-gray-600 rounded p-3 text-white text-lg font-bold" /></div></div>
                    <button onClick={handleRackSizeCommit} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded font-bold text-lg">套用設定</button>
                </div>
            </Modal>
            <Modal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} title="匯出選項">
                <div className="flex flex-col gap-3">
                    <button onClick={handleExportJSON} className="flex items-center gap-4 p-4 bg-gray-700 rounded border border-gray-600"><Icon name="FileJson" size={24} className="text-yellow-400"/><div className="text-left font-bold">JSON 設定檔</div></button>
                    <button onClick={goToReportMode} className="flex items-center gap-4 p-4 bg-gray-700 rounded border border-gray-600"><Icon name="FileText" size={24} className="text-blue-400"/><div className="text-left font-bold">報告模式 (預覽/匯出)</div></button>
                </div>
            </Modal>
            {isGenerating && <div className="loading-overlay"><div>處理中...</div></div>}
            
            <PrivacyBanner />
            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);