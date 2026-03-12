/**
 * Sœur OS - Premium Local Data Store
 * All data is baked-in to ensure 100% offline functionality & zero server costs.
 */

export interface Boutique {
  id: string;
  name: string;
  category: string;
  handle: string;
  location?: string;
}

export const ALGERIAN_SHOPS: Boutique[] = [
  { id: '1', name: 'Holy Apricity', handle: 'holy.apricity', category: 'Aesthetic' },
  { id: '2', name: 'Jawareb DZ', handle: 'jawareb.dz', category: 'Essentials' },
  { id: '3', name: 'Meerci 7', handle: 'meerci_7', category: 'Fashion' },
  { id: '4', name: 'Cadeau Feerique', handle: 'cadeau.feerique', category: 'Gifts' },
  { id: '5', name: 'Infinity Store', handle: 'infinity.storee.dz', category: 'Tech' },
  { id: '6', name: 'Fast Shop', handle: 'fast_.shop1', category: 'Trend' },
  { id: '7', name: 'Boutique Original', handle: 'boutique_original02', category: 'Classy' },
  { id: '8', name: 'Boutique Tendance', handle: 'boutique__tendance', category: 'Modern' },
  { id: '9', name: 'Chic Accessoires', handle: 'chic_accessoires', category: 'Jewelry' },
  { id: '10', name: 'Jolyvia Batna', handle: 'boutique_jolyvia_batna', category: 'Boutique' },
  { id: '11', name: 'Luvely Thrift', handle: 'luvely.thrift', category: 'Thrift' },
  { id: '12', name: 'Kira Found It', handle: 'Kira_found_it', category: 'Curated' },
  { id: '13', name: 'Roufy Shop', handle: 'roufy_shop', category: 'Streetwear' },
  { id: '14', name: 'Outfita Store', handle: 'outfita.store', category: 'Chic' },
  { id: '15', name: 'Thrifted Clothes', handle: 'thrifted.cloth3s', category: 'Vintage' },
  { id: '16', name: 'Shoes Space', handle: 'shoes.space.dz', category: 'Footwear' },
  { id: '17', name: 'HeShe DZ', handle: 'heshe.dz', category: 'Unisex' },
  { id: '18', name: 'Le Printemps BBA', handle: 'boutique_le_printemps_bba', category: 'Luxury', location: 'BBA' },
  { id: '19', name: 'Ziana Boutique', handle: 'ziana_boutique_bba', category: 'Modest', location: 'BBA' },
  { id: '20', name: 'M Boutique DZ', handle: '_m_boutique_dz', category: 'Minimalist' },
  { id: '21', name: 'The Gift Box', handle: 'the_gift_box_dz', category: 'Premium Gifts' }
];

export const NOOR_VAULT_DATA = {
  seerah: [
    { id: 's1', title: 'The Sealed Nectar (Ar-Raheeq Al-Makhtum)', lang: 'English', type: 'Book', source: 'https://sunnahonline.com/library/history-of-islam/311-ar-raheeq-al-makhtum-the-sealed-nectar' },
    { id: 's2', title: 'الرحيق المختوم', lang: 'Arabic', type: 'Book', source: 'https://waqfeya.net/book.php?bid=1034' },
    { id: 's3', title: 'Le Nectar Cacheté', lang: 'French', type: 'Book', source: 'https://www.muslimshop.fr/livres/prophete-et-compagnons/vie-du-prophete/le-nectar-cachete-ar-rahiq-al-makhtum-p-151.html' },
  ],
  hisnulMuslim: [
    { id: 'h1', title: 'Hisnul Muslim (Fortress of the Muslim)', lang: 'English', type: 'Adhkar', source: 'https://hisnmuslim.com/index.php?lang=en' },
    { id: 'h2', title: 'حصن المسلم', lang: 'Arabic', type: 'Adhkar', source: 'https://hisnmuslim.com/index.php?lang=ar' },
    { id: 'h3', title: 'La Citadelle du Musulman', lang: 'French', type: 'Adhkar', source: 'https://hisnmuslim.com/index.php?lang=fr' },
  ],
  ahadith: [
    { id: 'a1', title: 'Riyad as-Salihin', lang: 'English/Arabic', type: 'Collection', source: 'https://sunnah.com/riyadussalihin' },
    { id: 'a2', title: '40 Hadith Nawawi', lang: 'English/Arabic', type: 'Collection', source: 'https://sunnah.com/nawawi40' },
  ],
  womensFiqh: [
    { id: 'f1', title: 'فقه النساء (Women\'s Fiqh)', lang: 'Arabic', type: 'Rulings', source: 'https://al-maktaba.org/book/33534' },
    { id: 'f2', title: 'أحكام الطهارة (Purification Rulings)', lang: 'Arabic', type: 'Rulings', source: 'https://islamqa.info/ar/answers/12613' },
  ],
  audiobooks: [
    { id: 'au1', title: 'Life of the Prophet Muhammad (PBUH)', author: 'Various', type: 'Audiobook', source: 'https://muslimcentral.com/series/muhammad-hoblos-the-seerah/' },
    { id: 'au2', title: 'Stories of the Prophets', author: 'Ibn Kathir', type: 'Audiobook', source: 'https://muslimcentral.com/series/yasir-qadhi-stories-of-the-prophets/' },
  ]
};

export interface Movie {
  id: string;
  title: string;
  year: number;
  cover: string;
  trailerUrl: string;
}

export const ENTERTAINMENT_MOVIES: Movie[] = [
  { 
    id: 'm1', 
    title: 'Little Women', 
    year: 2019, 
    cover: 'https://m.media-amazon.com/images/M/MV5BY2QzYTQyYzItMzAwYi00YjZlLTgxMzItNzExNmYwMzllNzYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w'
  },
  { 
    id: 'm2', 
    title: 'Pride & Prejudice', 
    year: 2005, 
    cover: 'https://m.media-amazon.com/images/M/MV5BMTA1NDQxMzUxNjVeQTJeQWpwZ15BbWU3MDA5Mjk4MDk@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/1dYv5u6v55Y'
  },
  { 
    id: 'm3', 
    title: 'Spirited Away', 
    year: 2001, 
    cover: 'https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctZGTMNS00OTYzLWIyNzItZDBkOWYxNWNmY2MzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk'
  },
  { 
    id: 'm4', 
    title: 'Howl\'s Moving Castle', 
    year: 2004, 
    cover: 'https://m.media-amazon.com/images/M/MV5BNmM4YTFmMmItMGE3Yy00MmRkLTlmZGEtMzZlOTVlYmFlZTU2XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/iwROgK94weM'
  },
  { 
    id: 'm5', 
    title: 'Emma.', 
    year: 2020, 
    cover: 'https://m.media-amazon.com/images/M/MV5BMGUyM2ZiZmUtMWY0OC00NTQ4LThkNjUtNjY2NjkzMDJiMWMwXkEyXkFqcGdeQXVyMzY0MTE3NzU@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/qsXq6_7A3S8'
  },
  { 
    id: 'm6', 
    title: 'The Devil Wears Prada', 
    year: 2006, 
    cover: 'https://m.media-amazon.com/images/M/MV5BZjQ3ZTIzOTItMGNjNC00MWRmLWJlMGEtMjljZDIzZDAyZWZkXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/6ZOZwUQKu3E'
  },
  { 
    id: 'm7', 
    title: 'The Great Gatsby', 
    year: 2013, 
    cover: 'https://m.media-amazon.com/images/M/MV5BMTkxNTk1ODcxNl5BMl5BanBnXkFtZTcwMDI1OTMzOQ@@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/rLw360v4_78'
  },
  { 
    id: 'm8', 
    title: 'Marie Antoinette', 
    year: 2006, 
    cover: 'https://m.media-amazon.com/images/M/MV5BMTY0NTA2NjY5OV5BMl5BanBnXkFtZTcwNTA2ODA0MQ@@._V1_.jpg',
    trailerUrl: 'https://www.youtube.com/embed/1WjsqVwWyrI'
  },
  { id: 'm9', title: 'The Sound of Music', year: 1965, cover: 'https://m.media-amazon.com/images/M/MV5BODIxNjhkYjEtYzQ3Yy00YWJmLWEwY2QtYmY5ZmTNmY2MzXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/KuWsQSntjMI' },
  { id: 'm10', title: 'Breakfast at Tiffany\'s', year: 1961, cover: 'https://m.media-amazon.com/images/M/MV5BNDM2OTYyMzYtMWU0ZS00Y2VlLWExY2ItM2Y2NjgzMGExZDA3XkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/urV8MIcLv5E' },
  { id: 'm11', title: 'Roman Holiday', year: 1953, cover: 'https://m.media-amazon.com/images/M/MV5BMDA4YmU5MDItMDcyMS00MjE5LWEyN2EtMDY2MDk0ZDZlZDBlXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/9GzCG60Vlxw' },
  { id: 'm12', title: 'La La Land', year: 2016, cover: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/0pdqf4P9MB8' },
  { id: 'm13', title: 'The Age of Adaline', year: 2015, cover: 'https://m.media-amazon.com/images/M/MV5BMTY3Njg4MjYwN15BMl5BanBnXkFtZTgwNzY0NTI4NDE@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/7UzS89JLYpY' },
  { id: 'm14', title: 'About Time', year: 2013, cover: 'https://m.media-amazon.com/images/M/MV5BMTA1ODUzMDA3NzFeQTJeQWpwZ15BbWU3MDgxMTYxMjk@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/T7A810duHvw' },
  { id: 'm15', title: 'The Princess Diaries', year: 2001, cover: 'https://m.media-amazon.com/images/M/MV5BMjE0Nzc0NTA1NF5BMl5BanBnXkFtZTYwNDI1Nzg5._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/2S_A_Y6mNn8' },
  { id: 'm16', title: 'Enchanted', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMjE0Nzc0NTA1NF5BMl5BanBnXkFtZTYwNDI1Nzg5._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/yYMKX6S_8_Y' },
  { id: 'm17', title: 'Cinderella', year: 2015, cover: 'https://m.media-amazon.com/images/M/MV5BMjMxODYyODEzN15BMl5BanBnXkFtZTgwMDk4OTU0MzE@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/20DGwL61M4E' },
  { id: 'm18', title: 'Beauty and the Beast', year: 2017, cover: 'https://m.media-amazon.com/images/M/MV5BMTUwNjUxMTM4NV5BMl5BanBnXkFtZTgwODExMjQzMTE@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/e3Nl_TCQXuw' },
  { id: 'm19', title: 'The Holiday', year: 2006, cover: 'https://m.media-amazon.com/images/M/MV5BMTUwNjUxMTM4NV5BMl5BanBnXkFtZTgwODExMjQzMTE@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/BDi5zH78noY' },
  { id: 'm20', title: 'Notting Hill', year: 1999, cover: 'https://m.media-amazon.com/images/M/MV5BMTE5OTkwYzYtNDhlNC00MzljLTk1YWktY2UxNDM3N2M3YmY5XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/4RI0QvaGoiI' },
  { id: 'm21', title: 'The Parent Trap', year: 1998, cover: 'https://m.media-amazon.com/images/M/MV5BMTUwNjUxMTM4NV5BMl5BanBnXkFtZTgwODExMjQzMTE@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/PMAhVgy6S1E' },
  { id: 'm22', title: 'Matilda', year: 1996, cover: 'https://m.media-amazon.com/images/M/MV5BMTE5OTkwYzYtNDhlNC00MzljLTk1YWktY2UxNDM3N2M3YmY5XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/hUGHWje7liM' },
  { id: 'm23', title: 'The Secret Garden', year: 1993, cover: 'https://m.media-amazon.com/images/M/MV5BMjA1MTc1NTY5NF5BMl5BanBnXkFtZTcwNDAyOTU3Mw@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/I7S_B_v9v9v' },
  { id: 'm24', title: 'A Little Princess', year: 1995, cover: 'https://m.media-amazon.com/images/M/MV5BMjM3MzYzNDgzOV5BMl5BanBnXkFtZTcwNTA0OTU3Mw@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm25', title: 'The Chronicles of Narnia', year: 2005, cover: 'https://m.media-amazon.com/images/M/MV5BMTc0NTUwMTkwM15BMl5BanBnXkFtZTcwMjMwNTAzMw@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/lIQ0_v9v9v9' },
  { id: 'm26', title: 'Paddington', year: 2014, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/7bZFr2IA0Bo' },
  { id: 'm27', title: 'Paddington 2', year: 2017, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/52x5HJ9W8DM' },
  { id: 'm28', title: 'The Theory of Everything', year: 2014, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/Salz7uGp72c' },
  { id: 'm29', title: 'The Imitation Game', year: 2014, cover: 'https://m.media-amazon.com/images/M/MV5BOTgwMzFiMWYtZDhlNS00ODNkLWJiODAtZDVhMWgyNzE5ZjYyXkEyXkFqcGdeQXVyNzEzOTYxNTw@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/nuPZUUED5uk' },
  { id: 'm30', title: 'Hidden Figures', year: 2016, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/5wfrDhgUMGI' },
  { id: 'm31', title: 'The Help', year: 2011, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/WbuKgzgeUIU' },
  { id: 'm32', title: 'Green Book', year: 2018, cover: 'https://m.media-amazon.com/images/M/MV5BMjA1MTc1NTY5NF5BMl5BanBnXkFtZTcwNDAyOTU3Mw@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/QkZoJux8nNA' },
  { id: 'm33', title: 'The King\'s Speech', year: 2010, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/EcxBrTvLbBM' },
  { id: 'm34', title: 'The Artist', year: 2011, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/OK7pfLlsL4U' },
  { id: 'm35', title: 'Midnight in Paris', year: 2011, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/FAfR8omt-CY' },
  { id: 'm36', title: 'Amélie', year: 2001, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/HUECQu7Pz5g' },
  { id: 'm37', title: 'Chocolat', year: 2000, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/692hOJq1KJE' },
  { id: 'm38', title: 'The Hundred-Foot Journey', year: 2014, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/yEO1TWeM5oQ' },
  { id: 'm39', title: 'Julie & Julia', year: 2009, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/ozRK7VXQl-k' },
  { id: 'm40', title: 'Ratatouille', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/NgsQ8m9H8Lg' },
  { id: 'm41', title: 'Coco', year: 2017, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/xlnPHQ3TLX8' },
  { id: 'm42', title: 'Moana', year: 2016, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/LKFuXETZUsI' },
  { id: 'm43', title: 'Frozen', year: 2013, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/TbQm5doF_Uc' },
  { id: 'm44', title: 'Tangled', year: 2010, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/pyOyBVXqr9Q' },
  { id: 'm45', title: 'The Little Mermaid', year: 1989, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/ZGZX5-PAwR8' },
  { id: 'm46', title: 'Aladdin', year: 1992, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/eTjHiQKJUDY' },
  { id: 'm47', title: 'The Lion King', year: 1994, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/lFzVjeohZg0' },
  { id: 'm48', title: 'Mulan', year: 1998, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/MsAniqGowKE' },
  { id: 'm49', title: 'Anastasia', year: 1997, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/aeD6y56L9S8' },
  { id: 'm50', title: 'The Swan Princess', year: 1994, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm51', title: 'Ever After', year: 1998, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/d_Z_v9v9v9v' },
  { id: 'm52', title: 'Ella Enchanted', year: 2004, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm53', title: 'The Princess Bride', year: 1987, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/W9O3n9v9v9v' },
  { id: 'm54', title: 'Stardust', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm55', title: 'The Chronicles of Narnia: Prince Caspian', year: 2008, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm56', title: 'The Chronicles of Narnia: The Voyage of the Dawn Treader', year: 2010, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm57', title: 'Maleficent', year: 2014, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm58', title: 'Alice in Wonderland', year: 2010, cover: 'https://m.media-amazon.com/images/M/MV5BMTAwNjAyMTUyMzhFeQTJeQWpwZ15BbWU3MC0zMDIzNjAx._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/v96v9v9v9v9' },
  { id: 'm59', title: 'The Young Victoria', year: 2009, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm60', title: 'Atonement', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm61', title: 'Anna Karenina', year: 2012, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm62', title: 'The Danish Girl', year: 2015, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm63', title: 'Suffragette', year: 2015, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm64', title: 'Colette', year: 2018, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm65', title: 'Jackie', year: 2016, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm66', title: 'Spencer', year: 2021, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm67', title: 'The Favourite', year: 2018, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm68', title: 'Mary Queen of Scots', year: 2018, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm69', title: 'The Duchess', year: 2008, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm70', title: 'Becoming Jane', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm71', title: 'Shakespeare in Love', year: 1998, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm72', title: 'Sense and Sensibility', year: 1995, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm73', title: 'Mansfield Park', year: 1999, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm74', title: 'Northanger Abbey', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm75', title: 'Persuasion', year: 2007, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm76', title: 'Jane Eyre', year: 2011, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm77', title: 'Wuthering Heights', year: 2011, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm78', title: 'Far from the Madding Crowd', year: 2015, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm79', title: 'Tess of the D\'Urbervilles', year: 2008, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm80', title: 'Great Expectations', year: 2012, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm81', title: 'Oliver Twist', year: 2005, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm82', title: 'Les Misérables', year: 2012, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm83', title: 'The Phantom of the Opera', year: 2004, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm84', title: 'Moulin Rouge!', year: 2001, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm85', title: 'Chicago', year: 2002, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm86', title: 'Memoirs of a Geisha', year: 2005, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm87', title: 'Crouching Tiger, Hidden Dragon', year: 2000, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm88', title: 'House of Flying Daggers', year: 2004, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm89', title: 'Hero', year: 2002, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm90', title: 'The Last Emperor', year: 1987, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm91', title: 'Seven Years in Tibet', year: 1997, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm92', title: 'Out of Africa', year: 1985, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm93', title: 'The English Patient', year: 1996, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm94', title: 'Cold Mountain', year: 2003, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm95', title: 'Australia', year: 2008, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm96', title: 'Legends of the Fall', year: 1994, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm97', title: 'A River Runs Through It', year: 1992, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm98', title: 'Big Fish', year: 2003, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm99', title: 'The Curious Case of Benjamin Button', year: 2008, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm100', title: 'Forrest Gump', year: 1994, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm101', title: 'The Green Mile', year: 1999, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm102', title: 'The Shawshank Redemption', year: 1994, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm103', title: 'Schindler\'s List', year: 1993, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm104', title: 'Life is Beautiful', year: 1997, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm105', title: 'Cinema Paradiso', year: 1988, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm106', title: 'The Postman (Il Postino)', year: 1994, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm107', title: 'Under the Tuscan Sun', year: 2003, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
  { id: 'm108', title: 'A Good Year', year: 2006, cover: 'https://m.media-amazon.com/images/M/MV5BMTM5OTMyMjIxOV5BMl5BanBnXkFtZTcwNzU4MjIwNQ@@._V1_.jpg', trailerUrl: 'https://www.youtube.com/embed/tk7rBB7yK8w' },
];

export const COURSES_DATA = [
  { id: 'c1', title: 'English for Beginners', platform: 'Coursera', language: 'English' },
  { id: 'c2', title: 'Turkish Language Course', platform: 'Yunus Emre Enstitüsü', language: 'Turkish' },
  { id: 'c3', title: 'Italian for Beginners', platform: 'edX', language: 'Italian' },
  { id: 'c4', title: 'Advanced English Grammar', platform: 'FutureLearn', language: 'English' },
];

export const SEARCH_CATEGORIES = [
  { id: 'outfits', label: 'Outfit Inspo', icon: '👗', tags: ['University Look', 'Summer in Algiers', 'Wedding Guest', 'Abaya Style', 'Old Money', 'Streetwear'] },
  { id: 'gifts', label: 'Gift Ideas', icon: '🎁', tags: ['Birthday', 'Eid', 'Graduation', 'Self-care Boxes', 'Custom Jewelry', 'Perfume'] },
];

export const EMOTIONAL_INTEL_LIBRARY = [
  { 
    id: 'art1',
    category: 'Relationships',
    readTime: '3 min read',
    title: 'Managing Sister Conflict', 
    excerpt: 'How to use "I" statements in a shared apartment...', 
    content: '# Managing Conflict\n\nLiving in a shared space, especially with sisters, requires a high level of emotional intelligence. When tensions rise, try using "I" statements instead of "You" statements.\n\n**Example:**\nInstead of: "You always leave your clothes on the floor!"\nTry: "I feel overwhelmed when the common area is cluttered because it makes it hard for me to relax."\n\nThis shifts the focus from blame to your own feelings, making the other person less defensive.' 
  },
  { 
    id: 'art2',
    category: 'Wellness',
    readTime: '2 min read',
    title: 'The Science of Self-Care', 
    excerpt: 'Why your brain needs a skincare routine...', 
    content: '# Skincare & Psychology\n\nRoutine building is a form of cognitive stability. When you perform your skincare routine every night, you are signaling to your brain that it is time to wind down. This predictable sequence of actions reduces cortisol levels and prepares your nervous system for rest.\n\nIt\'s not just about the products; it\'s about the ritual of caring for yourself.' 
  },
  {
    id: 'art3',
    category: 'Boundaries',
    readTime: '4 min read',
    title: 'Setting Boundaries with Grace',
    excerpt: 'How to say no without feeling guilty...',
    content: '# Boundaries & Grace\n\nBoundaries are not walls; they are gates. Setting a boundary is an act of self-respect. You can say no with kindness and firmness.\n\n**Script:**\n"I would love to help you with that, but I’ve already committed my time to something else tonight. I hope you understand!"\n\nRemember, a "no" to someone else is often a "yes" to your own mental health.'
  },
  {
    id: 'art4',
    category: 'Communication',
    readTime: '5 min read',
    title: 'The Power of Active Listening',
    excerpt: 'Transform your relationships by truly hearing...',
    content: '# Active Listening\n\nMost people listen with the intent to reply, not to understand. Active listening involves giving your full attention, reflecting back what you heard, and asking clarifying questions.\n\n**Technique:**\n"So, what I’m hearing is that you felt unsupported during the meeting. Is that right?"\n\nThis validates the other person\'s experience and builds deep trust.'
  }
];
