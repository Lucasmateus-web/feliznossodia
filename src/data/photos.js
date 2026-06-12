// Troque, adicione ou remova fotos aqui. Os caminhos devem existir dentro de public/.
export const photos2024 = [
  "/fotos/2024/04c494d5484cfb03aea3699b21f620f3.jpg",
  "/fotos/2024/635c3dabe85fae4eab0c8ade0d0efe4b.jpg",
  "/fotos/2024/b2ec01cc7caa86965a5e8a1071a768e7a.jpg",
];

export const photos2026 = [
  "/fotos/2026/0fb819a4dc57442b55ff7bca7fef631d.jpg",
  "/fotos/2026/4df858dbd856356bef2848b0990d4e43.jpg",
  "/fotos/2026/a535589d725c124c43356e810c44b531.jpg"
];

export const carouselPhotos = [
  "/fotos/Carrossel/04c059fe7de8907b2502da27f5f00949.jpg",
  "/fotos/Carrossel/070a3aaadce13a829c3cc26306302985.jpg",
  "/fotos/Carrossel/07d43e8b321ccb19e5d160e8db6ad85f.jpg",
  "/fotos/Carrossel/07f1984c01c53461e88b3284724c1b5a.jpg",
  "/fotos/Carrossel/128b2f954a0d691316281d7907788302.jpg",
  "/fotos/Carrossel/295419fba8b34a20d1d282845e356c10.jpg",
  "/fotos/Carrossel/4b0a07b56f401ef873cdf86b2e7f64a0.jpg",
  "/fotos/Carrossel/656167f73b0e19e24dec39e1aa46cab4.jpg",
  "/fotos/Carrossel/b704d5afe6c35b330bd96bb7f1c0561a.jpg",
  "/fotos/Carrossel/f0ea296b2e165d3d1dc7622d4fadb46e.jpg"
];

export const nosPhotos = [
  "/fotos/Nos/19275264b73843942f8acc13fe51b15e.jpg",
  "/fotos/Nos/1a20457a385de3baa355c20ee8b19d13.jpg",
  "/fotos/Nos/448b73b829c163a7a5b02367ee98e1fb.jpg",
  "/fotos/Nos/61302d45d0e8d5e678e8735a06456aa8.jpg",
  "/fotos/Nos/7ef3ad1d9cb1a2741a301a0bbec7c8c8.jpg",
  "/fotos/Nos/a17340296d1ba9de4f0dbee3f4201a70.jpg"
];

export const lisboaPhotos = [
  "/fotos/Lisboa/dc8ecb46c7582a1ec8928bbd924c5d3d.jpg",
  "/fotos/Lisboa/f075e44ec094dee1fd6a467522b2049c.jpg",
  "/fotos/Lisboa/e7bc69bee03e48076950d90caa9650a3.jpg"
];

export const allPhotos = [
  ...photos2024,
  ...photos2026
];

export const colorHeroPhotos = [
  photos2026[0],
  photos2026[1],
  photos2026[2],
  photos2024[0],
  photos2024[1],
  photos2024[2],
].filter(Boolean);

export const display2026 = photos2026.length ? photos2026 : photos2024;
export const galleryPhotos = nosPhotos.length ? nosPhotos : allPhotos;
