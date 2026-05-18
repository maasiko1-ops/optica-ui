import Link from 'next/link';
import { MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';

export default function TopBar() {
  return (
    <div className="bg-[#134e59] text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 h-9 flex items-center justify-between">

        <button className="flex items-center gap-1.5 hover:text-[#7DC8E8] transition-colors">
          <MapPinIcon className="w-4 h-4" />
          <span>Москва</span>
        </button>

        <div className="flex items-center gap-6">
          <a href="tel:+74951234567" className="flex items-center gap-1.5 hover:text-[#7DC8E8] transition-colors">
            <PhoneIcon className="w-4 h-4" />
            <span>+7 (495) 123-45-67</span>
          </a>
          <Link
            href="/booking"
            className="bg-[#7DC8E8] text-[#134e59] font-semibold px-3 py-1 rounded hover:bg-white transition-colors"
          >
            Записаться к врачу
          </Link>
        </div>

      </div>
    </div>
  );
}
