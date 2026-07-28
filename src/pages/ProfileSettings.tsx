import Header from "../components/Header.tsx";
import BottomNav from "../components/BottomNav.tsx";
import ProfileHeader from "../components/ProfileHeader.tsx";
import SettingsSection from "../components/SettingsSection.tsx";
import SettingsItem from "../components/SettingsItem.tsx";
import Icon from "../components/Icon.tsx";

const accountSettings = [
    {
        icon: "person",
        iconBg: "bg-primary-fixed",
        iconColor: "text-on-primary-fixed-variant",
        title: "Personal Information",
        subtitle: "Name, email, and phone",
    },
    {
        icon: "payments",
        iconBg: "bg-secondary-fixed",
        iconColor: "text-on-secondary-fixed-variant",
        title: "Payment Methods",
        subtitle: "Visa ending in •••• 4242",
    },
    {
        icon: "flight_takeoff",
        iconBg: "bg-tertiary-fixed",
        iconColor: "text-on-tertiary-fixed-variant",
        title: "Travel Preferences",
        subtitle: "Window seat, Vegetarian meals",
    },
];

const appConfig = [
    {
        icon: "shield",
        iconBg: "bg-error-container",
        iconColor: "text-on-error-container",
        title: "Security",
        subtitle: "2FA, Password change",
    },
    {
        icon: "notifications",
        iconBg: "bg-surface-container-high",
        iconColor: "text-on-surface-variant",
        title: "Notification Settings",
        subtitle: "Email, Push, and SMS",
    },
];

export default function ProfileSettings() {
    const handleItemClick = (title) => {
        // Тут пізніше буде навігація на конкретну підсторінку (роутінг)
        console.log(`Open: ${title}`);
    };

    // @ts-ignore
    return (
        <div className="bg-surface text-on-surface min-h-screen">
            <Header />

            <main className="pt-24 pb-24 px-4 md:px-10 max-w-[1280px] mx-auto">
                <ProfileHeader
                    name="Julian Henderson"
                    email="julian.h@findyourway.com"
                    photoUrl="https://i.pravatar.cc/300?img=13"
                    onChangePhoto={() => console.log("Change photo clicked")}
                />

                <section className="space-y-4 max-w-2xl mx-auto">
                    <SettingsSection title="Account Settings">
                        {accountSettings.map((item) => (
                            <SettingsItem key={item.title} {...item} onClick={() => handleItemClick(item.title)} />
                        ))}
                    </SettingsSection>

                    <SettingsSection title="App Configuration">
                        {appConfig.map((item) => (
                            <SettingsItem key={item.title} {...item} onClick={() => handleItemClick(item.title)} />
                        ))}
                    </SettingsSection>

                    <div className="pt-6 px-4">
                        <button className="w-full py-4 text-error font-semibold flex items-center justify-center gap-2 border border-error/20 rounded-xl hover:bg-error/5 transition-colors active:scale-[0.98]">
                            <Icon name="logout" />
                            Log Out
                        </button>
                    </div>
                </section>
            </main>

            <BottomNav activeTab="profile" onClick={(tab: any) => console.log(`Switch tab: ${tab}`)} />
        </div>
    );
}