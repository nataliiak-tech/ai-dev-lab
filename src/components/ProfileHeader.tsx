import Icon from "./Icon";

interface ProfileHeaderProps {
    name: string;
    email: string;
    photoUrl: string;
    onChangePhoto?: () => void;
}

export default function ProfileHeader({ name, email, photoUrl, onChangePhoto }: ProfileHeaderProps) {
    return (
        <section className="flex flex-col items-center mb-10">
            <div className="relative group">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white shadow-lg overflow-hidden bg-surface-variant">
                    <img className="w-full h-full object-cover" src={photoUrl} alt={name} />
                </div>
                <button
                    onClick={onChangePhoto}
                    className="absolute bottom-1 right-1 bg-secondary text-on-secondary p-2 rounded-full shadow-md hover:bg-primary transition-colors flex items-center justify-center"
                >
                    <Icon name="photo_camera" className="!text-xl" />
                </button>
            </div>
            <div className="mt-6 text-center">
                <h2 className="font-headline text-2xl md:text-4xl font-bold text-primary">{name}</h2>
                <p className="text-on-surface-variant">{email}</p>
            </div>
            <div className="mt-4">
                <button
                    onClick={onChangePhoto}
                    className="px-6 py-2 bg-secondary text-on-secondary rounded-full font-semibold hover:opacity-90 transition-all active:scale-95"
                >
                    Change Photo
                </button>
            </div>
        </section>
    );
}