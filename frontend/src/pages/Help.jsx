import React from 'react';
import { HelpCircle, Phone, Mail, MessageCircle } from 'lucide-react';

const Help = () => {
    const faqs = [
        { q: 'How do I change my language?', a: 'Go to Profile > Settings > Language to select your preferred language.' },
        { q: 'Is the soil test free?', a: 'The basic AI analysis is free. Detailed lab reports may have a nominal fee.' },
        { q: 'How to contact support?', a: 'You can call our toll-free number 1800-123-4567 or email support@smartfarmer.com.' },
    ];

    return (
        <div className="max-w-3xl mx-auto pb-24 space-y-8 pt-8 px-4">
            <h2 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1]">Help & <span className="text-[#D38B28]">Support</span></h2>

            {/* Contact Card - Luxurious Gradient */}
            <div className="glass-panel p-0 rounded-[2.5rem] overflow-hidden">
                <div className="bg-gradient-to-br from-[#382920] via-[#5D4037] to-[#D38B28] p-10 text-[#FBF7F0] relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10"><MessageCircle size={100} /></div>

                    <h3 className="text-3xl font-display font-bold mb-8 relative z-10">We're here to help!</h3>

                    <div className="space-y-6 relative z-10">
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors">
                                <Phone size={24} />
                            </div>
                            <div>
                                <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">Toll Free Number</p>
                                <p className="font-display font-bold text-2xl tracking-wide">1800-123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 hover:bg-white/20 transition-colors">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">Email Support</p>
                                <p className="font-display font-bold text-xl tracking-wide">support@agrios.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQs */}
            <div>
                <h3 className="text-xl font-bold text-[#382920] dark:text-[#F3F6F1] mb-6 flex items-center gap-3">
                    <div className="bg-[#D38B28]/10 text-[#D38B28] p-2 rounded-lg">
                        <HelpCircle size={24} />
                    </div>
                    Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="glass-panel p-6 rounded-2xl hover:border-[#D38B28]/30 transition-colors group">
                            <h4 className="font-bold text-[#382920] dark:text-[#F3F6F1] mb-3 text-lg group-hover:text-[#D38B28] transition-colors">{faq.q}</h4>
                            <p className="text-[#382920]/70 dark:text-[#A1B9CD] leading-relaxed">{faq.a}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="text-center text-[#A1B9CD] text-xs font-mono pt-12 opacity-60">
                <p>AgriOS v2.0 • Made with ❤️ for Farmers</p>
            </div>
        </div>
    );
};

export default Help;
