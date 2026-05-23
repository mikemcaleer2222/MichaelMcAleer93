function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
}

function IceCreamIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 11l5 9 5-9"/>
      <path d="M12 11V7"/>
      <circle cx="12" cy="5" r="3"/>
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 12 20 22 4 22 4 12"/>
      <rect x="2" y="7" width="20" height="5"/>
      <line x1="12" y1="22" x2="12" y2="7"/>
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}

const TABS = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'flavors', label: 'Flavors', Icon: IceCreamIcon },
  { id: 'rewards', label: 'Rewards', Icon: GiftIcon },
  { id: 'profile', label: 'Me', Icon: UserIcon },
];

export default function Nav({ activeTab, onChange, availableRewards }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-pink-100 z-20">
      <div className="max-w-lg mx-auto flex">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex-1 flex flex-col items-center pt-3 pb-4 gap-1 relative transition-colors ${
              activeTab === id ? 'text-pink-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Icon />
            <span className="text-[10px] font-semibold tracking-wide uppercase">{label}</span>
            {id === 'rewards' && availableRewards > 0 && (
              <span className="absolute top-2.5 left-[calc(50%+6px)] w-4 h-4 bg-pink-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                {availableRewards}
              </span>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
}
