
import React, { useState, useEffect } from 'react';
import { BookOpen, ArrowRight, Loader2, Calendar } from 'lucide-react';
import { BlogPost } from '../types';

export const Blog: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        // Fetching dummy data from JSONPlaceholder to simulate external API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=9');
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error('Error fetching blog posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="p-6 md:p-10 h-full overflow-y-auto animate-fadeIn">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-textMain mb-2 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-primary" />
            وبلاگ و مقالات
          </h2>
          <p className="text-textLight">جدیدترین مقالات آموزشی، ترندهای طراحی و اخبار دنیای گرافیک</p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10">
          {posts.map((post) => (
            <div 
              key={post.id} 
              className="bg-white rounded-2xl border border-borderLight overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group h-full"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden bg-gray-100 relative">
                <img 
                  src={`https://image.pollinations.ai/prompt/minimalist%20graphic%20design%20abstract%20art%20modern%20style%20pastel%20colors%20${post.id}?width=600&height=400&nologo=true`} 
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm text-textMain flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date().toLocaleDateString('fa-IR')}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="mb-2">
                   <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full font-bold">آموزشی</span>
                </div>
                <h3 className="text-lg font-bold text-textMain mb-3 line-clamp-2 capitalize group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-textLight leading-relaxed line-clamp-3 mb-4 flex-1">
                  {post.body}
                  ... لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است.
                </p>
                
                <div className="mt-auto pt-4 border-t border-borderLight flex items-center justify-between">
                  <span className="text-xs text-textLight">زمان مطالعه: ۵ دقیقه</span>
                  <button className="flex items-center gap-1 text-sm font-bold text-textMain hover:text-primary transition-all group/btn">
                    مطالعه بیشتر 
                    <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover/btn:-translate-x-1 rtl:group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {!loading && posts.length === 0 && (
          <div className="text-center py-20 text-textLight">
              <p>مقاله‌ای یافت نشد.</p>
          </div>
      )}
    </div>
  );
};
