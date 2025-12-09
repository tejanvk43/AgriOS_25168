const { sequelize, Scheme, MarketPrice, User } = require('../models');

const seedData = async () => {
    try {
        // Force reset these specific tables to ensure clean seed
        await Scheme.sync({ force: true });
        await MarketPrice.sync({ force: true });

        console.log('Tables synced.');

        const schemeCount = 0; // We forced sync, so count is 0
        const marketCount = 0;

        if (schemeCount === 0) {
            console.log('Seeding Schemes...');
            await Scheme.bulkCreate([
                {
                    name: "Pradhan Mantri Fasal Bima Yojana",
                    description: "Secure your crops against natural calamities.",
                    eligibility: "All Farmers growing notified crops",
                    status: "Applied",
                    deadline: "31st July 2024",
                    featured: true,
                    image_url: "https://images.unsplash.com/photo-1625246333195-bf46fe058a2e?q=80&w=1200",
                },
                {
                    name: "Modern Irrigation Techniques",
                    description: "Save water and increase yield by 30%.",
                    eligibility: "All Farmers",
                    status: "Eligible",
                    deadline: "Ongoing",
                    featured: true,
                    image_url: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=1200",
                },
                {
                    name: "Soil Health Card Scheme",
                    description: "Get free soil testing and fertilizer recommendations.",
                    eligibility: "All Farmers",
                    status: "Not Applied",
                    deadline: "Ongoing",
                    featured: true,
                    image_url: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?q=80&w=1200",
                }
            ]);
        }

        if (marketCount === 0) {
            console.log('Seeding Market Prices...');
            await MarketPrice.bulkCreate([
                { mandi: 'Bowenpally', crop: 'Tomato', variety: 'Hybrid', price: 2400, trend: 'up', distance: '12 km' },
                { mandi: 'Gudimalkapur', crop: 'Tomato', variety: 'Local', price: 2350, trend: 'down', distance: '18 km' },
                { mandi: 'Erragadda', crop: 'Wheat', variety: 'Sharbati', price: 2200, trend: 'stable', distance: '8 km' },
                { mandi: 'Malakpet', crop: 'Onion', variety: 'Red', price: 1800, trend: 'up', distance: '15 km' }
            ]);
        }

        console.log('Seeding Completed Successfully.');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedData();
