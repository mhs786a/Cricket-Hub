import React from 'react';

const GalleryPage = ({ theme, galleryData }) => {
  return (
    <div className={`min-h-screen pt-20 ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      {/* Page Hero */}
      <section className="bg-green-700 text-white py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Cricket Gallery</h1>
        <p className="text-xl">Relive the best cricketing moments.</p>
      </section>

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryData.map((item, idx) => (
            <div 
              key={idx} 
              className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-2 cursor-pointer`}
            >
              {/* Image Placeholder */}
              <div className="h-56 bg-gradient-to-br from-green-400 via-green-500 to-green-600 flex items-center justify-center relative overflow-hidden group">
                <span className="text-white text-7xl z-10">🏏</span>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition"></div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-green-700 mb-2">{item.title}</h3>
                <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}>
                  {item.description}
                </p>
                
                {/* Tags if available */}
                {item.tags && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tags.map((tag, tidx) => (
                      <span 
                        key={tidx}
                        className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;