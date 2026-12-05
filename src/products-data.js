// =========================================================
//  CATALOGUE FASTA — tous les produits du site sont ici.
//  Pour ajouter un produit : copier un bloc { ... } dans PRODUCTS,
//  changer les informations, et mettre les photos dans
//  public/static/product-images/
// =========================================================

export const WHATSAPP = '213661774079';

export const CATEGORIES = [
    {
        id: 'peinture',
        name: 'Peinture & mastic',
        short: 'Boîtes, bidons et seaux en fer blanc pour peintures, enduits et mastics.',
        icon: 'fa-paint-roller',
        cover: './static/product-images/13502.png'
    },
    {
        id: 'menager',
        name: 'Plateaux ménagers',
        short: 'Plateaux métalliques pour un usage domestique.',
        icon: 'fa-utensils',
        cover: ''
    },
    {
        id: 'deco',
        name: 'Boîtes décoratives',
        short: 'Boîtes métalliques décoratives pour cadeaux, confiserie et rangement.',
        icon: 'fa-gift',
        cover: ''
    }
];

// Champs d'un produit :
//  id      : identifiant unique (lettres minuscules, chiffres, tirets)
//  cat     : 'peinture' | 'menager' | 'deco'
//  name    : nom affiché
//  short   : une phrase de description
//  images  : liste de photos (la première est la photo principale)
//  specs   : liste de [caractéristique, valeur]
//  added   : date d'ajout (AAAA-MM-JJ), sert pour "Nouveautés"
export const PRODUCTS = [
    {
        id: 'boite-mastic-108',
        cat: 'peinture',
        name: 'Boîte ronde pour mastic ø 108 mm',
        short: 'Boîte cylindrique en fer blanc pour mastic, hauteur fabriquée selon votre demande.',
        images: ['./static/product-images/13502.png', './static/product-images/boite-108-ouverte.webp', './static/product-images/boite-108-anneau.webp'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Diamètre', '108 mm'],
            ['Hauteur', 'Sur mesure, selon la demande'],
            ['Usage', 'Mastic']
        ],
        added: '2026-12-04'
    }
];
