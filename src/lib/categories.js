// মূল ক্যাটাগরি ফিক্সড: শাড়ি, লুঙ্গি, থ্রি পিস।
// সাব-ক্যাটাগরি অ্যাডমিন প্রোডাক্টে নিজে লেখেন, তাই এখানে কোনো সাব-লিস্ট নেই।
// value ডাটাবেসে সেভ হয় — সার্ভারের src/utils/categories.js এর CATEGORY_VALUES এর সাথে মিল রাখতে হবে।
export const categoryConfig = [
    {
        labelBn: "শাড়ি",
        labelEn: "Saree",
        value: "Saree",
    },
    {
        labelBn: "লুঙ্গি",
        labelEn: "Lungi",
        value: "Lungi",
    },
    {
        labelBn: "থ্রি পিস",
        labelEn: "Three Piece",
        value: "Three Piece",
    },
];

export const getCategory = (value) => categoryConfig.find((c) => c.value === value) || null;

export const getCategoryLabel = (value) => {
    const cat = getCategory(value);
    return cat ? cat.labelBn : value;
};

// সাব-ক্যাটাগরি ফ্রি টেক্সট, তাই যেভাবে সেভ আছে সেভাবেই দেখানো হয়।
export const getSubCategoryLabel = (subValue) => (subValue ? String(subValue) : "");

export const productsHref = (categoryValue, subValue) => {
    const params = new URLSearchParams();
    if (categoryValue) params.set("category", categoryValue);
    if (subValue) params.set("subCategory", subValue);
    const qs = params.toString();
    return qs ? `/products?${qs}` : "/products";
};
