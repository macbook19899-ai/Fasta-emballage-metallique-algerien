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
        cover: './static/product-images/rectogpt.png'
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
        id: 'boite-ronde-153',
        cat: 'peinture',
        name: 'Boîte ronde ø 153 mm',
        short: 'Boîte cylindrique en fer blanc, idéale pour mastics, enduits et peintures.',
        images: ['./static/product-images/sbigha-detay.png', './static/product-images/sbigha.png'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Diamètre', '153 mm'],
            ['Hauteur', '180 mm'],
            ['Type', 'Soudé'],
            ['Finition intérieure', 'Vernis ou nu'],
            ['Finition extérieure', 'Couché blanc ou nu + impression offset'],
            ['Homologation', 'UN II liquide'],
            ['Gerbable', 'Oui']
        ],
        added: '2025-08-01'
    },
    {
        id: 'bac-rectangulaire-255',
        cat: 'peinture',
        name: 'Bac rectangulaire 255 x 165',
        short: 'Seau rectangulaire avec poignée métallique, emboîtable et gerbable.',
        images: ['./static/product-images/rectogpt.png', './static/product-images/recomoy.png', './static/product-images/rectomini.png'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Dimensions', '255 x 165 x 230 mm'],
            ['Capacité commerciale', '6 L'],
            ['Capacité ISO', '8 L'],
            ['Type', 'Soudé'],
            ['Finition intérieure', 'Vernis alimentaire ou nu'],
            ['Finition extérieure', 'Couché blanc ou impression offset personnalisée'],
            ['Poignée', '1 poignée métallique'],
            ['Emboîtable', 'Oui'],
            ['Gerbable', 'Oui'],
            ['Conditionnement', '378 pcs / palette 800 x 1200']
        ],
        added: '2025-08-01'
    },
    {
        id: 'bidon-conique-20l',
        cat: 'peinture',
        name: 'Bidon conique 20 L, 1 jonc ø 292',
        short: 'Seau conique 20 litres, homologué UN, pour peintures et produits liquides.',
        images: ['./static/product-images/conique.png'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Format', '292 x 274 x 380 mm'],
            ['Capacité commerciale', '20 L'],
            ['Capacité ISO', '22 L'],
            ['Type', 'Soudé'],
            ['Finition intérieure', 'Vernis ou nu'],
            ['Finition extérieure', 'Couché blanc ou nu + impression offset'],
            ['Homologation', 'UN II liquide'],
            ['Poignée', 'Métallique'],
            ['Gerbable', 'Oui'],
            ['Conditionnement', '33 pcs / palette 800 x 1200 · 48 pcs / palette 1120 x 1420']
        ],
        added: '2025-08-01'
    },
    {
        id: 'bidon-rectangulaire-3l',
        cat: 'peinture',
        name: 'Bidon rectangulaire 3 L',
        short: 'Bidon rectangulaire avec poignée, hauteur sur mesure.',
        images: ['./static/product-images/Bidon-rectangulaire.png', './static/product-images/Bidon-rectangulaire-mesures.png'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Format', '125 x 190 mm x hauteur sur mesure'],
            ['Capacité commerciale', '3 L'],
            ['Capacité ISO', '3,3 L'],
            ['Type', 'Soudé'],
            ['Finition intérieure', 'Vernis ou nu'],
            ['Finition extérieure', 'Couché blanc ou nu + impression offset'],
            ['Poignée', 'Métallique'],
            ['Conditionnement', '352 pcs / palette 1000 x 1200']
        ],
        added: '2025-08-01'
    },
    {
        id: 'duliant-5l',
        cat: 'peinture',
        name: 'Bidon 5 L',
        short: 'Bidon rectangulaire 5 litres avec bouchon, pour diluants et solvants.',
        images: ['./static/product-images/dul2.png', './static/product-images/duliant.png'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Capacité commerciale', '5 L'],
            ['Type', 'Soudé'],
            ['Finition intérieure', 'Vernis ou nu'],
            ['Finition extérieure', 'Couché blanc ou nu + impression offset'],
            ['Homologation', 'UN II liquide'],
            ['Gerbable', 'Oui']
        ],
        added: '2025-08-01'
    },
    {
        id: 'canette-1l',
        cat: 'peinture',
        name: 'Canette 1 L',
        short: 'Canette ronde 1 litre avec bouchon.',
        images: ['./static/product-images/canette.png'],
        specs: [
            ['Matériau', 'Fer blanc'],
            ['Capacité commerciale', '1 L'],
            ['Type', 'Soudé'],
            ['Finition intérieure', 'Vernis ou nu'],
            ['Finition extérieure', 'Couché blanc ou nu + impression offset'],
            ['Homologation', 'UN II liquide'],
            ['Gerbable', 'Oui']
        ],
        added: '2025-08-01'
    }
];
