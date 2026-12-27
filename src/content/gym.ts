// All business facts come from the gym's Facebook page, Instagram profile,
// Google Maps listing and its own offer post. Edit here to update the site.

export const gym = {
  name: "Muscle Flex Gym",
  nameBn: "মাসল ফ্লেক্স জিম",
  short: "MFG",
  since: "2019",
  followers: "13K",
  phone: "+880 1300-775258",
  phoneHref: "tel:+8801300775258",
  whatsappNumber: "8801300775258",
  whatsappHref: "https://wa.me/8801300775258",
  email: "muscleflexgymbd@gmail.com",
  facebook: "https://www.facebook.com/muscleflexgymbd",
  instagram: "https://www.instagram.com/muscleflexgym",
  maps: "https://maps.app.goo.gl/97fs5BeictijhHF17",
  mapEmbed: "https://www.google.com/maps?q=Muscle+Flex+Gym+Bangladesh,+1074+Road+No.+2,+Dhaka+1212&output=embed",
  address: "Dag-1074, Shahajadpur Eidgah Mosque Road",
  area: "Khilbarirtak, Dhaka 1212",
  /* From the gym's online listing; Friday hours are shorter. */
  hours: { open: "7:00 AM", close: "11:00 PM", friday: "7:00 AM – 10:00 PM" },
};

/* The gym's current offer post. */
export const offer = {
  headline: "Up to 100% off",
  on: "on admission",
  // offer post: "Offer valid till 10th January 2027" (Dhaka time, end of day)
  ends: "2027-01-10T23:59:59+06:00",
  endsLabel: "10 January 2027",
  perks: ["Customized workout plan", "Diet plan", "Free trainer", "Workout friendly environment"],
};

export const services = [
  {
    title: "Strength training",
    tag: "Size",
    body: "Squat racks, Smith machine, cable stations and benches on a long red-walled floor, built for honest, heavy work.",
    points: ["Squat and power racks", "Cable crossover stations", "Flat, incline and adjustable benches"],
    image: "/gym/floor.jpg",
  },
  {
    title: "CrossFit",
    tag: "Functional",
    body: "A dedicated CrossFit zone on green turf, with parallel bars, a standing punching bag and room to move.",
    points: ["Turf training zone", "Parallel and dip bars", "Conditioning circuits"],
    image: "/gym/crossfit.jpg",
  },
  {
    title: "Boxing & kickboxing",
    tag: "Striking",
    body: "Hit the heavy bag, sharpen your technique and build the kind of fitness only striking can give you.",
    points: ["Heavy punching bags", "Kicks and combinations", "Cardio that never gets boring"],
    image: "/gym/boxing.jpg",
  },
  {
    title: "Customized workout plan",
    tag: "Personal",
    body: "Every member gets a plan built around their own goal, with a free trainer to show the way.",
    points: ["Plan built for your goal", "Free trainer", "Progress check-ins"],
    image: "/gym/pulldown.jpg",
  },
  {
    title: "Diet plan",
    tag: "Fuel",
    body: "Training is half the job. A diet plan that fits your goal, and your plate, does the other half.",
    points: ["Goal-based diet plan", "Fruits, vegetables, protein", "Habits that last"],
    image: "/gym/dumbbells.jpg",
  },
  {
    title: "Natural gains",
    tag: "Health",
    body: "Muscle Flex focuses on members' health by promoting natural gains. Trainers keep an eye on how every member progresses.",
    points: ["Health first", "Natural gains only", "Members monitored by trainers"],
    image: "/gym/members.jpg",
  },
];

export const gallery = [
  { src: "/gym/floor.jpg", alt: "The red strength floor with racks and cable stations" },
  { src: "/gym/mural.jpg", alt: "No Pain No Gain mural and the dumbbell rack" },
  { src: "/gym/members.jpg", alt: "Members training on the floor" },
  { src: "/gym/pulldown.jpg", alt: "Member on the lat pulldown" },
  { src: "/gym/dumbbells.jpg", alt: "Body Flex dumbbell racks" },
  { src: "/gym/crossfit.jpg", alt: "The CrossFit zone on green turf" },
  { src: "/gym/boxing.jpg", alt: "Boxing on the heavy bag" },
  { src: "/gym/family.jpg", alt: "Members celebrating the gym's second year" },
  { src: "/gym/ladies.jpg", alt: "Women members celebrating at the gym" },
  { src: "/gym/train-harder.jpg", alt: "Train harder: Body Flex dumbbells" },
];
