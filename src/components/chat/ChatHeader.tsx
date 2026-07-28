import Icon from "../Icon";

export default function ChatHeader() {
    return (
        <header className="fixed top-0 w-full z-50 bg-primary shadow-sm">
            <div className="h-16 flex items-center justify-between px-4 md:px-10 max-w-[1280px] mx-auto">
                <div className="flex items-center gap-4">
                    <button className="text-on-primary hover:opacity-90 transition-opacity active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded">
                        <Icon name="menu" />
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full border-2 border-on-primary/20 overflow-hidden bg-surface">
                            <img alt="AI Assistant" className="w-full h-full object-cover" src="https://i.pravatar.cc/100?img=12" />
                        </div>
                        <div>
                            <h1 className="font-headline text-xl font-bold text-on-primary leading-tight">Alex</h1>
                            <div className="flex items-center gap-1">
                                <span className="w-2 h-2 bg-green-400 rounded-full" />
                                <span className="text-[10px] font-semibold text-on-primary/70 uppercase tracking-wider">AI Guide</span>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="text-on-primary hover:opacity-90 transition-opacity active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white rounded">
                    <Icon name="mail" />
                </button>
            </div>
        </header>
    );
}