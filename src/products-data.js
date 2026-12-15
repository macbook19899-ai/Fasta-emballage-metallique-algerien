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
//  Champs facultatifs (fiche technique) :
//  fermetures : [{ name, image }] -> section "Fermetures disponibles"
//  famille    : même valeur pour les formats d'une même gamme -> "Choisir un autre format"
//  plan       : image du plan coté -> section "Plan technique"
//  fiche      : lien vers un PDF -> bouton "Fiche technique (PDF)"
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
        famille: 'boite-ronde',
        added: '2026-12-04'
    },
    {
        id: 'boite-diluant-1l',
        cat: 'peinture',
        name: 'Boîte diluant 1 L',
        short: 'Boîte cylindrique en fer blanc pour diluant, avec bouchon verseur en plastique. Hauteur fabriquée selon votre demande.',
        images: ['./static/product-images/diluant-1l.webp', './static/product-images/diluant-1l-bouchon.webp', './static/product-images/bouchon-verseur.webp'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Capacité', '1 L'],
            ['Diamètre', '84 mm'],
            ['Hauteur', 'Sur mesure, selon la demande'],
            ['Fermeture', 'Bouchon verseur en plastique'],
            ['Usage', 'Diluant']
        ],
        fermetures: [
            { name: 'Bouchon verseur en plastique', image: './static/product-images/bouchon-verseur.webp' }
        ],
        added: '2026-12-05'
    },
    {
        id: 'boite-3kg-153',
        cat: 'peinture',
        name: 'Boîte ronde 3 kg ø 153 mm',
        short: 'Boîte cylindrique en fer blanc avec couvercle, pour mastic, enduit et peinture. Hauteur modifiable selon votre demande.',
        images: ['./static/product-images/boite-3kg-153.webp', './static/product-images/boite-3kg-153-ouverte.webp', './static/product-images/couvercle-153.webp'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Capacité', '3 kg'],
            ['Diamètre', '153 mm'],
            ['Hauteur', '185 mm (modifiable selon la demande)'],
            ['Fermeture', 'Couvercle métallique'],
            ['Usage', 'Mastic, enduit, peinture']
        ],
        fermetures: [
            { name: 'Couvercle métallique ø 153 mm', image: './static/product-images/couvercle-153.webp' }
        ],
        famille: 'boite-ronde',
        added: '2026-12-07'
    },
    {
        id: 'seau-20kg',
        cat: 'peinture',
        name: 'Seau métallique 20 kg',
        short: 'Seau conique soudé en fer blanc, emboîtable, avec anse métallique, pour peinture, enduit et mastic. Hauteur modifiable selon votre demande.',
        images: ['./static/product-images/seau-20kg.webp', './static/product-images/seau-20kg-couvercle.webp', './static/product-images/seau-20kg-cerceau.webp'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Forme', 'Conique'],
            ['Type', 'Soudé'],
            ['Capacité', '15 à 20 kg'],
            ['Diamètre du fond', '275 mm'],
            ['Hauteur', '350 mm (modifiable selon la demande)'],
            ['Finition intérieure', 'Nu ou verni'],
            ['Finition extérieure', 'Blanc'],
            ['Emboîtable', 'Oui'],
            ['Anse', 'Métallique avec poignée'],
            ['Fermeture', 'Couvercle à griffes ou cerclage à levier'],
            ['Conditionnement', '276 pièces par palette'],
            ['Usage', 'Peinture, enduit, mastic']
        ],
        fermetures: [
            { name: 'Couvercle à griffes', image: './static/product-images/seau-20kg-couvercle.webp' },
            { name: 'Couvercle avec cerclage à levier', image: './static/product-images/seau-20kg-cerceau.webp' }
        ],
        added: '2026-12-10'
    }
];
