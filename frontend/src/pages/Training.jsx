import React, { useState } from 'react';
import { PlayCircle, BookOpen, Filter, Play } from 'lucide-react';

const Training = () => {
    const [activeTab, setActiveTab] = useState('videos');

    const videos = [
        { id: 1, title: 'Modern Drip Irrigation Techniques', duration: '15:20', thumbnail: 'https://images.unsplash.com/photo-1615811361269-669f43c3543b?auto=format&fit=crop&w=500&q=80', views: '1.2k' },
        { id: 2, title: 'Organic Pest Control Methods', duration: '10:45', thumbnail: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=500&q=80', views: '850' },
    ];

    const articles = [
        { id: 1, title: 'Guide to Soil Health Management', readTime: '5 min read', category: 'Soil Health' },
        { id: 2, title: 'Understanding Crop Insurance Policies', readTime: '8 min read', category: 'Finance' },
    ];

    return (
        <div className="max-w-4xl mx-auto pb-24 space-y-8 pt-6">
            <h2 className="text-4xl font-display font-bold text-[#382920] dark:text-[#F3F6F1]">Training <span className="text-[#D38B28]">Resources</span></h2>

            {/* Tabs */}
            <div className="flex p-1.5 bg-[#382920]/5 dark:bg-white/5 rounded-2xl backdrop-blur-sm border border-[#A1B9CD]/10">
                <button
                    onClick={() => setActiveTab('videos')}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'videos' ? 'bg-[#D38B28] text-white shadow-lg' : 'text-[#A1B9CD] hover:text-[#382920] dark:hover:text-white hover:bg-[#382920]/5'}`}
                >
                    Video Tutorials
                </button>
                <button
                    onClick={() => setActiveTab('articles')}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${activeTab === 'articles' ? 'bg-[#D38B28] text-white shadow-lg' : 'text-[#A1B9CD] hover:text-[#382920] dark:hover:text-white hover:bg-[#382920]/5'}`}
                >
                    Articles & Guides
                </button>
            </div>

            {/* Content */}
            <div className="space-y-6">
                {activeTab === 'videos' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {videos.map((video) => (
                            <div key={video.id} className="glass-panel p-0 rounded-3xl overflow-hidden group cursor-pointer hover:border-[#D38B28]/50 transition-colors">
                                <div className="relative aspect-video overflow-hidden">
                                    <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform shadow-2xl">
                                            <Play className="ml-1 text-white fill-current" size={32} />
                                        </div>
                                    </div>
                                    <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-lg border border-white/10">{video.duration}</span>
                                </div>
                                <div className="p-6">
                                    <h3 className="font-bold text-lg text-[#382920] dark:text-[#F3F6F1] mb-2 leading-snug group-hover:text-[#D38B28] transition-colors">{video.title}</h3>
                                    <p className="text-sm text-[#A1B9CD] font-medium">{video.views} farmers watched</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {articles.map((article) => (
                            <div key={article.id} className="glass-panel p-6 rounded-2xl flex items-center gap-6 cursor-pointer hover:bg-[#D38B28]/5 transition group">
                                <div className="w-16 h-16 bg-[#382920] dark:bg-white/10 rounded-2xl flex items-center justify-center text-[#D38B28] shadow-inner shrink-0 group-hover:scale-110 transition-transform">
                                    <BookOpen size={28} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-[#382920] dark:text-[#F3F6F1] mb-2 group-hover:text-[#D38B28] transition-colors">{article.title}</h3>
                                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#A1B9CD]">
                                        <span className="bg-[#A1B9CD]/10 px-2 py-1 rounded-md">{article.category}</span>
                                        <span>•</span>
                                        <span>{article.readTime}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Training;
