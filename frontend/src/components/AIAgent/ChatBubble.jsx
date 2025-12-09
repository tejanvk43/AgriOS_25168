import React from 'react';
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ChatBubble = ({ message, sender }) => {
    const isBot = sender === 'ai';

    return (
        <div className={`flex w-full mb-4 ${isBot ? 'justify-start' : 'justify-end'}`}>
            <div className={`flex max-w-[85%] ${isBot ? 'flex-row' : 'flex-row-reverse'} gap-2`}>
                {/* Avatar */}
                <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center shrink-0
                    ${isBot ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}
                `}>
                    {isBot ? <Bot size={18} /> : <User size={18} />}
                </div>

                {/* Message Body */}
                <div className={`
                    p-3 rounded-2xl text-sm leading-relaxed shadow-sm
                    ${isBot
                        ? 'bg-white dark:bg-gray-800 rounded-tl-none border border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-100'
                        : 'bg-green-600 text-white rounded-tr-none'}
                `}>
                    {isBot ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none">
                            <ReactMarkdown>{message}</ReactMarkdown>
                        </div>
                    ) : (
                        <p>{message}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChatBubble;
