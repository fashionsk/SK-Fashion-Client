import Link from "next/link";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { CONTACT } from "@/lib/contact";

export const metadata = {
    title: "যোগাযোগ | SK Fashion",
    description: "SK Fashion-এর ঠিকানা, ফোন, হোয়াটসঅ্যাপ ও ইমেইল।",
};

const whatsappHref = `${CONTACT.whatsapp}?text=${encodeURIComponent("আসসালামু আলাইকুম, SK Fashion-এর সাথে যোগাযোগ করতে চাই।")}`;

const cards = [
    {
        label: "ঠিকানা",
        value: CONTACT.address,
        href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`,
        external: true,
        icon: MapPin,
    },
    {
        label: "মোবাইল",
        value: CONTACT.phoneDisplay,
        href: `tel:${CONTACT.phoneE164}`,
        icon: PhoneCall,
    },
    {
        label: "হোয়াটসঅ্যাপ",
        value: CONTACT.phoneDisplay,
        href: whatsappHref,
        external: true,
        icon: FaWhatsapp,
    },
    {
        label: "ইমেইল",
        value: CONTACT.email,
        href: `mailto:${CONTACT.email}`,
        icon: Mail,
    },
];

export default function ContactPage() {
    return (
        <div className="w-full min-h-[70vh] bg-[#FAF8F5] text-[#2C2724] px-2 sm:px-3 md:px-4 py-8 sm:py-12">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-6 h-[1.5px] bg-[#9E7B66]" />
                        <span className="text-[11px] font-semibold tracking-[0.25em] text-[#9E7B66] uppercase">
                            Contact
                        </span>
                    </div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">যোগাযোগ</h1>
                    <p className="text-sm text-[#70645C] mt-2">
                        অর্ডার, সাইজ বা কালেকশন নিয়ে যেকোনো কথা বলতে নিচের নম্বরে কল বা হোয়াটসঅ্যাপ করুন।
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {cards.map((item) => {
                        const Icon = item.icon;
                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                                className="flex items-start gap-3 p-4 rounded-xl bg-white border border-[#E8E1D9] hover:border-[#9E7B66] transition-colors"
                            >
                                <span className="w-9 h-9 rounded-full bg-[#F3ECE4] text-[#9E7B66] flex items-center justify-center shrink-0">
                                    <Icon className="w-4 h-4" />
                                </span>
                                <span>
                                    <span className="block text-[11px] uppercase tracking-wider text-[#8C7A6B]">{item.label}</span>
                                    <span className="block text-sm font-semibold mt-0.5" dir={item.label === "ইমেইল" ? undefined : "ltr"}>
                                        {item.value}
                                    </span>
                                </span>
                            </a>
                        );
                    })}
                </div>

                <p className="text-xs text-[#8C7A6B] mt-6">
                    পণ্য দেখতে <Link href="/products" className="text-[#9E7B66] hover:underline">কালেকশন</Link> পেজে যান।
                </p>
            </div>
        </div>
    );
}
