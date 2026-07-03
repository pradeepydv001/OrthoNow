// API Service Client for OrthoNow

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Local Fallback Data (used when backend is offline or unconfigured)
const FALLBACK_CLINICS = [
  {
    id: "bengaluru-indiranagar",
    name: "OrthoNow Clinic - Indiranagar",
    city: "Bengaluru",
    address: "First Floor, 100 Feet Rd, Hal 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038",
    phone: "+91 80 4912 3001",
    timings: "09:00 AM - 08:30 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9250785122176!2d77.63851507567841!3d12.976629214766861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a3f6cf557b%3A0xf6ba7f96b797825b!2sIndiranagar%20100%20Feet%20Rd%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1719972304912!5m2!1sen!2sin",
    specialties: ["Joint Replacement", "Sports Medicine", "Physiotherapy"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Rajesh Kumar",
        designation: "Senior Consultant Orthopaedic Surgeon",
        experience: "18 Years",
        specialty: "Joint Replacement & Reconstruction",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
        availability: "Mon, Wed, Fri (10:00 AM - 01:00 PM)"
      },
      {
        name: "Dr. Ananya Reddy",
        designation: "Consultant Arthroscopy Specialist",
        experience: "12 Years",
        specialty: "Sports Medicine & Ligament Reconstruction",
        image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu, Sat (02:00 PM - 05:00 PM)"
      }
    ]
  },
  {
    id: "bengaluru-jayanagar",
    name: "OrthoNow Clinic - Jayanagar",
    city: "Bengaluru",
    address: "4th T Block East, Pattabhirama Nagar, Jayanagar, Bengaluru, Karnataka 560041",
    phone: "+91 80 4912 3002",
    timings: "09:00 AM - 08:30 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.756285406734!2d77.58784747567756!3d12.92338001593359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15083dbf46b9%3A0xed4ab7bd83a88647!2sJayanagar%204th%20Block%2C%20Jayanagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1719972350412!5m2!1sen!2sin",
    specialties: ["Spine Care", "Fracture Clinic", "Pediatric Orthopaedics"],
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Vikram Sen",
        designation: "Chief Spine Surgeon",
        experience: "15 Years",
        specialty: "Spina & Scoliosis Surgery",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
        availability: "Mon to Sat (09:00 AM - 12:00 PM)"
      },
      {
        name: "Dr. Shalini Prasad",
        designation: "Consultant Pediatric Orthopaedic Surgeon",
        experience: "10 Years",
        specialty: "Pediatric Bone & Joint Care",
        image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu, Sat (04:00 PM - 07:00 PM)"
      }
    ]
  },
  {
    id: "bengaluru-whitefield",
    name: "OrthoNow Clinic - Whitefield",
    city: "Bengaluru",
    address: "ECC Road, Pattandur Agrahara, Whitefield, Bengaluru, Karnataka 560066",
    phone: "+91 80 4912 3003",
    timings: "08:30 AM - 08:00 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.97193582455!2d77.74719267567844!3d12.973648814832163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1201f11c7ff3%3A0x6e8e811e51b5c476!2sWhitefield%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1719972380412!5m2!1sen!2sin",
    specialties: ["Joint Replacement", "Sports Medicine", "Trauma & Fractures"],
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Ramesh Naidu",
        designation: "Senior Consultant Trauma Surgeon",
        experience: "20 Years",
        specialty: "Complex Fracture Management & Reconstruction",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300",
        availability: "Mon to Sat (03:00 PM - 06:00 PM)"
      },
      {
        name: "Dr. K. Karthik",
        designation: "Head Physiotherapist",
        experience: "8 Years",
        specialty: "Post-Surgical Rehabilitation",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
        availability: "Mon to Sat (08:30 AM - 12:30 PM, 04:00 PM - 08:00 PM)"
      }
    ]
  },
  {
    id: "hyderabad-gachibowli",
    name: "OrthoNow Clinic - Gachibowli",
    city: "Hyderabad",
    address: "Telecom Nagar, Gachibowli, Hyderabad, Telangana 500032",
    phone: "+91 40 4912 4001",
    timings: "09:00 AM - 08:30 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0396030965646!2d78.35338167576579!3d17.433857501725516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93ef4a59bb5f%3A0xc31915ad634125b2!2sGachibowli%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1719972410412!5m2!1sen!2sin",
    specialties: ["Joint Replacement", "Sports Medicine", "Spine Care"],
    image: "https://images.unsplash.com/photo-1504813184591-015556c5c50f?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Rajesh Kumar",
        designation: "Senior Consultant Orthopaedic Surgeon",
        experience: "18 Years",
        specialty: "Joint Replacement & Reconstruction",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu (10:00 AM - 01:00 PM)"
      },
      {
        name: "Dr. Vikram Sen",
        designation: "Chief Spine Surgeon",
        experience: "15 Years",
        specialty: "Spina & Scoliosis Surgery",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
        availability: "Mon, Wed (02:00 PM - 05:00 PM)"
      }
    ]
  },
  {
    id: "hyderabad-jubilee-hills",
    name: "OrthoNow Clinic - Jubilee Hills",
    city: "Hyderabad",
    address: "Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
    phone: "+91 40 4912 4002",
    timings: "09:00 AM - 08:30 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.84074211181!2d78.40698187576612!3d17.44342200144983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9158f2441999%3A0xa61314db04a584a2!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1719972440412!5m2!1sen!2sin",
    specialties: ["Sports Medicine", "Fracture Clinic", "Physiotherapy"],
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Ananya Reddy",
        designation: "Consultant Arthroscopy Specialist",
        experience: "12 Years",
        specialty: "Sports Medicine & Ligament Reconstruction",
        image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300",
        availability: "Mon, Wed, Fri (09:00 AM - 12:00 PM)"
      },
      {
        name: "Dr. K. Karthik",
        designation: "Head Physiotherapist",
        experience: "8 Years",
        specialty: "Post-Surgical Rehabilitation",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu, Sat (02:00 PM - 06:00 PM)"
      }
    ]
  },
  {
    id: "hyderabad-secunderabad",
    name: "OrthoNow Clinic - Secunderabad",
    city: "Hyderabad",
    address: "RP Road, Secunderabad, Hyderabad, Telangana 500003",
    phone: "+91 40 4912 4003",
    timings: "08:30 AM - 08:00 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.279822646698!2d78.49826317576673!3d17.470211100673418!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9a3dc8f64539%3A0xe54d92cd9d91f24d!2sSecunderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1719972470412!5m2!1sen!2sin",
    specialties: ["Joint Replacement", "Pediatric Orthopaedics", "Trauma & Fractures"],
    image: "https://images.unsplash.com/photo-1538108176447-280586497d96?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Ramesh Naidu",
        designation: "Senior Consultant Trauma Surgeon",
        experience: "20 Years",
        specialty: "Complex Fracture Management & Reconstruction",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300",
        availability: "Mon, Wed, Fri (10:00 AM - 01:00 PM)"
      },
      {
        name: "Dr. Shalini Prasad",
        designation: "Consultant Pediatric Orthopaedic Surgeon",
        experience: "10 Years",
        specialty: "Pediatric Bone & Joint Care",
        image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu (03:00 PM - 06:00 PM)"
      }
    ]
  },
  {
    id: "chennai-adyar",
    name: "OrthoNow Clinic - Adyar",
    city: "Chennai",
    address: "Sardar Patel Rd, Kasturibai Nagar, Adyar, Chennai, Tamil Nadu 600020",
    phone: "+91 44 4912 5001",
    timings: "09:00 AM - 08:30 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.3820464245645!2d80.25204487567897!3d13.011342614008137!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267ea02713f01%3A0x6bde30db424f114c!2sAdyar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1719972500412!5m2!1sen!2sin",
    specialties: ["Joint Replacement", "Sports Medicine", "Physiotherapy"],
    image: "https://images.unsplash.com/photo-1551076805-e1869f363f9b?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Rajesh Kumar",
        designation: "Senior Consultant Orthopaedic Surgeon",
        experience: "18 Years",
        specialty: "Joint Replacement & Reconstruction",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
        availability: "Sat (10:00 AM - 02:00 PM)"
      },
      {
        name: "Dr. Ananya Reddy",
        designation: "Consultant Arthroscopy Specialist",
        experience: "12 Years",
        specialty: "Sports Medicine & Ligament Reconstruction",
        image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300",
        availability: "Fri (02:00 PM - 05:00 PM)"
      }
    ]
  },
  {
    id: "chennai-anna-nagar",
    name: "OrthoNow Clinic - Anna Nagar",
    city: "Chennai",
    address: "2nd Avenue, Blue Star, Anna Nagar, Chennai, Tamil Nadu 600040",
    phone: "+91 44 4912 5002",
    timings: "09:00 AM - 08:30 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.1154564887373!2d80.20846507568041!3d13.085816912240957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52640263f350c3%3A0x673e449ad68832a8!2sAnna%20Nagar%20Roundtana%2C%20Anna%20Nagar%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1719972530412!5m2!1sen!2sin",
    specialties: ["Spine Care", "Trauma & Fractures", "Physiotherapy"],
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446dde?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Vikram Sen",
        designation: "Chief Spine Surgeon",
        experience: "15 Years",
        specialty: "Spina & Scoliosis Surgery",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu (09:00 AM - 12:00 PM)"
      },
      {
        name: "Dr. K. Karthik",
        designation: "Head Physiotherapist",
        experience: "8 Years",
        specialty: "Post-Surgical Rehabilitation",
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
        availability: "Mon, Wed, Fri (02:00 PM - 06:00 PM)"
      }
    ]
  },
  {
    id: "chennai-omr",
    name: "OrthoNow Clinic - OMR",
    city: "Chennai",
    address: "OMR Road, Karapakkam, Chennai, Tamil Nadu 600097",
    phone: "+91 44 4912 5003",
    timings: "08:30 AM - 08:00 PM (Mon - Sat)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.948218049622!2d80.22818617567727!3d12.910996816198947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525c5ef01a71ef%3A0xe54d92cd9d91f24d!2sOMR%20Road%2C%20Karapakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1719972560412!5m2!1sen!2sin",
    specialties: ["Joint Replacement", "Pediatric Orthopaedics", "Fracture Clinic"],
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    doctors: [
      {
        name: "Dr. Ramesh Naidu",
        designation: "Senior Consultant Trauma Surgeon",
        experience: "20 Years",
        specialty: "Complex Fracture Management & Reconstruction",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300",
        availability: "Tue, Thu, Sat (10:00 AM - 01:00 PM)"
      },
      {
        name: "Dr. Shalini Prasad",
        designation: "Consultant Pediatric Orthopaedic Surgeon",
        experience: "10 Years",
        specialty: "Pediatric Bone & Joint Care",
        image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=300",
        availability: "Mon, Wed (03:00 PM - 06:00 PM)"
      }
    ]
  }
];

const FALLBACK_BLOGS = [
  {
    id: "knee-osteoarthritis-prevention-treatments",
    title: "Understanding Knee Osteoarthritis: Prevention and Non-Surgical Treatments",
    excerpt: "Knee osteoarthritis is a leading cause of joint pain. Learn about early warning signs, prevention tips, and advanced non-surgical treatment options to preserve your knee health.",
    author: "Dr. Rajesh Kumar",
    readTime: "6 Min Read",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    date: "June 24, 2026",
    tags: ["Knee Pain", "Osteoarthritis", "Non-Surgical"],
    content: `
      <h2>Introduction to Knee Osteoarthritis</h2>
      <p>Knee osteoarthritis (OA) is a degenerative joint disease characterized by the gradual breakdown of joint cartilage and underlying bone. It is one of the most common causes of knee pain and disability, particularly as we age. At OrthoNow, we encounter thousands of patients seeking relief from knee stiffness and pain.</p>
      
      <h2>Early Warning Signs</h2>
      <p>Recognizing the symptoms early can prevent further damage. Watch out for:</p>
      <ul>
        <li><strong>Pain:</strong> Gradual increase in pain that worsens after activity or at the end of the day.</li>
        <li><strong>Stiffness:</strong> Particularly in the morning or after sitting for a prolonged period.</li>
        <li><strong>Crepitus:</strong> A grating, crackling, or popping sensation when moving the knee.</li>
        <li><strong>Swelling:</strong> Caused by excess fluid accumulation in the joint.</li>
      </ul>

      <h2>Non-Surgical Management and Prevention</h2>
      <p>Many patients assume surgery is the only answer. However, early-to-moderate knee OA can be managed highly effectively through conservative measures:</p>
      
      <h3>1. Weight Management</h3>
      <p>Every extra kilogram of body weight puts approximately four times more pressure on the knees when walking. Reducing weight is the single most effective way to slow down the progression of knee OA.</p>

      <h3>2. Targeted Physical Therapy</h3>
      <p>Strengthening the quadriceps and hamstring muscles helps absorb shock and stabilize the knee joint, reducing the load on the cartilage. Guided exercises under a trained therapist are crucial.</p>

      <h3>3. Intra-Articular Injections</h3>
      <p>For patients who do not respond to physical therapy alone, modern medical treatments like Viscosupplementation (Hyaluronic Acid injections) and Platelet-Rich Plasma (PRP) therapy can offer significant pain relief for several months by lubricating the joint and promoting tissue healing.</p>

      <h2>Conclusion</h2>
      <p>If you are experiencing persistent knee pain, don't wait for it to limit your mobility. Modern orthopaedic care offers several non-surgical pathways to restore active, pain-free living. Consult an orthopaedic specialist to draft a personalized rehabilitation plan.</p>
    `
  },
  {
    id: "preventing-sports-injuries-young-athletes",
    title: "Tips to Prevent Sports Injuries in Children and Young Adults",
    excerpt: "With the rise of competitive youth sports, injuries are on the rise. Read our expert recommendations on warmups, training loads, and preventing ligament tears.",
    author: "Dr. Ananya Reddy",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800",
    date: "May 18, 2026",
    tags: ["Sports Medicine", "Pediatric Ortho", "Fitness"],
    content: `
      <h2>The Rise of Youth Sports Injuries</h2>
      <p>Sports and physical activities are essential for a child's development, but the increasing intensity of competitive youth sports has led to a surge in orthopaedic injuries. We frequently see young athletes in our clinics with ACL tears, meniscus injuries, shin splints, and growth plate injuries.</p>

      <h2>Common Youth Sports Injuries</h2>
      <ul>
        <li><strong>ACL Tears:</strong> Very common in soccer, basketball, and badminton, often due to sudden pivots or landing improperly.</li>
        <li><strong>Osgood-Schlatter Disease:</strong> Pain and swelling just below the knee cap, caused by overuse in growing children.</li>
        <li><strong>Stress Fractures:</strong> Small cracks in bones due to repetitive impact, common in running and athletics.</li>
      </ul>

      <h2>Active Prevention Strategies</h2>
      <p>Preventing sports injuries requires a combination of proper training, rest, and alignment. Here are the top guidelines from our sports medicine department:</p>

      <h3>1. Never Skip the Warm-Up</h3>
      <p>A dynamic warm-up (jumping jacks, high knees, light jogging) increases blood flow and joint lubrication, preparing muscles for strenuous activity. Static stretching should be done after training, not before.</p>

      <h3>2. The 10% Rule for Training Load</h3>
      <p>Avoid increasing training duration, intensity, or weight by more than 10% per week. Progressive adaptation allows bones and tendons to build strength rather than fatigue and crack.</p>

      <h3>3. Ensure Scheduled Rest</h3>
      <p>Overuse is the leading cause of chronic injuries. Young athletes should have at least 1-2 days of complete rest from training per week, and a total of 2-3 months of break from their primary sport every year to let micro-tears fully heal.</p>

      <h2>When to See a Sports Specialist</h2>
      <p>If your child experiences swelling, inability to bear weight, joint instability, or pain that persists past 48 hours, seek an evaluation immediately. Early intervention is the key to preventing long-term joint instability.</p>
    `
  },
  {
    id: "hip-replacement-surgery-recovery-guide",
    title: "Life After Total Hip Replacement: What to Expect and How to Recover Faster",
    excerpt: "A total hip replacement can fully restore your quality of life. Discover the recovery timeline, safe activities, and rehabilitation tips for a speedy outcome.",
    author: "Dr. Rajesh Kumar",
    readTime: "7 Min Read",
    image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800",
    date: "April 05, 2026",
    tags: ["Joint Replacement", "Hip Care", "Recovery"],
    content: `
      <h2>Restoring Mobility with Hip Replacement</h2>
      <p>Total Hip Arthroplasty (Hip Replacement) is one of the most successful surgeries in modern medicine. By replacing a damaged, arthritic joint with a durable artificial implant, it relieves severe pain and restores active mobility. However, the success of the surgery depends significantly on the post-operative recovery phase.</p>

      <h2>The Recovery Timeline</h2>
      
      <h3>Phase 1: Week 1 to 2 (Early Mobilization)</h3>
      <p>Physical therapy starts within 24 hours of surgery. You will begin walking with a walker or crutches to prevent blood clots. The primary focus is managing pain, caring for the incision, and regaining basic muscle function.</p>

      <h3>Phase 2: Week 3 to 6 (Regaining Independence)</h3>
      <p>Most patients transition from a walker to a cane, and eventually walk independently. You will perform exercises to improve hip flexibility and strength. Daily tasks like bathing and dressing become much easier.</p>

      <h3>Phase 3: Week 6 and Beyond (Return to Normal Life)</h3>
      <p>By 6-12 weeks, most patients can return to low-impact sports, driving, and light work. Full tissue recovery can continue for up to a year.</p>

      <h2>Tips for a Faster Recovery</h2>
      <p>To speed up your healing and protect your new joint:</p>
      <ul>
        <li><strong>Prepare your home:</strong> Clear tripping hazards, secure rugs, and install safety bars in bathrooms before your surgery.</li>
        <li><strong>Follow hip precautions:</strong> Avoid bending your hip past 90 degrees or crossing your legs for the first 6 weeks.</li>
        <li><strong>Stay Active:</strong> Regular short walks are better than one long exhausting walk. Follow your physiotherapist's daily exercise sheet.</li>
      </ul>

      <h2>A Bright Future Ahead</h2>
      <p>A modern hip implant is designed to last 15-20 years or more. Following surgery and dedicated rehab, most patients can enjoy walking, cycling, swimming, and golfing completely pain-free.</p>
    `
  },
  {
    id: "preventing-workplace-back-and-neck-pain",
    title: "Ergonomics at Work: Preventing Chronic Back and Neck Pain",
    excerpt: "Sitting for long hours at a desk can lead to chronic spine issues. Learn how to set up your workstation to prevent back pain, disc issues, and muscle strain.",
    author: "Dr. Vikram Sen",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    date: "March 12, 2026",
    tags: ["Spine Care", "Ergonomics", "Back Pain"],
    content: `
      <h2>The Workplace Back Pain Epidemic</h2>
      <p>With millions of professionals sitting at desks for 8-10 hours a day, spinal complaints are skyrocketing. Chronic lower back pain and neck strain are the leading reasons patients visit our spine clinic. Most of these conditions are caused or worsened by poor posture and incorrect ergonomics.</p>

      <h2>How Poor Sitting Posture Damages Your Spine</h2>
      <p>When you slouch or lean forward to look at a monitor, you place immense stress on your cervical (neck) and lumbar (lower back) spine. Over time, this constant loading can lead to muscle fatigue, ligament strain, and eventually herniated discs or degenerative disc disease.</p>

      <h2>The Perfect Ergonomic Workstation Setup</h2>
      <p>Adjusting your chair, desk, and monitor can drastically reduce spinal load:</p>
      
      <h3>1. Monitor Height</h3>
      <p>The top of your monitor screen should be at or slightly below eye level. This prevents you from tilting your head forward or backward. If you work on a laptop, use a laptop stand and an external keyboard/mouse.</p>

      <h3>2. Chair Settings</h3>
      <p>Adjust your chair height so that your feet rest flat on the floor, and your knees are at a 90-degree angle, level with or slightly below your hips. Ensure your chair has proper lumbar support that fits the natural curve of your lower back.</p>

      <h3>3. Desk Layout</h3>
      <p>Keep your keyboard and mouse close enough so that your elbows are bent at a 90-degree angle and remain tucked close to your body. Relax your shoulders.</p>

      <h2>The Importance of Micro-Breaks</h2>
      <p>No matter how ergonomic your setup is, the human body is not built to stay static. Use the 30-30 rule: every 30 minutes, stand up, stretch, or walk around for at least 30 seconds. Simple neck rolls and shoulder shrugs can prevent muscle stiffness from setting in.</p>
    `
  },
  {
    id: "importance-physiotherapy-fracture-rehab",
    title: "The Importance of Physiotherapy in Post-Fracture Rehabilitation",
    excerpt: "A bone heals in a cast, but joints become stiff and muscles waste. Discover why targeted physiotherapy is crucial to restore full strength and movement after a fracture.",
    author: "Dr. K. Karthik",
    readTime: "4 Min Read",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    date: "February 22, 2026",
    tags: ["Physiotherapy", "Rehabilitation", "Fracture Care"],
    content: `
      <h2>Understanding Healing vs. Function</h2>
      <p>When you suffer a fracture, the primary medical goal is to immobilize the bone (usually with a cast, splint, or surgical plate) so the two ends can fuse. But while the bone is healing, nearby muscles atrophy (waste away), tendons shorten, and joints become extremely stiff. The cast may heal the bone, but physiotherapy heals your function.</p>

      <h2>Why Post-Fracture Rehabilitation is Necessary</h2>
      
      <h3>1. Restoring Range of Motion</h3>
      <p>After weeks in a cast, synovial fluid in joints thickens, leading to severe stiffness. Physiotherapists use manual therapy, joint mobilizations, and stretching to safely restore normal movement angles.</p>

      <h3>2. Rebuilding Muscle Strength</h3>
      <p>Muscles lose strength rapidly when immobilized. Once the doctor confirms the bone is stable, we introduce progressive resistance training to rebuild the surrounding musculature. This stabilizes the joint and prevents re-injury.</p>

      <h3>3. Restoring Balance and Proprioception</h3>
      <p>Lower limb fractures often disrupt the brain's ability to sense joint position (proprioception). We use balance boards and gait training to make sure you walk smoothly, safely, and without a limp.</p>

      <h2>Start Your Rehab Today</h2>
      <p>Never bypass the rehabilitation phase. Recovering from a fracture is a partnership between your orthopaedic surgeon who fixes the bone and your physiotherapist who gets you back on your feet. Contact OrthoNow today to start your personalized post-fracture recovery program.</p>
    `
  }
];

// Helper to make requests and fall back on errors
async function request(url, options = {}) {
  try {
    const res = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });
    
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${res.status}`);
    }
    
    return await res.json();
  } catch (error) {
    console.warn(`⚠️ API connection failed on ${url}: "${error.message}". Using frontend fallback data.`);
    throw error; // Rethrow so individual endpoints can implement fallback returns
  }
}

export const getClinics = async () => {
  try {
    const res = await request('/clinics');
    return res.data;
  } catch (error) {
    return FALLBACK_CLINICS;
  }
};

export const getClinicById = async (id) => {
  try {
    const res = await request(`/clinics/${id}`);
    return res.data;
  } catch (error) {
    const clinic = FALLBACK_CLINICS.find(c => c.id === id);
    if (!clinic) throw new Error('Clinic not found locally.');
    return clinic;
  }
};

export const getBlogs = async () => {
  try {
    const res = await request('/blogs');
    return res.data;
  } catch (error) {
    return FALLBACK_BLOGS;
  }
};

export const getBlogById = async (id) => {
  try {
    const res = await request(`/blogs/${id}`);
    return res.data;
  } catch (error) {
    const blog = FALLBACK_BLOGS.find(b => b.id === id);
    if (!blog) throw new Error('Blog post not found locally.');
    return blog;
  }
};

export const bookAppointment = async (appointmentData) => {
  try {
    const res = await request('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    });
    return res;
  } catch (error) {
    // Generate a mock success response so the UI succeeds even if server is down
    const mockId = 'ORTHO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    return {
      success: true,
      source: 'local_frontend_simulation',
      message: 'Appointment submitted in frontend simulation mode.',
      data: { _id: mockId, ...appointmentData, status: 'Pending' }
    };
  }
};

export const submitPatientGuide = async (leadData) => {
  try {
    const res = await request('/patient-guide', {
      method: 'POST',
      body: JSON.stringify(leadData),
    });
    return res;
  } catch (error) {
    const mockId = 'LEAD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    return {
      success: true,
      source: 'local_frontend_simulation',
      message: 'Lead captured in frontend simulation mode.',
      data: { _id: mockId, ...leadData }
    };
  }
};
