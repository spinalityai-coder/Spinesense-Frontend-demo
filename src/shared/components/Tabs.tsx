interface Tab {
    id: string;
    label: string;
    count?: number;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onChange: (tabId: string) => void;
    className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className = '' }: TabsProps) {
    return (
        <div className={`border-b border-gray-200 ${className}`}>
            <nav className="flex gap-6 -mb-px" role="tablist">
                {tabs.map((tab) => {
                    const isActive = tab.id === activeTab;

                    return (
                        <button
                            key={tab.id}
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onChange(tab.id)}
                            className={`
                relative py-3 text-sm font-medium transition-colors
                ${isActive
                                    ? 'text-teal-600'
                                    : 'text-gray-500 hover:text-gray-700'
                                }
              `}
                        >
                            <span className="flex items-center gap-2">
                                {tab.label}
                                {tab.count !== undefined && (
                                    <span className={`
                    px-2 py-0.5 rounded-full text-xs
                    ${isActive
                                            ? 'bg-teal-100 text-teal-700'
                                            : 'bg-gray-100 text-gray-600'
                                        }
                  `}>
                                        {tab.count}
                                    </span>
                                )}
                            </span>

                            {/* Active indicator */}
                            <span
                                className={`
                  absolute bottom-0 left-0 right-0 h-0.5 rounded-full transition-colors
                  ${isActive ? 'bg-teal-600' : 'bg-transparent'}
                `}
                            />
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}

export default Tabs;
