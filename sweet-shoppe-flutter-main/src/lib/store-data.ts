import p1 from "@/assets/product-1.jpg";
import p5 from "@/assets/protein-anoutha.jpg";
import p6 from "@/assets/creme-lignes.jpg";
import p7 from "@/assets/tasaba.jpg";
import { wilayasData } from "@/lib/dz-locations";

// ⚠️ ضع هنا رقم واتساب صاحب المتجر بالصيغة الدولية بدون +
export const OWNER_WHATSAPP = "213669430364";

// ضع رابط صفحة الفيسبوك هنا (مثلاً: https://www.facebook.com/votrepage)
export const FACEBOOK_PAGE = "https://www.facebook.com/mntwjat.tby.yt.118822";

export const STORE_NAME = "منتوجات بسومة";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  oldPrice?: number;
  image: string;
  description: string;
  benefits: string[];
};

export const products: Product[] = [
  {
    slug: "melange-de-force",
    name: "عقدة الملكية",
    tagline: "Double dose - زيادة الوزن وفتح الشهية",
    price: 450000,
    oldPrice: 550000,
    image: p1,
    description:
      "عقدة الملكية بنسختها المضاعفة Double dose، خليط طبيعي غني بالعناصر الغذائية لزيادة الوزن، فتح الشهية، وعلاج فقر الدم بشكل طبيعي وآمن.",
    benefits: [
      "زيادة الوزن بشكل صحي ومتوازن",
      "فتح الشهية وتحسين الاستمتاع بالأكل",
      "علاج فقر الدم وغنى بالحديد",
      "دعم الجسم بالعناصر الغذائية الأساسية",
    ],
  },
  {
    slug: "protein-anoutha",
    name: "بروتين الأنوثة",
    tagline: "+مكمل غذائي - منتجات للتسمين والتحيف",
    price: 500000,
    oldPrice: 600000,
    image: p5,
    description:
      "بروتين الأنوثة هو مكمل غذائي طبيعي مصمم خصيصاً للنساء، يساعد على التخلص من هشاشة العظام، فتح الشهية، ونحت الخصر بشكل طبيعي وصحي.",
    benefits: [
      "تخلص من هشاشة العظام وتقوية العظام",
      "فتح الشهية وتحسين التغذية اليومية",
      "نحت الخصر ودعم الرشاقة",
      "مكمل غذائي غني بالبروتين والمعادن",
    ],
  },
  {
    slug: "creme-rose",
    name: "كريم الخطوط البيضاء والحمراء",
    tagline: "شد البشرة والتخلص من الترهلات",
    price: 400000,
    image: p6,
    description:
      "كريم طبيعي للتخلص من الخطوط البيضاء والحمراء، يعمل على شد البشرة والتقليل من الترهلات ومنحها مظهراً أكثر نعومة وتماسكاً.",
    benefits: [
      "شد البشرة",
      "المساعدة على التخلص من ترهلات البشرة",
    ],
  },
  {
    slug: "tahamil-tasaba",
    name: "تحاميل تاسابا أفريقية – 50 حبة",
    tagline: "نحت الخصر ودعم الصحة",
    price: 450000,
    image: p7,
    description:
      "تحاميل تاسابا الأفريقية الطبيعية، علبة 50 حبة، تساعد على نحت الخصر ودعم علاج البواسير والشرخ الشرجي والتخلص من الخفسة.",
    benefits: [
      "نحت الخصر",
      "المساعدة في علاج البواسير والشرخ الشرجي",
      "المساعدة على التخلص من الخفسة",
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const wilayas = wilayasData.map((w) => w.name);

export const formatDA = (n: number) => `${n.toLocaleString("fr-DZ")} دج`;