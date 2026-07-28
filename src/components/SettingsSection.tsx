import { ReactNode } from "react";

interface SettingsSectionProps {
    title: string;
    children: ReactNode;
}

export default function SettingsSection({ title, children }: SettingsSectionProps) {
    return (
        <>
            <h3 className="font-semibold text-primary uppercase tracking-widest text-sm px-4 pt-4">
                {title}
            </h3>
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/30 divide-y divide-outline-variant/20">
                {children}
            </div>
        </>
    );
}