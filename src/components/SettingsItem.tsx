import Icon from "./Icon";

interface SettingsItemProps {
    icon: string;
    iconBg: string;
    iconColor: string;
    title: string;
    subtitle: string;
    onClick?: () => void;
}

export default function SettingsItem({ icon, iconBg, iconColor, title, subtitle, onClick }: SettingsItemProps) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors group"
        >
            <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center`}>
                    <Icon name={icon} />
                </div>
                <div className="text-left">
                    <p className="font-medium text-on-surface">{title}</p>
                    <p className="text-xs text-on-surface-variant">{subtitle}</p>
                </div>
            </div>
            <Icon name="chevron_right" className="text-outline group-hover:text-primary transition-colors" />
        </button>
    );
}