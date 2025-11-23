import React, { useState } from 'react';
import {
    Search,
    Bell,
    User,
    Menu,
    X,
    Home,
    TrendingUp,
    PlaySquare,
    Clock,
    ThumbsUp,
    Video,
    History,
    BookmarkPlus,
    Settings,
    HelpCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

function YouTubeHomePage() {
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Sample video data
    const videos = [
        {
            id: 1,
            thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=450&fit=crop',
            duration: '15:43',
            title: 'Complete Web Development Course 2024 - Build Real Projects',
            channel: 'Code Academy',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '1.2M',
            uploadTime: '2 days ago',
            verified: true
        },
        {
            id: 2,
            thumbnail: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=450&fit=crop',
            duration: '12:30',
            title: '10 Quick & Easy Recipes Perfect for Busy Weeknights',
            channel: 'Tasty Kitchen',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '850K',
            uploadTime: '1 week ago',
            verified: true
        },
        {
            id: 3,
            thumbnail: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=450&fit=crop',
            duration: '20:15',
            title: 'Full Body Workout - No Equipment Needed | Home Fitness',
            channel: 'Fit Life',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '2.3M',
            uploadTime: '3 days ago',
            verified: true
        },
        {
            id: 4,
            thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop',
            duration: '28:50',
            title: 'Amazing Travel Destinations You Must Visit in 2024',
            channel: 'Travel Vlog',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '450K',
            uploadTime: '5 days ago',
            verified: false
        },
        {
            id: 5,
            thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=450&fit=crop',
            duration: '18:22',
            title: 'Epic Gaming Moments 2024 - Best Highlights Compilation',
            channel: 'Game Zone',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '3.8M',
            uploadTime: '1 day ago',
            verified: true
        },
        {
            id: 6,
            thumbnail: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=450&fit=crop',
            duration: '1:23:45',
            title: 'Live Concert 2024 - Full Performance | Best Moments',
            channel: 'Music World',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '5.2M',
            uploadTime: '4 days ago',
            verified: true
        },
        {
            id: 7,
            thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=450&fit=crop',
            duration: '45:10',
            title: 'JavaScript Tutorial for Beginners - Learn JS in 1 Hour',
            channel: 'Dev Tutorials',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '920K',
            uploadTime: '1 week ago',
            verified: true
        },
        {
            id: 8,
            thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=450&fit=crop',
            duration: '14:55',
            title: 'Healthy Meal Prep Ideas for Weight Loss | Easy Guide',
            channel: 'Healthy Life',
            avatar: 'https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg',
            views: '1.5M',
            uploadTime: '2 weeks ago',
            verified: false
        },
    ];

    const categories = [
        'All', 'JavaScript', 'React', 'Web Development', 'Cooking', 'Fitness',
        'Travel', 'Gaming', 'Music', 'Education', 'Technology', 'Sports'
    ];

    const sidebarItems = [
        { icon: Home, label: 'Home', active: true },
        { icon: TrendingUp, label: 'Trending' },
        { icon: PlaySquare, label: 'Subscriptions' },
        { icon: Video, label: 'Library' },
        { icon: History, label: 'History' },
        { icon: Clock, label: 'Watch Later' },
        { icon: ThumbsUp, label: 'Liked Videos' },
        { icon: BookmarkPlus, label: 'Playlists' },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 h-16">
                <div className="flex items-center justify-between px-4 h-full">
                    {/* Left Section */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                        <div className="flex items-center gap-2">
                            <div className="bg-red-600 rounded p-1">
                                <Video className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold hidden sm:block">VideoTube</span>
                        </div>
                    </div>

                    {/* Center Search */}
                    <div className="flex-1 max-w-2xl mx-4">
                        <div className="flex items-center">
                            <div className="flex-1 flex items-center border border-gray-300 rounded-l-full overflow-hidden focus-within:border-blue-500">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full px-4 py-2 outline-none"
                                />
                            </div>
                            <button className="px-6 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-full hover:bg-gray-200 transition-colors">
                                <Search className="h-5 w-5 text-gray-600" />
                            </button>
                        </div>
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-2">
                        <button onClick={()=>logout()} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <Bell className="h-6 w-6" />
                        </button>
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors">
                            <User onClick={()=>console.log(user)} className="h-6 w-6 text-white" />
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex pt-16">
                {/* Sidebar */}
                <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-gray-200 overflow-y-auto transition-all duration-300 z-40 ${sidebarOpen ? 'w-64' : 'w-0 md:w-20'
                    }`}>
                    <div className="py-2">
                        {sidebarItems.map((item, index) => (
                            <button
                                key={index}
                                className={`w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-100 transition-colors ${item.active ? 'bg-gray-100' : ''
                                    } ${sidebarOpen ? '' : 'md:justify-center md:flex-col md:gap-1 md:px-2'}`}
                            >
                                <item.icon className={`h-6 w-6 ${item.active ? 'text-red-600' : 'text-gray-700'}`} />
                                <span className={`${sidebarOpen ? 'block' : 'hidden md:block md:text-xs'} ${item.active ? 'font-semibold' : ''
                                    }`}>
                                    {item.label}
                                </span>
                            </button>
                        ))}

                        <hr className="my-3 border-gray-200" />

                        <button className="w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-100 transition-colors">
                            <Settings className="h-6 w-6 text-gray-700" />
                            <span className={sidebarOpen ? 'block' : 'hidden md:block md:text-xs'}>Settings</span>
                        </button>
                        <button className="w-full flex items-center gap-4 px-6 py-3 hover:bg-gray-100 transition-colors">
                            <HelpCircle className="h-6 w-6 text-gray-700" />
                            <span className={sidebarOpen ? 'block' : 'hidden md:block md:text-xs'}>Help</span>
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'
                    }`}>
                    {/* Categories */}
                    <div className="sticky top-16 bg-white border-b border-gray-200 px-6 py-3 overflow-x-auto z-30">
                        <div className="flex gap-3 min-w-max">
                            {categories.map((category, index) => (
                                <button
                                    key={index}
                                    className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${index === 0
                                            ? 'bg-black text-white'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Video Grid */}
                    <div className="p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {videos.map((video) => (
                                <VideoCard key={video.id} video={video} />
                            ))}
                        </div>
                    </div>
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}

// Video Card Component
const VideoCard = ({ video }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Thumbnail */}
            <div className="relative mb-3 rounded-xl overflow-hidden bg-gray-200">
                <div className="aspect-video">
                    <img
                        src={video.thumbnail}
                        alt={video.title}
                        className={`w-full h-full object-cover transition-transform duration-300 ${isHovered ? 'scale-110' : 'scale-100'
                            }`}
                    />
                </div>
                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 bg-black/90 text-white text-xs font-bold px-2 py-1 rounded">
                    {video.duration}
                </div>
            </div>

            {/* Video Info */}
            <div className="flex gap-3">
                {/* Channel Avatar */}
                <div className="flex-shrink-0">
                    <img
                        src={video.avatar}
                        alt={video.channel}
                        className="w-9 h-9 rounded-full"
                    />
                </div>

                {/* Video Details */}
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm line-clamp-2 mb-1 text-gray-900 hover:text-gray-700">
                        {video.title}
                    </h3>
                    <div className="flex items-center gap-1 mb-1">
                        <p className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                            {video.channel}
                        </p>
                        {video.verified && (
                            <svg className="w-4 h-4 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2L9.19 8.63L2 9.24l5.46 4.73L5.82 21L12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2z" />
                            </svg>
                        )}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                        <span>{video.views} views</span>
                        <span className="mx-1">•</span>
                        <span>{video.uploadTime}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default YouTubeHomePage;