import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Share2, Image as ImageIcon, Send } from 'lucide-react';

const Community = () => {
    const [posts, setPosts] = useState([
        {
            id: 1,
            author: 'Ramesh Kumar',
            role: 'Expert Farmer',
            content: 'My tomato yield increased by 20% after using drip irrigation. Highly recommended for dry regions!',
            likes: 24,
            comments: 5,
            time: '2 hours ago',
            image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=500&q=80'
        },
        {
            id: 2,
            author: 'Suresh Reddy',
            role: 'Beginner',
            content: 'Facing pest issues in cotton crop. Any organic solutions?',
            likes: 8,
            comments: 12,
            time: '5 hours ago',
            image: null
        }
    ]);

    return (
        <div className="max-w-2xl mx-auto pb-24 space-y-8">
            <h2 className="text-3xl font-display font-bold text-[#382920] dark:text-[#F3F6F1] pt-6">Community Hub</h2>

            {/* Create Post */}
            <div className="glass-panel p-5 rounded-3xl">
                <div className="flex gap-4">
                    <div className="w-12 h-12 bg-[#382920] rounded-full flex items-center justify-center font-bold text-[#D38B28] text-lg shadow-md shrink-0">
                        Me
                    </div>
                    <div className="flex-1 space-y-3">
                        <textarea
                            placeholder="Share your experience or ask a question..."
                            className="w-full bg-[#FBF7F0] dark:bg-black/20 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-[#D38B28] text-[#382920] dark:text-white resize-none border border-[#A1B9CD]/20 placeholder-[#A1B9CD]"
                            rows="3"
                        ></textarea>
                        <div className="flex justify-between items-center">
                            <button className="p-2 text-[#A1B9CD] hover:text-[#D38B28] hover:bg-[#D38B28]/10 rounded-full transition-colors">
                                <ImageIcon size={22} />
                            </button>
                            <button className="flex items-center gap-2 px-6 py-2 bg-[#D38B28] text-white rounded-full hover:bg-[#B57522] transition-colors font-bold shadow-lg">
                                <Send size={16} /> Post
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feed */}
            <div className="space-y-6">
                {posts.map((post) => (
                    <div key={post.id} className="glass-panel p-0 rounded-3xl overflow-hidden hover:border-[#D38B28]/30 transition-colors">
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-[#D38B28]/10 rounded-full flex items-center justify-center font-bold text-[#D38B28] border border-[#D38B28]/20 text-lg">
                                    {post.author.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#382920] dark:text-[#F3F6F1] text-lg">{post.author}</h4>
                                    <p className="text-xs font-mono text-[#A1B9CD] uppercase tracking-wide">{post.role} • {post.time}</p>
                                </div>
                            </div>

                            <p className="text-[#382920]/90 dark:text-[#F3F6F1]/90 mb-4 leading-relaxed text-lg">{post.content}</p>

                            {post.image && (
                                <img src={post.image} alt="Post attachment" className="rounded-2xl w-full h-72 object-cover mb-4 shadow-md" />
                            )}
                        </div>

                        <div className="bg-[#382920]/5 dark:bg-black/20 px-6 py-4 flex items-center justify-between text-[#382920]/60 dark:text-[#A1B9CD] border-t border-[#A1B9CD]/10">
                            <button className="flex items-center gap-2 hover:text-[#D38B28] transition font-medium group">
                                <ThumbsUp size={20} className="group-hover:scale-110 transition-transform" /> <span>{post.likes} Likes</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-[#D38B28] transition font-medium group">
                                <MessageSquare size={20} className="group-hover:scale-110 transition-transform" /> <span>{post.comments} Comments</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-[#D38B28] transition font-medium group">
                                <Share2 size={20} className="group-hover:scale-110 transition-transform" /> <span>Share</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Community;
