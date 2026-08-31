import { useState } from 'react';
import { Star, CheckCircle2, ThumbsUp, UserCheck, Filter } from 'lucide-react';
import { REVIEWS } from '../data/productData';
import { ReviewItem } from '../types';

export function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(REVIEWS);
  const [filterMode, setFilterMode] = useState<'all' | 'verified' | 'fps'>('all');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});

  const handleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setReviewsList((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const isLiked = likedIds[id];
          return { ...r, likes: isLiked ? r.likes - 1 : r.likes + 1 };
        }
        return r;
      })
    );
  };

  const filteredReviews = reviewsList.filter((r) => {
    if (filterMode === 'verified') return r.verified;
    if (filterMode === 'fps') return r.gamePlayed.toLowerCase().includes('cs') || r.gamePlayed.toLowerCase().includes('valorant') || r.gamePlayed.toLowerCase().includes('warzone');
    return true;
  });

  return (
    <section id="reviews" className="py-24 bg-[#080808] relative border-t border-white/10 overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-1/2 right-0 pointer-events-none opacity-[0.03] select-none">
        <span className="text-[18rem] font-black italic uppercase text-white font-['Chakra_Petch'] leading-none">
          REVIEWS
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-[#ff0000] text-xs font-bold font-['Chakra_Petch'] uppercase tracking-[0.4em]">
            <div className="w-2 h-2 bg-[#ff0000] rotate-45" />
            <span>Avaliações Verificadas</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tighter text-white font-['Chakra_Petch']">
            QUEM USA <span className="text-transparent" style={{ WebkitTextStroke: '1.5px #ff0000' }}>DOMINA</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Mais de 1.480 gamers, streamers e pro players já elevaram sua performance com o Redragon H25 Pro.
          </p>
        </div>

        {/* Rating Scoreboard Banner */}
        <div className="bg-[#121212] border-l-4 border-[#ff0000] border-y border-r border-white/10 p-6 sm:p-10 mb-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Big Score */}
            <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8 space-y-2">
              <div className="text-6xl font-black text-white font-mono flex items-center justify-center md:justify-start gap-3">
                <span className="text-white">4.9</span>
                <span className="text-2xl text-gray-500 font-normal">/ 5.0</span>
              </div>
              <div className="flex justify-center md:justify-start text-[#ff0000] gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#ff0000]" />
                ))}
              </div>
              <p className="text-xs text-gray-400 font-mono">
                Baseado em <strong className="text-white">1.482 avaliações</strong> de compradores verificados
              </p>
            </div>

            {/* Satisfaction Bars */}
            <div className="md:col-span-8 space-y-3">
              <div className="flex items-center gap-3 text-xs">
                <span className="w-32 text-gray-300 font-mono uppercase tracking-wider shrink-0 text-[11px]">Palco Sonoro 7.1</span>
                <div className="flex-1 h-2 bg-black overflow-hidden border border-white/10">
                  <div className="h-full bg-[#ff0000] w-[99%]" />
                </div>
                <span className="font-mono font-bold text-white w-10 text-right">99%</span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="w-32 text-gray-300 font-mono uppercase tracking-wider shrink-0 text-[11px]">Conforto & Gel</span>
                <div className="flex-1 h-2 bg-black overflow-hidden border border-white/10">
                  <div className="h-full bg-[#ff0000] w-[98%]" />
                </div>
                <span className="font-mono font-bold text-white w-10 text-right">98%</span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="w-32 text-gray-300 font-mono uppercase tracking-wider shrink-0 text-[11px]">Microfone ClearVoice</span>
                <div className="flex-1 h-2 bg-black overflow-hidden border border-white/10">
                  <div className="h-full bg-[#ff0000] w-[97%]" />
                </div>
                <span className="font-mono font-bold text-white w-10 text-right">97%</span>
              </div>

              <div className="flex items-center gap-3 text-xs">
                <span className="w-32 text-gray-300 font-mono uppercase tracking-wider shrink-0 text-[11px]">Alumínio Aeroespacial</span>
                <div className="flex-1 h-2 bg-black overflow-hidden border border-white/10">
                  <div className="h-full bg-[#ff0000] w-[99%]" />
                </div>
                <span className="font-mono font-bold text-white w-10 text-right">99%</span>
              </div>
            </div>

          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#ff0000]" />
            <span className="text-xs text-gray-400 font-mono uppercase tracking-wider">Filtrar por:</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setFilterMode('all')}
              id="review-filter-all"
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider transition-all cursor-pointer font-['Chakra_Petch'] ${
                filterMode === 'all'
                  ? 'bg-[#ff0000] text-white'
                  : 'bg-black text-gray-400 border border-white/15 hover:border-white/40 hover:text-white'
              }`}
            >
              Todas (1.482)
            </button>
            <button
              onClick={() => setFilterMode('fps')}
              id="review-filter-fps"
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider transition-all cursor-pointer font-['Chakra_Petch'] ${
                filterMode === 'fps'
                  ? 'bg-[#ff0000] text-white'
                  : 'bg-black text-gray-400 border border-white/15 hover:border-white/40 hover:text-white'
              }`}
            >
              Jogadores de FPS
            </button>
            <button
              onClick={() => setFilterMode('verified')}
              id="review-filter-verified"
              className={`px-3.5 py-1.5 text-xs font-black uppercase italic tracking-wider transition-all cursor-pointer font-['Chakra_Petch'] ${
                filterMode === 'verified'
                  ? 'bg-[#ff0000] text-white'
                  : 'bg-black text-gray-400 border border-white/15 hover:border-white/40 hover:text-white'
              }`}
            >
              Compra Verificada
            </button>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#121212] border-l-2 border-[#ff0000] border-y border-r border-white/10 p-6 space-y-4 hover:border-white/30 transition-all flex flex-col justify-between shadow-xl"
            >
              <div className="space-y-3">
                {/* Header: Author + Verified */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.avatar}
                      alt={review.author}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 object-cover border border-[#ff0000]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black italic uppercase text-sm text-white font-['Chakra_Petch'] tracking-wide">{review.author}</span>
                        {review.verified && (
                          <span className="flex items-center gap-0.5 text-[9px] text-white font-mono uppercase tracking-wider bg-[#ff0000] px-1.5 py-0.5">
                            <CheckCircle2 className="w-3 h-3" />
                            Verificado
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-gray-400 font-mono">{review.role}</div>
                    </div>
                  </div>

                  <span className="text-xs text-gray-500 font-mono">{review.date}</span>
                </div>

                {/* Rating & Game info */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex text-[#ff0000]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#ff0000]" />
                    ))}
                  </div>

                  <span className="text-[10px] font-mono text-[#ff0000] bg-black px-2 py-0.5 border border-[#ff0000]/30 uppercase tracking-wider">
                    {review.gamePlayed}
                  </span>
                </div>

                {/* Review Content */}
                <div>
                  <h4 className="font-black italic uppercase text-sm text-white font-['Chakra_Petch'] tracking-wide">{review.title}</h4>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mt-2">
                    "{review.comment}"
                  </p>
                </div>
              </div>

              {/* Helpful count */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400 font-mono">
                <span className="text-[11px]">Esta avaliação foi útil?</span>
                <button
                  onClick={() => handleLike(review.id)}
                  id={`like-review-${review.id}`}
                  className={`flex items-center gap-1.5 px-3 py-1 transition-all cursor-pointer ${
                    likedIds[review.id]
                      ? 'bg-[#ff0000] text-white'
                      : 'bg-black border border-white/15 hover:border-white/40 text-gray-300'
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>ÚTIL ({review.likes})</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
