


const categories = [
  {
    category_name: "Alarm systems",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/alarm-systems.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/alarm-systems.png",
    slug: "alarm-systems",
    category_id: 36,
    categories: null,
  },
  {
    category_name: "Appliance repair",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/appliance-repair.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/appliance-repair.png",
    slug: "appliance-repair",
    category_id: 39,
    categories: null,
  },
  {
    category_name: "Appliance retailers",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/appliance-retailers.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/appliance-retailers.png",
    slug: "appliance-retailers",
    category_id: 37,
    categories: null,
  },
  {
    category_name: "Architects",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/architects.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/architects.png",
    slug: "architects",
    category_id: 12,
    categories: null,
  },
  {
    category_name: "Art metal work",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/art-metal-work.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/art-metal-work.png",
    slug: "art-metal-work",
    category_id: 148,
    categories: null,
  },
  {
    category_name: "Asbestos, lead and radon removal",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/asbestos-lead-removal.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/asbestos-lead-removal.png",
    slug: "asbestos-lead-removal",
    category_id: 141,
    categories: null,
  },
  {
    category_name: "Awnings & canopies",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/awnings-canopies.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/awnings-canopies.png",
    slug: "awnings-canopies",
    category_id: 98,
    categories: null,
  },
  {
    category_name: "Basement renovations",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/basement-renovation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/basement-renovation.png",
    slug: "basement-renovation",
    category_id: 4,
    categories: null,
  },
  {
    category_name: "Bathroom & kitchen - fixture & accessories",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bathroom-kitchen-fixtures-accessories.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bathroom-kitchen-fixtures-accessories.png",
    slug: "bathroom-kitchen-fixtures-accessories",
    category_id: 99,
    categories: null,
  },
  {
    category_name: "Bathroom & kitchen - fixture & accessories",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bathroom-kitchen-fixtures-accessories.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bathroom-kitchen-fixtures-accessories.png",
    slug: "bathroom-kitchen-fixtures-accessories",
    category_id: 104,
    categories: null,
  },
  {
    category_name: "Bathroom renovation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bathroom-renovation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bathroom-renovation.png",
    slug: "bathroom-renovation",
    category_id: 1,
    categories: null,
  },
  {
    category_name: "BBQ equipment & services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bbq-equipment-service.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/bbq-equipment-service.png",
    slug: "bbq-equipment-service",
    category_id: 73,
    categories: null,
  },
  {
    category_name: "Blinds cleaning & repairing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/blinds-cleaning-repairing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/blinds-cleaning-repairing.png",
    slug: "blinds-cleaning-repairing",
    category_id: 47,
    categories: null,
  },
  {
    category_name: "Blinds cleaning & repairing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/blinds-cleaning-repairing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/blinds-cleaning-repairing.png",
    slug: "blinds-cleaning-repairing",
    category_id: 100,
    categories: null,
  },
  {
    category_name: "Builders",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/builders.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/builders.png",
    slug: "builders",
    category_id: 13,
    categories: null,
  },
  {
    category_name: "Building supplies and hardware",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/building-supplies-and-hardware.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/building-supplies-and-hardware.png",
    slug: "building-supplies-and-hardware",
    category_id: 70,
    categories: null,
  },
  {
    category_name: "Cabinetry & millwork",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/cabinetry-millwork.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/cabinetry-millwork.png",
    slug: "cabinetry-millwork",
    category_id: 105,
    categories: null,
  },
  {
    category_name: "Carpenters",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpenters.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpenters.png",
    slug: "carpenters",
    category_id: 106,
    categories: null,
  },
  {
    category_name: "Carpet & rug cleaning & repairing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpet-rug-cleaning-repairing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpet-rug-cleaning-repairing.png",
    slug: "carpet-rug-cleaning-repairing",
    category_id: 48,
    categories: null,
  },
  {
    category_name: "Carpet & rug retailers",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpet-rug-retailers.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpet-rug-retailers.png",
    slug: "carpet-rug-retailers",
    category_id: 65,
    categories: null,
  },
  {
    category_name: "Carpet installers",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpet-installers.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/carpet-installers.png",
    slug: "carpet-installers",
    category_id: 66,
    categories: null,
  },
  {
    category_name: "Chimney build & repair",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/chimney-build-repair.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/chimney-build-repair.png",
    slug: "chimney-build-repair",
    category_id: 59,
    categories: null,
  },
  {
    category_name: "Chimney sweeps",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/chimney-sweeps.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/chimney-sweeps.png",
    slug: "chimney-sweeps",
    category_id: 60,
    categories: null,
  },
  {
    category_name: "Closet & storage solutions",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/closet-storage-solutions.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/closet-storage-solutions.png",
    slug: "closet-storage-solutions",
    category_id: 112,
    categories: null,
  },
  {
    category_name: "Closet & storage solutions",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/closet-storage-solutions.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/closet-storage-solutions.png",
    slug: "closet-storage-solutions",
    category_id: 125,
    categories: null,
  },
  {
    category_name: "Closet & storage solutions",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/closet-storage-solutions.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/closet-storage-solutions.png",
    slug: "closet-storage-solutions",
    category_id: 136,
    categories: null,
  },
  {
    category_name: "Computer repairs and support",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/computer-repairs-service.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/computer-repairs-service.png",
    slug: "computer-repairs-service",
    category_id: 38,
    categories: null,
  },
  {
    category_name: "Concrete contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/concrete-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/concrete-contractors.png",
    slug: "concrete-contractors",
    category_id: 21,
    categories: null,
  },
  {
    category_name: "Condominium renovation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/condominium-renovations.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/condominium-renovations.png",
    slug: "condominium-renovations",
    category_id: 9,
    categories: null,
  },
  {
    category_name: "Countertops",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/countertops.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/countertops.png",
    slug: "countertops",
    category_id: 150,
    categories: null,
  },
  {
    category_name: "Decks",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/patios-decks.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/patios-decks.png",
    slug: "patios-decks",
    category_id: 11,
    categories: null,
  },
  {
    category_name: "Decorative concrete",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    slug: "decorative-concrete",
    category_id: 22,
    categories: null,
  },
  {
    category_name: "Decorative concrete",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    slug: "decorative-concrete",
    category_id: 69,
    categories: null,
  },
  {
    category_name: "Decorative concrete",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    slug: "decorative-concrete",
    category_id: 149,
    categories: null,
  },
  {
    category_name: "Decorative concrete",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/decorative-concrete.png",
    slug: "decorative-concrete",
    category_id: 151,
    categories: null,
  },
  {
    category_name: "Demolition",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/demolition.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/demolition.png",
    slug: "demolition",
    category_id: 2,
    categories: null,
  },
  {
    category_name: "Design/build",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/design-build.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/design-build.png",
    slug: "design-build",
    category_id: 14,
    categories: null,
  },
  {
    category_name: "Design/project management",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/design-project-management.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/design-project-management.png",
    slug: "design-project-management",
    category_id: 16,
    categories: null,
  },
  {
    category_name: "Drafting service",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drafting-service.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drafting-service.png",
    slug: "drafting-service",
    category_id: 17,
    categories: null,
  },
  {
    category_name: "Drain services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drain-services.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drain-services.png",
    slug: "drain-services",
    category_id: 79,
    categories: null,
  },
  {
    category_name: "Drainage contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drainage-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drainage-contractors.png",
    slug: "drainage-contractors",
    category_id: 80,
    categories: null,
  },
  {
    category_name: "Drapery & curtains",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drapery-curtains.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drapery-curtains.png",
    slug: "drapery-curtains",
    category_id: 101,
    categories: null,
  },
  {
    category_name: "Drapery & upholstery cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drapery-upholstery-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drapery-upholstery-cleaning.png",
    slug: "drapery-upholstery-cleaning",
    category_id: 49,
    categories: null,
  },
  {
    category_name: "Drapery & upholstery cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drapery-upholstery-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drapery-upholstery-cleaning.png",
    slug: "drapery-upholstery-cleaning",
    category_id: 102,
    categories: null,
  },
  {
    category_name: "Drywall contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drywall-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/drywall-contractors.png",
    slug: "drywall-contractors",
    category_id: 88,
    categories: null,
  },
  {
    category_name: "Duct cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/duct-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/duct-cleaning.png",
    slug: "duct-cleaning",
    category_id: 50,
    categories: null,
  },
  {
    category_name: "Duct cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/duct-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/duct-cleaning.png",
    slug: "duct-cleaning",
    category_id: 74,
    categories: null,
  },
  {
    category_name: "Electrical vehicle charging",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/electrical-vehicle-charging.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/electrical-vehicle-charging.png",
    slug: "electrical-vehicle-charging",
    category_id: 130,
    categories: null,
  },
  {
    category_name: "Electricians",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/electricians.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/electricians.png",
    slug: "electricians",
    category_id: 43,
    categories: null,
  },
  {
    category_name: "Electronic repairs",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/electronic-repairs.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/electronic-repairs.png",
    slug: "electronic-repairs",
    category_id: 40,
    categories: null,
  },
  {
    category_name: "Elevators, Lifts & ramps installation & services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/elevators-lifts-ramps.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/elevators-lifts-ramps.png",
    slug: "elevators-lifts-ramps",
    category_id: 8,
    categories: null,
  },
  {
    category_name: "Fences & gates",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fences-gates.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fences-gates.png",
    slug: "fences-gates",
    category_id: 26,
    categories: null,
  },
  {
    category_name: "Fire & water damage restoration",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fire-water-damage-restoration.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fire-water-damage-restoration.png",
    slug: "fire-water-damage-restoration",
    category_id: 52,
    categories: null,
  },
  {
    category_name: "Fireplace mantels",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fireplace-mantels.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fireplace-mantels.png",
    slug: "fireplace-mantels",
    category_id: 77,
    categories: null,
  },
  {
    category_name: "Fireplaces",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fireplaces.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/fireplaces.png",
    slug: "fireplaces",
    category_id: 75,
    categories: null,
  },
  {
    category_name: "Floor retailers",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/floor-retailers.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/floor-retailers.png",
    slug: "floor-retailers",
    category_id: 67,
    categories: null,
  },
  {
    category_name: "Foundations",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/foundations.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/foundations.png",
    slug: "foundations",
    category_id: 119,
    categories: null,
  },
  {
    category_name: "Framing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/framing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/framing.png",
    slug: "framing",
    category_id: 107,
    categories: null,
  },
  {
    category_name: "Furniture",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture.png",
    slug: "furniture",
    category_id: 120,
    categories: null,
  },
  {
    category_name: "Furniture designers & custom builders",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture-designers-custom-builders.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture-designers-custom-builders.png",
    slug: "furniture-designers-custom-builders",
    category_id: 121,
    categories: null,
  },
  {
    category_name: "Furniture refinish & repair",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture-refinish-repair.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture-refinish-repair.png",
    slug: "furniture-refinish-repair",
    category_id: 124,
    categories: null,
  },
  {
    category_name: "Furniture rental",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture-rental.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/furniture-rental.png",
    slug: "furniture-rental",
    category_id: 122,
    categories: null,
  },
  {
    category_name: "Game rooms, entertainment",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/game-rooms-entertainment.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/game-rooms-entertainment.png",
    slug: "game-rooms-entertainment",
    category_id: 113,
    categories: null,
  },
  {
    category_name: "Garage design & organization",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garage-design-organization.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garage-design-organization.png",
    slug: "garage-design-organization",
    category_id: 114,
    categories: null,
  },
  {
    category_name: "Garage design & organization",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garage-design-organization.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garage-design-organization.png",
    slug: "garage-design-organization",
    category_id: 126,
    categories: null,
  },
  {
    category_name: "Garage doors & hardware",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garage-doors-hardware.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garage-doors-hardware.png",
    slug: "garage-doors-hardware",
    category_id: 129,
    categories: null,
  },
  {
    category_name: "Garden maintenance",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garden-maintenance.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/garden-maintenance.png",
    slug: "garden-maintenance",
    category_id: 23,
    categories: null,
  },
  {
    category_name: "Gas line installation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/gas-line-installation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/gas-line-installation.png",
    slug: "gas-line-installation",
    category_id: 76,
    categories: null,
  },
  {
    category_name: "Gazebos & sheds",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/gazebos-sheds.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/gazebos-sheds.png",
    slug: "gazebos-sheds",
    category_id: 24,
    categories: null,
  },
  {
    category_name: "General contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/general-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/general-contractors.png",
    slug: "general-contractors",
    category_id: 15,
    categories: null,
  },
  {
    category_name: "Green products & services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/green-products-services.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/green-products-services.png",
    slug: "green-products-services",
    category_id: 131,
    categories: null,
  },
  {
    category_name: "Gutters & eavestroughs",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/gutters-eavestroughs.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/gutters-eavestroughs.png",
    slug: "gutters-eavestroughs",
    category_id: 86,
    categories: null,
  },
  {
    category_name: "Handyman services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/handyman-services.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/handyman-services.png",
    slug: "handyman-services",
    category_id: 71,
    categories: null,
  },
  {
    category_name: "Heating & air conditioning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/heating-air-conditioning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/heating-air-conditioning.png",
    slug: "heating-air-conditioning",
    category_id: 78,
    categories: null,
  },
  {
    category_name: "Historical restoration",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/historical-restoration.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/historical-restoration.png",
    slug: "historical-restoration",
    category_id: 5,
    categories: null,
  },
  {
    category_name: "Home additions",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-additions.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-additions.png",
    slug: "home-additions",
    category_id: 6,
    categories: null,
  },
  {
    category_name: "Home automation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-automation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-automation.png",
    slug: "home-automation",
    category_id: 41,
    categories: null,
  },
  {
    category_name: "Home inspection",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-inspection.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-inspection.png",
    slug: "home-inspection",
    category_id: 7,
    categories: null,
  },
  {
    category_name: "Home inspection",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-inspection.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-inspection.png",
    slug: "home-inspection",
    category_id: 142,
    categories: null,
  },
  {
    category_name: "Home staging",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/staging.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/staging.png",
    slug: "staging",
    category_id: 118,
    categories: null,
  },
  {
    category_name: "Home theater",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-theater.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/home-theater.png",
    slug: "home-theater",
    category_id: 42,
    categories: null,
  },
  {
    category_name: "House & apartment cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/house-apartment-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/house-apartment-cleaning.png",
    slug: "house-apartment-cleaning",
    category_id: 51,
    categories: null,
  },
  {
    category_name: "House cleaning exteriors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/house-cleaning-exteriors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/house-cleaning-exteriors.png",
    slug: "house-cleaning-exteriors",
    category_id: 53,
    categories: null,
  },
  {
    category_name: "Insulation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/insulation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/insulation.png",
    slug: "insulation",
    category_id: 89,
    categories: null,
  },
  {
    category_name: "Interior decorators",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interior-decorators.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interior-decorators.png",
    slug: "interior-decorators",
    category_id: 115,
    categories: null,
  },
  {
    category_name: "Interior design",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interior-design.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interior-design.png",
    slug: "interior-design",
    category_id: 117,
    categories: null,
  },
  {
    category_name: "Interlocking stone",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interlocking-stone.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interlocking-stone.png",
    slug: "interlocking-stone",
    category_id: 63,
    categories: null,
  },
  {
    category_name: "Interlocking stone",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interlocking-stone.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interlocking-stone.png",
    slug: "interlocking-stone",
    category_id: 152,
    categories: null,
  },
  {
    category_name: "Junk removal",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/junk-removal.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/junk-removal.png",
    slug: "junk-removal",
    category_id: 54,
    categories: null,
  },
  {
    category_name: "Kitchen & bathroom - cabinets & design",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/kitchen-bathroom-cabinets-design.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/kitchen-bathroom-cabinets-design.png",
    slug: "kitchen-bathroom-cabinets-design",
    category_id: 108,
    categories: null,
  },
  {
    category_name: "Kitchen & bathroom - cabinets & design",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/kitchen-bathroom-cabinets-design.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/kitchen-bathroom-cabinets-design.png",
    slug: "kitchen-bathroom-cabinets-design",
    category_id: 116,
    categories: null,
  },
  {
    category_name: "Kitchen planning & renovation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/kitchen-planning-renovation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/kitchen-planning-renovation.png",
    slug: "kitchen-planning-renovation",
    category_id: 3,
    categories: null,
  },
  {
    category_name: "Landscape architects",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/landscape-architects.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/landscape-architects.png",
    slug: "landscape-architects",
    category_id: 27,
    categories: null,
  },
  {
    category_name: "Landscape contractors & designers",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/landscape-contractors-designers.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/landscape-contractors-designers.png",
    slug: "landscape-contractors-designers",
    category_id: 28,
    categories: null,
  },
  {
    category_name: "Landscape lighting",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/landscape-lighting.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/landscape-lighting.png",
    slug: "landscape-lighting",
    category_id: 29,
    categories: null,
  },
  {
    category_name: "Landscape stone",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interlocking-stone.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/interlocking-stone.png",
    slug: "interlocking-stone",
    category_id: 25,
    categories: null,
  },
  {
    category_name: "Lawn maintenance",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/lawn-maintenance.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/lawn-maintenance.png",
    slug: "lawn-maintenance",
    category_id: 31,
    categories: null,
  },
  {
    category_name: "Lighting",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/lighting.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/lighting.png",
    slug: "lighting",
    category_id: 44,
    categories: null,
  },
  {
    category_name: "Locks & locksmiths",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/locks-locksmiths.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/locks-locksmiths.png",
    slug: "locks-locksmiths",
    category_id: 103,
    categories: null,
  },
  {
    category_name: "Masonry & bricklaying",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/masonry-bricklaying.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/masonry-bricklaying.png",
    slug: "masonry-bricklaying",
    category_id: 30,
    categories: null,
  },
  {
    category_name: "Masonry & bricklaying",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/masonry-bricklaying.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/masonry-bricklaying.png",
    slug: "masonry-bricklaying",
    category_id: 64,
    categories: null,
  },
  {
    category_name: "Mirrors & glass",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/mirrors-glass.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/mirrors-glass.png",
    slug: "mirrors-glass",
    category_id: 94,
    categories: null,
  },
  {
    category_name: "Mold detection & removal",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/mold-detection-removal.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/mold-detection-removal.png",
    slug: "mold-detection-removal",
    category_id: 145,
    categories: null,
  },
  {
    category_name: "Moving & storage",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/moving-storage.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/moving-storage.png",
    slug: "moving-storage",
    category_id: 127,
    categories: null,
  },
  {
    category_name: "Moving & storage",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/moving-storage.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/moving-storage.png",
    slug: "moving-storage",
    category_id: 137,
    categories: null,
  },
  {
    category_name: "Organizing products & services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/organizing-products-services.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/organizing-products-services.png",
    slug: "organizing-products-services",
    category_id: 128,
    categories: null,
  },
  {
    category_name: "Organizing products & services",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/organizing-products-services.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/organizing-products-services.png",
    slug: "organizing-products-services",
    category_id: 138,
    categories: null,
  },
  {
    category_name: "Paint & wallpaper contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/paint-wallpaper-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/paint-wallpaper-contractors.png",
    slug: "paint-wallpaper-contractors",
    category_id: 72,
    categories: null,
  },
  {
    category_name: "Paint & wallpaper contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/paint-wallpaper-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/paint-wallpaper-contractors.png",
    slug: "paint-wallpaper-contractors",
    category_id: 92,
    categories: null,
  },
  {
    category_name: "Paving contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/paving-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/paving-contractors.png",
    slug: "paving-contractors",
    category_id: 153,
    categories: null,
  },
  {
    category_name: "Pest & animal control",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/pest-animal-control.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/pest-animal-control.png",
    slug: "pest-animal-control",
    category_id: 143,
    categories: null,
  },
  {
    category_name: "Piano moving & tuning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/piano-moving-tuning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/piano-moving-tuning.png",
    slug: "piano-moving-tuning",
    category_id: 139,
    categories: null,
  },
  {
    category_name: "Plastering",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/plastering.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/plastering.png",
    slug: "plastering",
    category_id: 90,
    categories: null,
  },
  {
    category_name: "Plumbing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/plumbing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/plumbing.png",
    slug: "plumbing",
    category_id: 84,
    categories: null,
  },
  {
    category_name: "Railings",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/railings.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/railings.png",
    slug: "railings",
    category_id: 109,
    categories: null,
  },
  {
    category_name: "Renewable energy",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renewable-energy.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renewable-energy.png",
    slug: "renewable-energy",
    category_id: 134,
    categories: null,
  },
  {
    category_name: "Renovation advisors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renovation-advisors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renovation-advisors.png",
    slug: "renovation-advisors",
    category_id: 18,
    categories: null,
  },
  {
    category_name: "Renovation cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renovation-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renovation-cleaning.png",
    slug: "renovation-cleaning",
    category_id: 10,
    categories: null,
  },
  {
    category_name: "Renovation cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renovation-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/renovation-cleaning.png",
    slug: "renovation-cleaning",
    category_id: 55,
    categories: null,
  },
  {
    category_name: "Roofing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/roofing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/roofing.png",
    slug: "roofing",
    category_id: 87,
    categories: null,
  },
  {
    category_name: "Satellite sales & service",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/satellite-sales-service.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/satellite-sales-service.png",
    slug: "satellite-sales-service",
    category_id: 45,
    categories: null,
  },
  {
    category_name: "Self storage",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/self-storage.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/self-storage.png",
    slug: "self-storage",
    category_id: 140,
    categories: null,
  },
  {
    category_name: "Septic tank cleaning, repair & installation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/septic-tank-cleaning-repair-installation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/septic-tank-cleaning-repair-installation.png",
    slug: "septic-tank-cleaning-repair-installation",
    category_id: 56,
    categories: null,
  },
  {
    category_name: "Septic tank cleaning, repair & installation",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/septic-tank-cleaning-repair-installation.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/septic-tank-cleaning-repair-installation.png",
    slug: "septic-tank-cleaning-repair-installation",
    category_id: 83,
    categories: null,
  },
  {
    category_name: "Shutters & blinds",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/shutters-blinds.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/shutters-blinds.png",
    slug: "shutters-blinds",
    category_id: 95,
    categories: null,
  },
  {
    category_name: "Scategory_iding",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/scategory_iding.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/scategory_iding.png",
    slug: "scategory_iding",
    category_id: 146,
    categories: null,
  },
  {
    category_name: "Skylight installation & repair",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/skylights.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/skylights.png",
    slug: "skylights",
    category_id: 85,
    categories: null,
  },
  {
    category_name: "Snow removal",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/snow-removal.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/snow-removal.png",
    slug: "snow-removal",
    category_id: 144,
    categories: null,
  },
  {
    category_name: "Solar panels",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/solar-panels.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/solar-panels.png",
    slug: "solar-panels",
    category_id: 132,
    categories: null,
  },
  {
    category_name: "Solar water heating",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/solar-water-heating.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/solar-water-heating.png",
    slug: "solar-water-heating",
    category_id: 133,
    categories: null,
  },
  {
    category_name: "Sprinkler systems",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/sprinkler-systems.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/sprinkler-systems.png",
    slug: "sprinkler-systems",
    category_id: 32,
    categories: null,
  },
  {
    category_name: "Sprinkler systems",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/sprinkler-systems.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/sprinkler-systems.png",
    slug: "sprinkler-systems",
    category_id: 81,
    categories: null,
  },
  {
    category_name: "Stair builders",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/stair-builders.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/stair-builders.png",
    slug: "stair-builders",
    category_id: 110,
    categories: null,
  },
  {
    category_name: "Structural engineering",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/structural-engineering.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/structural-engineering.png",
    slug: "structural-engineering",
    category_id: 19,
    categories: null,
  },
  {
    category_name: "Stucco",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/stucco.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/stucco.png",
    slug: "stucco",
    category_id: 91,
    categories: null,
  },
  {
    category_name: "Stucco",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/stucco.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/stucco.png",
    slug: "stucco",
    category_id: 147,
    categories: null,
  },
  {
    category_name: "Sunrooms, solariums & greenhouses",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/sunrooms-solariums-greenhouses.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/sunrooms-solariums-greenhouses.png",
    slug: "sunrooms-solariums-greenhouses",
    category_id: 135,
    categories: null,
  },
  {
    category_name: "Surveyors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/surveyors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/surveyors.png",
    slug: "surveyors",
    category_id: 20,
    categories: null,
  },
  {
    category_name: "Swimming pools, spas & hot tubs",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/swimming-pools-spas-hot-tubs.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/swimming-pools-spas-hot-tubs.png",
    slug: "swimming-pools-spas-hot-tubs",
    category_id: 33,
    categories: null,
  },
  {
    category_name: "Tile & grout cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-and-grout-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-and-grout-cleaning.png",
    slug: "tile-and-grout-cleaning",
    category_id: 57,
    categories: null,
  },
  {
    category_name: "Tile & grout cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-and-grout-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-and-grout-cleaning.png",
    slug: "tile-and-grout-cleaning",
    category_id: 155,
    categories: null,
  },
  {
    category_name: "Tile & stone contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-stone-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-stone-contractors.png",
    slug: "tile-stone-contractors",
    category_id: 68,
    categories: null,
  },
  {
    category_name: "Tile & Stone contractors",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-stone-contractors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tile-stone-contractors.png",
    slug: "tile-stone-contractors",
    category_id: 154,
    categories: null,
  },
  {
    category_name: "Tree service",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tree-service.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/tree-service.png",
    slug: "tree-service",
    category_id: 34,
    categories: null,
  },
  {
    category_name: "Trim and moldings",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/moldings.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/moldings.png",
    slug: "moldings",
    category_id: 93,
    categories: null,
  },
  {
    category_name: "Tuck pointing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/chimney-tuck-pointing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/chimney-tuck-pointing.png",
    slug: "chimney-tuck-pointing",
    category_id: 62,
    categories: null,
  },
  {
    category_name: "Upholsteres",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/upholsterers.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/upholsterers.png",
    slug: "upholsterers",
    category_id: 123,
    categories: null,
  },
  {
    category_name: "Vacuum sales & service",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/vacuum-sales-service.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/vacuum-sales-service.png",
    slug: "vacuum-sales-service",
    category_id: 46,
    categories: null,
  },
  {
    category_name: "Water filtration & purification",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/water-filtration-purification.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/water-filtration-purification.png",
    slug: "water-filtration-purification",
    category_id: 82,
    categories: null,
  },
  {
    category_name: "Waterproofing",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/waterproofing.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/waterproofing.png",
    slug: "waterproofing",
    category_id: 61,
    categories: null,
  },
  {
    category_name: "Weed control",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/weed-control.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/weed-control.png",
    slug: "weed-control",
    category_id: 35,
    categories: null,
  },
  {
    category_name: "Window & gutter cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/window-gutter-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/window-gutter-cleaning.png",
    slug: "window-gutter-cleaning",
    category_id: 58,
    categories: null,
  },
  {
    category_name: "Window & gutter cleaning",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/window-gutter-cleaning.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/window-gutter-cleaning.png",
    slug: "window-gutter-cleaning",
    category_id: 96,
    categories: null,
  },
  {
    category_name: "Windows & doors installation & service",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/windows-doors.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/windows-doors.png",
    slug: "windows-doors",
    category_id: 97,
    categories: null,
  },
  {
    category_name: "Woodworking",
    image:
      "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/woodworking.png",
    icon: "http://ec2-13-234-76-136.ap-south-1.compute.amazonaws.com/public/images/icons/woodworking.png",
    slug: "woodworking",
    category_id: 111,
    categories: null,
  },
];
export default categories;