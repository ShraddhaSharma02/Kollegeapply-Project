const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Simple JSON API Endpoint
app.get('/api/simple', (req, res) => {
    res.json({
        message: "Welcome to University API",
        status: "success",
        data: {
            universities: ["SRM University", "KIITEE University"],
            totalUniversities: 2,
            timestamp: new Date().toISOString()
        }
    });
});

// Nested JSON API Endpoint - SRM University Fees
app.get('/api/fees/srm', (req, res) => {
    res.json({
        university: "SRM University",
        academicYear: "2024-2025",
        courses: [
            {
                name: "Computer Science Engineering",
                duration: "4 years",
                feeRange: {
                    min: 200000,
                    max: 350000
                },
                breakdown: {
                    tuitionFee: 280000,
                    hostelFee: 120000,
                    messFee: 60000,
                    otherCharges: 30000
                }
            },
            {
                name: "Medical Sciences (MBBS)",
                duration: "5.5 years",
                feeRange: {
                    min: 1500000,
                    max: 2000000
                },
                breakdown: {
                    tuitionFee: 1800000,
                    hostelFee: 150000,
                    messFee: 80000,
                    otherCharges: 50000
                }
            },
            {
                name: "Business Administration (MBA)",
                duration: "2 years",
                feeRange: {
                    min: 400000,
                    max: 600000
                },
                breakdown: {
                    tuitionFee: 500000,
                    hostelFee: 100000,
                    messFee: 50000,
                    otherCharges: 20000
                }
            },
            {
                name: "Law (BA LLB)",
                duration: "5 years",
                feeRange: {
                    min: 300000,
                    max: 450000
                },
                breakdown: {
                    tuitionFee: 380000,
                    hostelFee: 120000,
                    messFee: 60000,
                    otherCharges: 25000
                }
            },
            {
                name: "Biotechnology",
                duration: "4 years",
                feeRange: {
                    min: 180000,
                    max: 300000
                },
                breakdown: {
                    tuitionFee: 250000,
                    hostelFee: 120000,
                    messFee: 60000,
                    otherCharges: 30000
                }
            },
            {
                name: "Architecture (B.Arch)",
                duration: "5 years",
                feeRange: {
                    min: 350000,
                    max: 500000
                },
                breakdown: {
                    tuitionFee: 420000,
                    hostelFee: 120000,
                    messFee: 60000,
                    otherCharges: 30000
                }
            }
        ],
        notes: [
            "Fees are subject to change",
            "Scholarships available for meritorious students",
            "Hostel and mess fees are optional"
        ]
    });
});

// Nested JSON API Endpoint - KIITEE University Fees
app.get('/api/fees/kiit', (req, res) => {
    res.json({
        university: "KIITEE University",
        academicYear: "2024-2025",
        courses: [
            {
                name: "Information Technology",
                duration: "4 years",
                feeRange: {
                    min: 180000,
                    max: 320000
                },
                breakdown: {
                    tuitionFee: 270000,
                    hostelFee: 110000,
                    messFee: 55000,
                    otherCharges: 28000
                }
            },
            {
                name: "Medical & Health Sciences (MBBS)",
                duration: "5.5 years",
                feeRange: {
                    min: 1400000,
                    max: 1900000
                },
                breakdown: {
                    tuitionFee: 1700000,
                    hostelFee: 140000,
                    messFee: 75000,
                    otherCharges: 45000
                }
            },
            {
                name: "Management Studies (MBA)",
                duration: "2 years",
                feeRange: {
                    min: 380000,
                    max: 580000
                },
                breakdown: {
                    tuitionFee: 480000,
                    hostelFee: 95000,
                    messFee: 48000,
                    otherCharges: 18000
                }
            },
            {
                name: "Law (BA LLB)",
                duration: "5 years",
                feeRange: {
                    min: 280000,
                    max: 420000
                },
                breakdown: {
                    tuitionFee: 360000,
                    hostelFee: 110000,
                    messFee: 55000,
                    otherCharges: 22000
                }
            },
            {
                name: "Biotechnology",
                duration: "4 years",
                feeRange: {
                    min: 170000,
                    max: 290000
                },
                breakdown: {
                    tuitionFee: 240000,
                    hostelFee: 110000,
                    messFee: 55000,
                    otherCharges: 28000
                }
            },
            {
                name: "Design (B.Des)",
                duration: "4 years",
                feeRange: {
                    min: 320000,
                    max: 480000
                },
                breakdown: {
                    tuitionFee: 400000,
                    hostelFee: 110000,
                    messFee: 55000,
                    otherCharges: 30000
                }
            }
        ],
        notes: [
            "Fees are subject to change",
            "Merit-based scholarships available",
            "Hostel accommodation is optional"
        ]
    });
});

// University Information API (Nested JSON)
app.get('/api/university/:name', (req, res) => {
    const universityName = req.params.name.toLowerCase();
    
    if (universityName === 'srm' || universityName === 'srm university') {
        res.json({
            university: {
                name: "SRM University",
                established: 1985,
                location: {
                    mainCampus: "Chennai, Tamil Nadu",
                    otherCampuses: ["Delhi NCR", "Amaravati", "Sikkim"]
                },
                accreditation: {
                    ugc: true,
                    naac: "A++",
                    nirfRank: 35
                },
                statistics: {
                    students: 50000,
                    faculty: 3500,
                    internationalPartnerships: 150,
                    placementRate: 95
                },
                departments: [
                    {
                        name: "Engineering",
                        programs: ["B.Tech", "M.Tech", "Ph.D"],
                        specializations: ["CSE", "ECE", "ME", "CE", "EEE"]
                    },
                    {
                        name: "Medical Sciences",
                        programs: ["MBBS", "BDS", "Pharmacy", "Nursing"],
                        specializations: ["General Medicine", "Dentistry", "Pharmaceutical Sciences"]
                    },
                    {
                        name: "Management",
                        programs: ["BBA", "MBA", "Executive MBA"],
                        specializations: ["Finance", "Marketing", "HR", "Operations"]
                    }
                ]
            }
        });
    } else if (universityName === 'kiit' || universityName === 'kiitee' || universityName === 'kiitee university') {
        res.json({
            university: {
                name: "KIITEE University",
                established: 1992,
                location: {
                    mainCampus: "Bhubaneswar, Odisha",
                    otherCampuses: ["Patia", "KIIT School of Management"]
                },
                accreditation: {
                    ugc: true,
                    naac: "A++",
                    nirfRank: 28
                },
                statistics: {
                    students: 30000,
                    faculty: 2000,
                    internationalPartnerships: 200,
                    placementRate: 92
                },
                departments: [
                    {
                        name: "Engineering",
                        programs: ["B.Tech", "M.Tech", "Ph.D"],
                        specializations: ["IT", "CSE", "ECE", "ME", "CE"]
                    },
                    {
                        name: "Medical & Health Sciences",
                        programs: ["MBBS", "BDS", "Physiotherapy", "Public Health"],
                        specializations: ["General Medicine", "Dentistry", "Rehabilitation Sciences"]
                    },
                    {
                        name: "Management",
                        programs: ["BBA", "MBA", "Executive MBA"],
                        specializations: ["Finance", "Marketing", "HR", "Strategy"]
                    }
                ]
            }
        });
    } else {
        res.status(404).json({
            error: "University not found",
            availableUniversities: ["SRM University", "KIITEE University"]
        });
    }
});

// Serve HTML files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/kiit', (req, res) => {
    res.sendFile(path.join(__dirname, 'kiit.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`SRM University: http://localhost:${PORT}`);
    console.log(`KIITEE University: http://localhost:${PORT}/kiit`);
    console.log(`API Endpoints:`);
    console.log(`  - Simple JSON: http://localhost:${PORT}/api/simple`);
    console.log(`  - SRM Fees: http://localhost:${PORT}/api/fees/srm`);
    console.log(`  - KIITEE Fees: http://localhost:${PORT}/api/fees/kiit`);
    console.log(`  - University Info: http://localhost:${PORT}/api/university/:name`);
});

