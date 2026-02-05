import { Search } from 'lucide-react';

export default function TopBar() {
    return (
        <div className="w-full flex justify-end items-center px-12 py-8 bg-[#FFD646]">
            <div className="relative w-72">
                <input
                    type="text"
                    placeholder="Search"
                    className="w-full bg-white rounded-lg py-2 pl-4 pr-10 focus:outline-none shadow-sm text-gray-600"
                />
                <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
        </div>
    );
}
