
        const movieDB = [
            { id: 1, title: 'dune part 3', titleAr: 'دون الجزء الثالث', type: 'movie', genre: 'Sci-Fi', year: 2026,
                rating: 8.7, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852043/IMG-20260507-WA0015_x5wull.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852043/IMG-20260507-WA0015_x5wull.jpg', desc: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
                category: 'foreign', imdb: 8.7, episodes: null, servers: ['s1', 's2'], trailer: '#' },
            { id: 2, title: 'batman', titleAr: ' باتمان', type: 'movie', genre: 'Action', year: 2026,
                rating: 9.0, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/8de61d84f7aa4b8acc457da7eac4d170_ein4ud.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/8de61d84f7aa4b8acc457da7eac4d170_ein4ud.jpg', desc: 'When the menace known as the Joker wreaks havoc on Gotham, Batman must accept one of the greatest psychological tests.',
                category: 'dc', imdb: 9.0, episodes: null, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 3, title: 'deadpool & wolvrine', titleAr: 'ديدبول وولفرين ', type: 'movie', genre: 'Action',
                year: 2019, rating: 8.4, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852041/IMG-20260507-WA0016_f7l4an.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852041/IMG-20260507-WA0016_f7l4an.jpg',
                desc: 'After devastating events, the Avengers assemble once more to reverse Thanos\' actions.', category: 'marvel',
                imdb: 8.4, episodes: null, servers: ['s1', 's2'], trailer: '#' },
            { id: 4, title: 'elbershama', titleAr: 'البرشامه', type: 'movie', genre: 'Comedy', year: 2026, rating: 8.2,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852040/IMG-20260507-WA0058_xwst6h.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852040/IMG-20260507-WA0058_xwst6h.jpg', desc: '',
                category: 'arabic', imdb: 8.2, episodes: null, servers: ['s1'], trailer: '#' },
            { id: 5, title: 'the blue elephant 2', titleAr: 'الفيل الازرق2', type: 'series', genre: 'Drama', year: 2022, rating: 8.9,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852037/IMG-20260505-WA0087_vxycnd.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852037/IMG-20260505-WA0087_vxycnd.jpg', desc: '',
                category: 'arabic', imdb: 8.9, episodes: 30, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 6, title: 'wilad rezk 3', titleAr: 'ولاد رزق3', type: 'series', genre: 'Action', year: 2025, rating: 8.9,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852037/IMG-20260507-WA0074_avdshi.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852037/IMG-20260507-WA0074_avdshi.jpg', desc: '',
                category: 'arabic', imdb: 8.9, episodes: 30, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 7, title: 'elhawa soltan', titleAr: 'الهوى سلطان', type: 'series', genre: 'Drama', year: 2025, rating: 8.9,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852038/IMG-20260505-WA0089_uflobf.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852038/IMG-20260505-WA0089_uflobf.jpg', desc: '',
                category: 'arabic', imdb: 8.9, episodes: 30, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 8, title: 'beit elrubie', titleAr: 'بيت الروبى', type: 'series', genre: 'Drama', year: 2025, rating: 8.9,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852037/IMG-20260507-WA0072_giakpv.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852037/IMG-20260507-WA0072_giakpv.jpg', desc: '.',
                category: 'arabic', imdb: 8.9, episodes: 30, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 9, title: 'tag', titleAr: 'تاج', type: 'series', genre: 'Comedy', year: 2025, rating: 8.9,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852042/IMG-20260507-WA0053_gkmtkb.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852042/IMG-20260507-WA0053_gkmtkb.jpg', desc: '',
                category: 'arabic', imdb: 8.9, episodes: 30, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 10, title: 'helping rambo', titleAr: ' البحث عن منفذ لخروج السيد رامبو', type: 'series', genre: 'Drama', year: 2025, rating: 8.9,
                quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852039/IMG-20260507-WA0079_kduvns.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852039/IMG-20260507-WA0079_kduvns.jpg', desc: '',
                category: 'arabic', imdb: 8.9, episodes: 30, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 11, title: 'justice league', titleAr: 'فرقة العداله ', type: 'movie', genre: 'Action', year: 2023, rating: 8.5,
                quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/c94b5bf2432a1c9baf76c820d3b5073c_csxvqo.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/8de61d84f7aa4b8acc457da7eac4d170_ein4ud.jpg', desc: '',
                category: 'dc', imdb: 8.5, episodes: null, servers: ['s1', 's2'], trailer: '#' },
            { id: 12, title: 'Joker2', titleAr: '2الجوكر', type: 'movie', genre: 'Fentacy', year: 2024, rating: 8.5,
                quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852039/IMG-20260507-WA0013_tevjqu.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852039/IMG-20260507-WA0013_tevjqu.jpg', desc: '',
                category: 'dc', imdb: 8.5, episodes: null, servers: ['s1', 's2'], trailer: '#' },
            { id: 13, title: 'doctor strange', titleAr: 'دكتور غريب ', type: 'movie', genre: 'Action', year: 2023,
                rating: 8.3, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/89f17b5b2274c4059860d05c90682f3b_ze6uno.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/8de61d84f7aa4b8acc457da7eac4d170_ein4ud.jpg', desc: '',
                category: 'marvel', imdb: 8.3, episodes: null, servers: ['s1', 's2', 's3'], trailer: '#' },
            { id: 14, title: 'jujtsu kaisen', titleAr: 'جوجيتسو كايسن ', type: 'series', genre: 'Demons', year: 2019,
                rating: 8.8, quality: 'HD', lang: 'Japanese', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852045/IMG-20260507-WA0057_mtnhhf.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852045/IMG-20260507-WA0057_mtnhhf.jpg', desc: '',
                category: 'anime', imdb: 8.8, episodes: 44, servers: ['s1', 's2','s3'], trailer: '#' },
            { id: 15, title: 'Demon Slayer', titleAr: 'قاتل الشياطين', type: 'series', genre: 'DEmons', year: 2024,
                rating: 8.8, quality: 'HD', lang: 'Japanese', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852046/IMG-20260507-WA0056_rkjy5c.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852046/IMG-20260507-WA0056_rkjy5c.jpg', desc: '',
                category: 'anime', imdb: 8.8, episodes: 44, servers: ['s1', 's2','s3' ,'s4','s5'], trailer: '#' },
            { id: 16, title: 'vinland saga', titleAr: 'جزيرة المحاربين ', type: 'series', genre: 'Anime', year: 2019,
                rating: 8.8, quality: 'HD', lang: 'Japanese', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852047/IMG-20260507-WA0068_rqquhp.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852047/IMG-20260507-WA0068_rqquhp.jpg', desc: '',
                category: 'anime', imdb: 8.8, episodes: 44, servers: ['s1', 's2'], trailer: '#' },
            { id: 17, title: 'solo leveling', titleAr: ' سولو ليفلنج', type: 'series', genre: 'Demons', year: 2025,
                rating: 8.8, quality: 'HD', lang: 'Japanese', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852048/IMG-20260507-WA0085_flgwgq.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852048/IMG-20260507-WA0085_flgwgq.jpg', desc: '',
                category: 'anime', imdb: 8.8, episodes: 44, servers: ['s1', 's2'], trailer: '#' },
            { id: 18, title: 'Blue lock', titleAr: ' الفريق الازرق', type: 'series', genre: 'Anime', year: 2009,
                rating: 8.8, quality: 'HD', lang: 'Japanese', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852047/IMG-20260507-WA0082_ksnczz.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852047/IMG-20260507-WA0082_ksnczz.jpg', desc: '',
                category: 'anime', imdb: 8.8, episodes: 44, servers: ['s1', 's2'], trailer: '#' },
            { id: 19, title: 'Attack on Titan', titleAr: 'هجوم العمالقة', type: 'series', genre: 'Anime', year: 2013,
                rating: 9.1, quality: 'HD', lang: 'Japanese', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/1af2e4086982c7ee9cf3bbd11d4924c9_irw0tx.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868907/1af2e4086982c7ee9cf3bbd11d4924c9_irw0tx.jpg', desc: 'Humanity fights for survival against giant humanoid Titans.',
                category: 'anime', imdb: 9.1, episodes: 25, servers: ['s1', 's2', 's3', 's4'], trailer: '#' },
            { id: 20, title: 'Ertugrul', titleAr: 'قيامة أرطغرل', type: 'series', genre: 'Historical', year: 2014,
                rating: 8.0, quality: 'HD', lang: 'Turkish', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868908/860a001fe08c4b1c1a64d174f546da95_dfblsh.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868908/860a001fe08c4b1c1a64d174f546da95_dfblsh.jpg', desc: '',
                category: 'turkish', imdb: 8.0, episodes: 150, servers: ['s1', 's2'], trailer: '#' },
            { id: 21, title: 'cukur', titleAr: 'الحفره ', type: 'series', genre: 'Gangs', year: 2009,
                rating: 8.0, quality: 'HD', lang: 'Turkish', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868910/ecc2307bbf7f7964d4546fa38a0c7137_oz6hkf.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868910/ecc2307bbf7f7964d4546fa38a0c7137_oz6hkf.jpg', desc: '',
                category: 'turkish', imdb: 8.0, episodes: 150, servers: ['s1', 's2', 's3' ,'s4'], trailer: '#' },
            { id: 22, title: 'bab elhara', titleAr: 'باب الحارة ', type: 'series', genre: 'Drama', year: 2012,
                rating: 8.0, quality: 'HD', lang: 'Turkish', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852038/IMG-20260507-WA0067_w4rfav.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852038/IMG-20260507-WA0067_w4rfav.jpg', desc: '',
                category: 'turkish', imdb: 8.0, episodes: 150, servers: ['s1', 's2','s3','s4','s5','s6','s7','s8','s9','s10','s11','s12','s13','s14'], trailer: '#' },
            { id: 23, title: 'arus beirut', titleAr: 'عروس بيروت ', type: 'series', genre: 'Drama', year: 2013,
                rating: 8.0, quality: 'HD', lang: 'Turkish', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852042/IMG-20260507-WA0069_hny620.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778852042/IMG-20260507-WA0069_hny620.jpg', desc: '',
                category: 'turkish', imdb: 8.0, episodes: 150, servers: ['s1', 's2'], trailer: '#' },
            { id: 24, title: 'Stranger Things', titleAr: 'أشياء غريبة', type: 'series', genre: 'Sci-Fi', year: 2026,
                rating: 8.7, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868910/d91f6a141255292ef6b01aa5ad4a6c3b_lvxbzd.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868910/d91f6a141255292ef6b01aa5ad4a6c3b_lvxbzd.jpg', desc: '',
                category: 'netflix', imdb: 8.7, episodes: 34, servers: ['s1', 's2', 's3' ,'s4'], trailer: '#' },
            { id: 25, title: 'the boys s5', titleAr: 'ذا بويز ', type: 'series', genre: 'Sci-Fi', year: 2026,
                rating: 8.7, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868908/7af88dcabc0deb8e53f8bcf641b8ca9a_buwwqa.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868908/7af88dcabc0deb8e53f8bcf641b8ca9a_buwwqa.jpg', desc: '',
                category: 'netflix', imdb: 8.7, episodes: 34, servers: ['s1', 's2', 's3' , 's4' , '5'], trailer: '#' },
            { id: 26, title: 'Game of thrones', titleAr: 'صراع العروش ', type: 'series', genre: 'Sci-Fi', year: 2022,
                rating: 8.7, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868910/4b7c94a8c5e5b2fba410fdb013eb3ae9_pqiigb.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868910/4b7c94a8c5e5b2fba410fdb013eb3ae9_pqiigb.jpg', desc: '',
                category: 'netflix', imdb: 8.7, episodes: 34, servers: ['s1', 's2', 's3' , 's4' , 's5'], trailer: '#' },
            { id: 27, title: 'lord of the rings', titleAr: 'لورد الخواتم ', type: 'series', genre: 'Sci-Fi', year: 2025,
                rating: 8.7, quality: '4K', lang: 'Foreign', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/ad2a5f2b8595c94913cbceeaf39812ee_v1cfof.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/ad2a5f2b8595c94913cbceeaf39812ee_v1cfof.jpg', desc: '',
                category: 'netflix', imdb: 8.7, episodes: 34, servers: ['s1', 's2', ], trailer: '#' },
            { id: 28, title: 'elmadah', titleAr: '  المداح', type: 'series', genre: 'Drama', year: 2026,
                rating: 7.8, quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/62b2516a7a8700eacaeab5b329efde66_vec3ti.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/62b2516a7a8700eacaeab5b329efde66_vec3ti.jpg', desc: '',
                category: 'ramadan', imdb: 7.8, episodes: 30, servers: ['s1', 's2' , 's3' , 's4' , 's5'], trailer: '#' },
            { id: 29, title: 'ali klai', titleAr: 'على كلاى', type: 'series', genre: 'Drama', year: 2026,
                rating: 7.8, quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868912/865f5a420d7e617d8888e6bf8cd054e4_qrts3o.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868912/865f5a420d7e617d8888e6bf8cd054e4_qrts3o.jpg', desc: '',
                category: 'ramadan', imdb: 7.8, episodes: 30, servers: ['s1', ], trailer: '#' },
            { id: 30, title: 'darsh', titleAr: 'درش', type: 'series', genre: 'Drama', year: 2026,
                rating: 7.8, quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/images_13_lcagha.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/images_13_lcagha.jpg', desc: '',
                category: 'ramadan', imdb: 7.8, episodes: 30, servers: ['s1',], trailer: '#' },
            { id: 31, title: 'hea kimia', titleAr: 'هي كيميا', type: 'series', genre: 'Comedy', year: 2026,
                rating: 7.8, quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/images_14_efe1v8.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/images_14_efe1v8.jpg', desc: '',
                category: 'ramadan', imdb: 7.8, episodes: 30, servers: ['s1', 's2'], trailer: '#' },
            { id: 32, title: 'elnos', titleAr: ' النص ', type: 'series', genre: 'Comedy', year: 2026,
                rating: 7.8, quality: 'HD', lang: 'Arabic', poster: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/images_15_i2nso9.jpg',
                backdrop: 'https://res.cloudinary.com/dtxycks4m/image/upload/q_auto/f_auto/v1778868911/images_15_i2nso9.jpg', desc: '',
                category: 'ramadan', imdb: 7.8, episodes: 30, servers: ['s1', 's2'], trailer: '#' },

        ];

        let favorites = JSON.parse(localStorage.getItem('cineflix_favorites') || '[]');
        let watchHistory = JSON.parse(localStorage.getItem('cineflix_history') || '[]');
        let currentUser = JSON.parse(localStorage.getItem('cineflix_user') || 'null');
        let currentLanguage = localStorage.getItem('cineflix_lang') || 'en';
        let currentPage = 'home';
        let heroIndex = 0;
        let heroInterval;

        // ==================== INITIALIZATION ====================
        document.addEventListener('DOMContentLoaded', () => {
            applyLanguage();
            setTimeout(() => {
                document.getElementById('loading-screen').classList.add('hidden');
            }, 1500);
            navigateTo('home');
            startHeroSlider();
            updateFavCount();
            if (currentUser) updateUIForLogin();
            setupKeyboardShortcuts();
        });

        // ==================== NAVIGATION ====================
        function navigateTo(page) {
            currentPage = page;
            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            const activeLink = document.querySelector(`[data-page="${page}"]`);
            if (activeLink) activeLink.classList.add('active');
            document.getElementById('sidebar').classList.remove('mobile-open');
            const content = document.getElementById('page-content');
            switch (page) {
                case 'home':
                    content.innerHTML = renderHome();
                    break;
                case 'movies':
                    content.innerHTML = renderCategoryPage('Movies', movieDB.filter(m => m.type === 'movie'));
                    break;
                case 'series':
                    content.innerHTML = renderCategoryPage('Series', movieDB.filter(m => m.type === 'series'));
                    break;
                case 'anime':
                    content.innerHTML = renderCategoryPage('Anime', movieDB.filter(m => m.category === 'anime'));
                    break;
                case 'trending':
                    content.innerHTML = renderCategoryPage('Trending', [...movieDB].sort((a, b) => b.rating - a.rating));
                    break;
                case 'arabic':
                    content.innerHTML = renderCategoryPage('Arabic Movies & Series', movieDB.filter(m => m.category ===
                        'arabic'));
                    break;
                case 'foreign':
                    content.innerHTML = renderCategoryPage('Foreign Movies', movieDB.filter(m => m.lang === 'Foreign' && m
                        .type === 'movie'));
                    break;
                case 'turkish':
                    content.innerHTML = renderCategoryPage('Turkish Series', movieDB.filter(m => m.category === 'turkish'));
                    break;
                case 'ramadan':
                    content.innerHTML = renderCategoryPage('Ramadan Series', movieDB.filter(m => m.category === 'ramadan'));
                    break;
                case 'netflix':
                    content.innerHTML = renderCategoryPage('Netflix Originals', movieDB.filter(m => m.category === 'netflix'));
                    break;
                case 'marvel':
                    content.innerHTML = renderCategoryPage('Marvel', movieDB.filter(m => m.category === 'marvel'));
                    break;
                case 'dc':
                    content.innerHTML = renderCategoryPage('DC', movieDB.filter(m => m.category === 'dc'));
                    break;
                case 'favorites':
                    content.innerHTML = renderCategoryPage('My Favorites', movieDB.filter(m => favorites.includes(m.id)));
                    break;
                case 'continue':
                    content.innerHTML = renderCategoryPage('Continue Watching', movieDB.filter(m => watchHistory.includes(m
                        .id)));
                    break;
                case 'settings':
                    content.innerHTML = renderSettings();
                    break;
                case 'profile':
                    content.innerHTML = renderProfile();
                    break;
                default:
                    content.innerHTML = renderHome();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (page === 'home') startHeroSlider();
            else clearInterval(heroInterval);
        }

        // ==================== RENDER HOME ====================
        function renderHome() {
            const heroMovies = movieDB.filter(m => m.rating >= 8.5).slice(0, 4);
            const trending = [...movieDB].sort((a, b) => b.rating - a.rating).slice(0, 8);
            const arabic = movieDB.filter(m => m.category === 'arabic').slice(0, 6);
            const foreign = movieDB.filter(m => m.lang === 'Foreign' && m.type === 'movie').slice(0, 6);
            const anime = movieDB.filter(m => m.category === 'anime').slice(0, 6);
            const turkish = movieDB.filter(m => m.category === 'turkish').slice(0, 6);
            const netflix = movieDB.filter(m => m.category === 'netflix').slice(0, 6);
            const marvel = movieDB.filter(m => m.category === 'marvel').slice(0, 6);
            const dc = movieDB.filter(m => m.category === 'dc').slice(0, 6);
            const ramadan = movieDB.filter(m => m.category === 'ramadan').slice(0, 6);

            return `
            <div class="hero-slider" id="heroSlider">
              ${heroMovies.map((m,i) => `
                <div class="hero-slide ${i===0?'active':''}" style="background-image:url('${m.backdrop}');">
                  <div class="hero-info">
                    <span class="hero-tag">${m.quality} • ${m.type.toUpperCase()}</span>
                    <h1 class="hero-title">${currentLanguage==='ar'?m.titleAr:m.title}</h1>
                    <div class="hero-meta">
                      <span><span class="imdb-badge">IMDb ${m.imdb}</span></span>
                      <span><i class="fas fa-star" style="color:#f5c518;"></i> ${m.rating}</span>
                      <span>${m.year}</span>
                      <span>${m.genre}</span>
                    </div>
                    <p class="hero-desc">${m.desc}</p>
                    <div class="hero-btns">
                      <button class="btn btn-primary" onclick="openPlayer('${m.title}','${m.titleAr}')"><i class="fas fa-play"></i> ${currentLanguage==='ar'?'شاهد الآن':'Watch Now'}</button>
                      <button class="btn btn-glass" onclick="openDetails(${m.id})"><i class="fas fa-info-circle"></i> ${currentLanguage==='ar'?'تفاصيل':'Details'}</button>
                    </div>
                  </div>
                </div>
              `).join('')}
              <div class="hero-arrows">
                <button class="hero-arrow" onclick="prevHero()"><i class="fas fa-chevron-left"></i></button>
                <button class="hero-arrow" onclick="nextHero()"><i class="fas fa-chevron-right"></i></button>
              </div>
              <div class="hero-nav">${heroMovies.map((_,i)=>`<button class="hero-dot ${i===0?'active':''}" onclick="goHero(${i})"></button>`).join('')}</div>
            </div>
            ${renderSection('🔥 '+(currentLanguage==='ar'?'الأكثر رواجاً':'Trending Now'),trending,'trending','gold')}
            ${renderSection('🎬 '+(currentLanguage==='ar'?'أفلام عربية':'Arabic Movies'),arabic,'arabic','')}
            ${renderSection('🌍 '+(currentLanguage==='ar'?'أفلام أجنبية':'Foreign Movies'),foreign,'foreign','blue')}
            ${renderSection('🐉 '+(currentLanguage==='ar'?'أنمي':'Anime'),anime,'anime','purple')}
            ${renderSection('🇹🇷 '+(currentLanguage==='ar'?'مسلسلات تركية':'Turkish Series'),turkish,'turkish','')}
            ${renderSection('🔴 Netflix',netflix,'netflix','')}
            ${renderSection('🦸 Marvel',marvel,'marvel','')}
            ${renderSection('🦇 DC',dc,'dc','')}
            ${renderSection('🌙 '+(currentLanguage==='ar'?'مسلسلات رمضان':'Ramadan Series'),ramadan,'ramadan','')}
          `;
        }

        function renderSection(title, movies, cat, iconClass) {
            if (movies.length === 0) return '';
            return `
            <div class="section">
              <div class="section-header">
                <h2 class="section-title"><span class="icon ${iconClass}">${title.split(' ')[0]}</span> ${title.split(' ').slice(1).join(' ')}</h2>
                <button class="see-all" onclick="navigateTo('${cat}')">${currentLanguage==='ar'?'عرض الكل':'See All'} <i class="fas fa-arrow-right"></i></button>
              </div>
              <div class="movie-grid">${movies.map(m=>renderMovieCard(m)).join('')}</div>
            </div>`;
        }

        function renderCategoryPage(title, movies) {
            const allGenres = [...new Set(movieDB.map(m => m.genre))];
            const years = [...new Set(movieDB.map(m => m.year))].sort((a, b) => b - a);
            return `
            <h1 style="font-size:1.8rem;font-weight:800;margin-bottom:18px;">${title}</h1>
            <div class="filter-bar">
              <span style="color:#888;font-size:0.85rem;">${currentLanguage==='ar'?'تصفية:':'Filter:'}</span>
              <button class="filter-chip active" onclick="filterMovies('all',this)">${currentLanguage==='ar'?'الكل':'All'}</button>
              ${allGenres.map(g=>`<button class="filter-chip" onclick="filterMovies('${g}',this)">${g}</button>`).join('')}
              <select class="filter-select" onchange="filterByYear(this.value)" style="margin-left:auto;">
                <option value="">${currentLanguage==='ar'?'السنة':'Year'}</option>
                ${years.map(y=>`<option value="${y}">${y}</option>`).join('')}
              </select>
              <select class="filter-select" onchange="filterByQuality(this.value)">
                <option value="">${currentLanguage==='ar'?'الجودة':'Quality'}</option>
                <option value="4K">4K</option><option value="HD">HD</option>
              </select>
            </div>
            <div class="movie-grid" id="filteredGrid">${movies.map(m=>renderMovieCard(m)).join('')}</div>
            ${movies.length===0?`<p style="text-align:center;color:#888;padding:40px;">${currentLanguage==='ar'?'لا توجد نتائج':'No results found'}</p>`:''}
          `;
        }

        function renderMovieCard(m) {
            const isFav = favorites.includes(m.id);
            return `
            <div class="movie-card" data-genre="${m.genre}" data-year="${m.year}" data-quality="${m.quality}" data-id="${m.id}">
              <div class="movie-poster" onclick="openDetails(${m.id})">
                <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.style.display='none';this.parentElement.innerHTML='<div class=\\'placeholder-img\\'><i class=\\'fas fa-film\\'></i></div>';">
                <span class="movie-quality">${m.quality}</span>
                <span class="movie-rating-badge"><i class="fas fa-star"></i> ${m.rating}</span>
                <div class="movie-hover-overlay">
                  <button class="play-btn" onclick="event.stopPropagation();openPlayer('${m.title}','${m.titleAr}')"><i class="fas fa-play"></i></button>
                  <span style="color:#fff;font-size:0.75rem;">${currentLanguage==='ar'?'شاهد الآن':'Watch Now'}</span>
                </div>
              </div>
              <div class="movie-info">
                <div class="movie-title">${currentLanguage==='ar'?m.titleAr:m.title}</div>
                <div class="movie-sub">${m.year} • ${m.genre} ${m.episodes?'• '+m.episodes+' Ep':''}</div>
              </div>
              <button class="favorite-btn ${isFav?'active':''}" onclick="event.stopPropagation();toggleFavorite(${m.id},this)" title="Favorite">
                <i class="fas fa-heart"></i>
              </button>
            </div>`;
        }

        function renderSettings() {
            return `
            <h1 style="font-size:1.8rem;font-weight:800;margin-bottom:18px;">${currentLanguage==='ar'?'الإعدادات':'Settings'}</h1>
            <div style="background:var(--bg-card);padding:24px;border-radius:var(--radius-lg);max-width:500px;">
              <div style="margin-bottom:16px;"><strong>${currentLanguage==='ar'?'اللغة':'Language'}:</strong> ${currentLanguage==='ar'?'العربية':'English'}</div>
              <button class="btn btn-primary" onclick="toggleLanguage()">${currentLanguage==='ar'?'Switch to English':'التبديل للعربية'}</button>
              <div style="margin-top:16px;"><strong>${currentLanguage==='ar'?'الوضع الداكن':'Dark Mode'}:</strong> ${currentLanguage==='ar'?'مفعل تلقائياً':'Auto-enabled'}</div>
              <button class="btn btn-glass" style="margin-top:12px;" onclick="clearAllData()">${currentLanguage==='ar'?'مسح جميع البيانات':'Clear All Data'}</button>
            </div>`;
        }

        function renderProfile() {
            if (!currentUser) return `<div style="text-align:center;padding:60px;"><h2>${currentLanguage==='ar'?'يرجى تسجيل الدخول':'Please log in'}</h2><button class="btn btn-primary" onclick="openModal('loginModal')">${currentLanguage==='ar'?'تسجيل الدخول':'Login'}</button></div>`;
            return `
            <h1 style="font-size:1.8rem;font-weight:800;margin-bottom:18px;">${currentLanguage==='ar'?'الملف الشخصي':'My Profile'}</h1>
            <div style="background:var(--bg-card);padding:28px;border-radius:var(--radius-lg);max-width:500px;text-align:center;">
              <div style="width:80px;height:80px;border-radius:50%;background:var(--accent2);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:2rem;font-weight:800;color:#fff;">${currentUser.username.charAt(0).toUpperCase()}</div>
              <h2>${currentUser.username}</h2>
              <p style="color:#888;">${currentUser.email}</p>
              <p>${currentLanguage==='ar'?'المفضلة':'Favorites'}: ${favorites.length} ${currentLanguage==='ar'?'عنصر':'items'}</p>
              <button class="btn btn-primary" style="margin-top:12px;" onclick="handleLogout()">${currentLanguage==='ar'?'تسجيل الخروج':'Logout'}</button>
            </div>`;
        }

        // ==================== HERO SLIDER ====================
        function startHeroSlider() {
            clearInterval(heroInterval);
            heroInterval = setInterval(nextHero, 5000);
        }

        function nextHero() { changeHero(1); }

        function prevHero() { changeHero(-1); }

        function goHero(i) { changeHero(i - heroIndex); }

        function changeHero(delta) {
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('.hero-dot');
            if (slides.length === 0) return;
            slides[heroIndex]?.classList.remove('active');
            dots[heroIndex]?.classList.remove('active');
            heroIndex = (heroIndex + delta + slides.length) % slides.length;
            slides[heroIndex]?.classList.add('active');
            dots[heroIndex]?.classList.add('active');
            startHeroSlider();
        }

        // ==================== MODALS ====================
        function openModal(id) {
            document.getElementById(id).classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(id) {
            document.getElementById(id).classList.remove('open');
            document.body.style.overflow = '';
        }

        function openDetails(id) {
            const m = movieDB.find(x => x.id === id);
            if (!m) return;
            const isFav = favorites.includes(m.id);
            document.getElementById('detailsContent').innerHTML = `
            <button class="modal-close" onclick="closeModal('detailsModal')"><i class="fas fa-times"></i></button>
            <div class="detail-hero">
              <img class="detail-poster" src="${m.poster}" alt="${m.title}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22300%22><rect fill=%22%231a1a2e%22 width=%22200%22 height=%22300%22/><text fill=%22%23555%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-size=%2230%22>🎬</text></svg>';">
              <div class="detail-info">
                <h2>${currentLanguage==='ar'?m.titleAr:m.title}</h2>
                <div class="detail-meta">
                  <span><span class="imdb-badge" style="background:var(--gold);color:#000;padding:3px 8px;border-radius:4px;font-weight:800;">IMDb ${m.imdb}</span></span>
                  <span>⭐ ${m.rating}</span><span>${m.year}</span><span>${m.genre}</span><span>${m.quality}</span>
                  ${m.episodes?`<span>📺 ${m.episodes} Episodes</span>`:''}
                </div>
                <p class="detail-desc">${m.desc}</p>
                <div class="detail-actions">
                  <button class="btn btn-primary" onclick="openPlayer('${m.title}','${m.titleAr}')"><i class="fas fa-play"></i> ${currentLanguage==='ar'?'شاهد':'Watch'}</button>
                  <button class="btn btn-glass ${isFav?'active':''}" id="detailFavBtn" onclick="toggleFavorite(${m.id},this);this.classList.toggle('active');" style="${isFav?'background:rgba(229,9,20,0.3);border-color:#e50914;':''}">
                    <i class="fas fa-heart"></i> ${isFav?(currentLanguage==='ar'?'محفوظ':'Saved'):(currentLanguage==='ar'?'حفظ':'Save')}
                  </button>
                  <button class="btn btn-glass" onclick="showToast('${currentLanguage==='ar'?'تم التحميل':'Download started'}','success')"><i class="fas fa-download"></i></button>
                </div>
                <div><strong>${currentLanguage==='ar'?'السيرفرات':'Servers'}:</strong>
                  <div class="server-list">${m.servers.map((s,i)=>`<button class="server-btn ${i===0?'active':''}" onclick="openPlayer('${m.title}','${m.titleAr}')">Server ${i+1}</button>`).join('')}</div>
                </div>
              </div>
            </div>
            <div style="margin-top:20px;">
              <h4>⭐ ${currentLanguage==='ar'?'تقييمك':'Your Rating'}</h4>
              <div class="star-rating" onmouseleave="resetStars()">
                ${[1,2,3,4,5,6,7,8,9,10].map(n=>`<span class="star" data-star="${n}" onmouseover="hoverStars(${n})" onclick="rateMovie(${m.id},${n})">★</span>`).join('')}
              </div>
            </div>
            <div style="margin-top:16px;">
              <h4>💬 ${currentLanguage==='ar'?'التعليقات':'Comments'}</h4>
              <div class="comment-box">
                <input type="text" id="commentInput" placeholder="${currentLanguage==='ar'?'اكتب تعليقاً...':'Write a comment...'}">
                <button class="btn btn-primary btn-sm" onclick="addComment(${m.id})">${currentLanguage==='ar'?'نشر':'Post'}</button>
              </div>
              <div class="comments-list" id="commentsList${m.id}">
                <div class="comment-item"><strong>User123:</strong> ${currentLanguage==='ar'?'فيلم رائع!':'Amazing movie!'}</div>
              </div>
            </div>
          `;
            openModal('detailsModal');
        }

        function openPlayer(title, titleAr) {
            closeModal('detailsModal');
            document.getElementById('playerTitle').textContent = currentLanguage === 'ar' ? titleAr : title;
            document.getElementById('playerPlaceholder').style.display = 'flex';
            document.getElementById('videoPlayer').style.display = 'none';
            document.getElementById('videoPlayer').pause();
            openModal('playerModal');
            // Add to watch history
            const m = movieDB.find(x => x.title === title || x.titleAr === titleAr);
            if (m && !watchHistory.includes(m.id)) {
                watchHistory.push(m.id);
                localStorage.setItem('cineflix_history', JSON.stringify(watchHistory));
            }
            // Simulate loading video
            setTimeout(() => {
                document.getElementById('playerPlaceholder').style.display = 'none';
                document.getElementById('videoPlayer').style.display = 'block';
                document.getElementById('videoPlayer').setAttribute('poster',
                    'https://picsum.photos/seed/videoposter/800/450');
                // Using a sample video for demo
                document.getElementById('videoPlayer').querySelector('source').setAttribute('src',
                    'https://www.w3schools.com/html/mov_bbb.mp4');
                document.getElementById('videoPlayer').load();
                document.getElementById('videoPlayer').play().catch(() => {});
            }, 1200);
        }

        function stopVideo() {
            const v = document.getElementById('videoPlayer');
            v.pause();
            v.querySelector('source').setAttribute('src', '');
            v.style.display = 'none';
            document.getElementById('playerPlaceholder').style.display = 'flex';
        }

        function toggleFullscreen() {
            const v = document.getElementById('videoPlayer');
            if (v.requestFullscreen) v.requestFullscreen();
            else if (v.webkitRequestFullscreen) v.webkitRequestFullscreen();
        }

        // ==================== FAVORITES ====================
        function toggleFavorite(id, btn) {
            const idx = favorites.indexOf(id);
            if (idx > -1) {
                favorites.splice(idx, 1);
                if (btn) btn.classList.remove('active');
                showToast(currentLanguage === 'ar' ? 'تمت إزالة من المفضلة' : 'Removed from favorites', '');
            } else {
                favorites.push(id);
                if (btn) btn.classList.add('active');
                showToast(currentLanguage === 'ar' ? 'تمت إضافة للمفضلة ❤️' : 'Added to favorites ❤️', 'success');
            }
            localStorage.setItem('cineflix_favorites', JSON.stringify(favorites));
            updateFavCount();
        }

        function updateFavCount() {
            const badges = document.querySelectorAll('.nav-btn .badge');
            if (badges.length > 1) badges[1].textContent = favorites.length;
        }

        // ==================== RATING ====================
        function hoverStars(n) {
            document.querySelectorAll('.star-rating .star').forEach((s, i) => {
                s.classList.toggle('filled', i < n);
            });
        }

        function resetStars() {
            document.querySelectorAll('.star-rating .star').forEach(s => s.classList.remove('filled'));
        }

        function rateMovie(id, n) {
            document.querySelectorAll('.star-rating .star').forEach((s, i) => {
                s.classList.toggle('filled', i < n);
            });
            showToast(`⭐ Rated ${n}/10`, 'success');
            localStorage.setItem(`cineflix_rating_${id}`, n);
        }

        // ==================== COMMENTS ====================
        function addComment(movieId) {
            const input = document.getElementById('commentInput');
            if (!input || !input.value.trim()) return;
            const list = document.getElementById('commentsList' + movieId);
            if (list) {
                const div = document.createElement('div');
                div.className = 'comment-item';
                div.innerHTML = `<strong>${currentUser?currentUser.username:'You'}:</strong> ${input.value.trim()}`;
                list.appendChild(div);
                input.value = '';
                showToast(currentLanguage === 'ar' ? 'تم نشر التعليق' : 'Comment posted', 'success');
            }
        }

        // ==================== SEARCH & FILTER ====================
        function liveSearch(query) {
            if (query.length < 2) {
                if (currentPage === 'home') navigateTo('home');
                return;
            }
            const results = movieDB.filter(m =>
                m.title.toLowerCase().includes(query.toLowerCase()) ||
                m.titleAr.includes(query) ||
                m.genre.toLowerCase().includes(query.toLowerCase())
            );
            document.getElementById('page-content').innerHTML = renderCategoryPage(
                `${currentLanguage==='ar'?'نتائج البحث عن':'Search results for'} "${query}"`, results);
            clearInterval(heroInterval);
        }

        function filterMovies(genre, btn) {
            document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
            if (btn) btn.classList.add('active');
            const grid = document.getElementById('filteredGrid');
            if (!grid) return;
            const cards = grid.querySelectorAll('.movie-card');
            cards.forEach(card => {
                if (genre === 'all' || card.dataset.genre === genre) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        }

        function filterByYear(year) {
            const grid = document.getElementById('filteredGrid');
            if (!grid) return;
            const cards = grid.querySelectorAll('.movie-card');
            cards.forEach(card => {
                if (!year || card.dataset.year === year) card.style.display = '';
                else card.style.display = 'none';
            });
        }

        function filterByQuality(quality) {
            const grid = document.getElementById('filteredGrid');
            if (!grid) return;
            const cards = grid.querySelectorAll('.movie-card');
            cards.forEach(card => {
                if (!quality || card.dataset.quality === quality) card.style.display = '';
                else card.style.display = 'none';
            });
        }

        // ==================== AUTH ====================
        function handleLogin() {
            currentUser = { username: 'CineFan', email: 'user@cineflix.com' };
            localStorage.setItem('cineflix_user', JSON.stringify(currentUser));
            closeModal('loginModal');
            updateUIForLogin();
            showToast(currentLanguage === 'ar' ? 'مرحباً بعودتك! 🎉' : 'Welcome back! 🎉', 'success');
        }

        function handleSignup() {
            currentUser = { username: 'NewUser', email: 'new@cineflix.com' };
            localStorage.setItem('cineflix_user', JSON.stringify(currentUser));
            closeModal('signupModal');
            updateUIForLogin();
            showToast(currentLanguage === 'ar' ? 'تم إنشاء الحساب! 🎉' : 'Account created! 🎉', 'success');
        }

        function handleLogout() {
            currentUser = null;
            localStorage.removeItem('cineflix_user');
            document.getElementById('userBtn').style.display = '';
            document.getElementById('navAvatar').style.display = 'none';
            navigateTo('home');
            showToast(currentLanguage === 'ar' ? 'تم تسجيل الخروج' : 'Logged out', '');
        }

        function updateUIForLogin() {
            document.getElementById('userBtn').style.display = 'none';
            document.getElementById('navAvatar').style.display = 'block';
            document.getElementById('navAvatar').src =
                'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38"><circle cx="19" cy="19" r="19" fill="%236c3ce0"/><text x="50%25" y="55%25" text-anchor="middle" fill="white" font-size="16" font-weight="bold">' +
                (currentUser ? currentUser.username.charAt(0).toUpperCase() : 'U') + '</text></svg>';
        }

        function clearAllData() {
            localStorage.clear();
            favorites = [];
            watchHistory = [];
            currentUser = null;
            updateFavCount();
            document.getElementById('userBtn').style.display = '';
            document.getElementById('navAvatar').style.display = 'none';
            showToast('Data cleared', '');
            navigateTo('home');
        }

        // ==================== LANGUAGE ====================
        function toggleLanguage() {
            currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
            localStorage.setItem('cineflix_lang', currentLanguage);
            applyLanguage();
            navigateTo(currentPage);
        }

        function applyLanguage() {
            if (currentLanguage === 'ar') {
                document.body.classList.add('ar');
                document.body.dir = 'rtl';
                document.getElementById('langSwitch').textContent = 'EN';
            } else {
                document.body.classList.remove('ar');
                document.body.dir = 'ltr';
                document.getElementById('langSwitch').textContent = 'AR';
            }
        }

        // ==================== TOAST ====================
        function showToast(msg, type) {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.innerHTML = `${type==='success'?'✅':'ℹ️'} ${msg}`;
            container.appendChild(toast);
            setTimeout(() => { toast.style.opacity = '0';
                toast.style.transform = 'translateY(40px)';
                setTimeout(() => toast.remove(), 400); }, 2500);
        }

        // ==================== KEYBOARD SHORTCUTS ====================
        function setupKeyboardShortcuts() {
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
                    stopVideo();
                }
                if (e.ctrlKey && e.key === 'k') {
                    e.preventDefault();
                    document.getElementById('searchInput').focus();
                }
                if (e.key === 'f' && e.ctrlKey === false && document.activeElement === document.body) {
                    if (document.querySelector('.modal-overlay.open')) {
                        toggleFullscreen();
                    }
                }
            });
        }

        // ==================== SIDEBAR TOGGLE ====================
        document.getElementById('menuToggle').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('mobile-open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            const sidebar = document.getElementById('sidebar');
            const toggle = document.getElementById('menuToggle');
            if (window.innerWidth <= 1024 && sidebar.classList.contains('mobile-open') &&
                !sidebar.contains(e.target) && !toggle.contains(e.target)) {
                sidebar.classList.remove('mobile-open');
            }
        });

        // Close modals on overlay click
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(this.id);
                    if (this.id === 'playerModal') stopVideo();
                }
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 1024) {
                document.getElementById('sidebar').classList.remove('mobile-open');
            }
        });

        // Initial setup
        if (currentLanguage === 'ar') applyLanguage();
        if (currentUser) updateUIForLogin();
        updateFavCount();
