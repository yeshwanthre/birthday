'use client';
import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Sarah Johnson",
      content: "Just finished my Computer Science project on machine learning algorithms! The Random Forest classifier achieved 94% accuracy on the test dataset. Happy to share my code and findings with anyone interested! 🚀",
      timestamp: "2 hours ago",
      likes: 24,
      comments: 8,
      avatar: "https://readdy.ai/api/search-image?query=professional%20female%20student%20portrait%20with%20friendly%20smile%2C%20clean%20background%2C%20modern%20lighting%2C%20university%20student%20appearance&width=100&height=100&seq=avatar1&orientation=squarish"
    },
    {
      id: 2,
      author: "Michael Chen",
      content: "Looking for study partners for Advanced Calculus! We're planning to meet every Tuesday and Thursday at the library. Anyone interested in forming a study group? Let's tackle those differential equations together! 📚",
      timestamp: "4 hours ago",
      likes: 18,
      comments: 12,
      avatar: "https://readdy.ai/api/search-image?query=young%20male%20student%20portrait%20with%20glasses%2C%20friendly%20expression%2C%20clean%20background%2C%20academic%20appearance&width=100&height=100&seq=avatar2&orientation=squarish"
    },
    {
      id: 3,
      author: "Emma Rodriguez",
      content: "Amazing guest lecture today on sustainable engineering! Professor Williams shared incredible insights about renewable energy systems. The future of clean technology looks so promising. Here are my key takeaways... ⚡",
      timestamp: "6 hours ago",
      likes: 31,
      comments: 15,
      avatar: "https://readdy.ai/api/search-image?query=hispanic%20female%20student%20portrait%20with%20curly%20hair%2C%20bright%20smile%2C%20clean%20background%2C%20modern%20university%20setting&width=100&height=100&seq=avatar3&orientation=squarish"
    }
  ]);

  const [newPost, setNewPost] = useState('');
  const [showPostForm, setShowPostForm] = useState(false);
  const heroRef = useRef(null);
  const postFormRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(heroRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );
  }, []);

  const handleSubmitPost = (e) => {
    e.preventDefault();
    if (newPost.trim()) {
      const post = {
        id: posts.length + 1,
        author: "You",
        content: newPost,
        timestamp: "just now",
        likes: 0,
        comments: 0,
        avatar: "https://readdy.ai/api/search-image?query=friendly%20student%20avatar%20portrait%2C%20clean%20background%2C%20modern%20appearance%2C%20positive%20expression&width=100&height=100&seq=avataruser&orientation=squarish"
      };
      setPosts([post, ...posts]);
      setNewPost('');
      setShowPostForm(false);

      gsap.fromTo('.new-post', 
        { opacity: 0, scale: 0.8, y: -20 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  };

  const toggleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  return (
    <section ref={heroRef} className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Let’s Develop
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              What’s Next
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Share knowledge, support each other, and shape the future of our company.
          </p>
          <button
            onClick={() => setShowPostForm(!showPostForm)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 whitespace-nowrap"
          >
            <i className="ri-add-line mr-2"></i>
            Create New Post
          </button>
        </div>

        {showPostForm && (
          <div ref={postFormRef} className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
            <form onSubmit={handleSubmitPost}>
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your thoughts, questions, or discoveries with the community..."
                className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                rows={4}
                maxLength={500}
              />
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-500">
                  {newPost.length}/500 characters
                </span>
                <div className="space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowPostForm(false)}
                    className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors whitespace-nowrap"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                  >
                    Post
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-6">
          {posts.map((post, index) => (
            <div
              key={post.id}
              className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 ${index === 0 && post.author === 'You' ? 'new-post' : ''}`}
            >
              <div className="flex items-start space-x-4">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="w-12 h-12 rounded-full object-cover object-top"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{post.author}</h3>
                    <span className="text-sm text-gray-500">{post.timestamp}</span>
                  </div>
                  <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

                  <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors group"
                    >
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-heart-line group-hover:ri-heart-fill"></i>
                      </div>
                      <span className="text-sm">{post.likes}</span>
                    </button>

                    <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-chat-3-line"></i>
                      </div>
                      <span className="text-sm">{post.comments}</span>
                    </button>

                    <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-share-line"></i>
                      </div>
                      <span className="text-sm">Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
