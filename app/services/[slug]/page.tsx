'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Settings, Ruler, Wrench, Shield, Layers, Layout, Box, Wind,
  CheckCircle2, ArrowRight, ArrowLeft, ShieldCheck, Sun, Grid, Hammer
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './ServicePage.module.css';

// ── Service Data Definition ──────────────────────────
const servicesData: Record<string, any> = {
  'sheet-bending': {
    title: 'Sheet Metal Bending & Press Brake Forming in U.A.E',
    subtitle: 'Precision CNC Bending & Forming',
    icon: <Settings size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.jpg',
    desc: 'With 10 TRUMPF press brakes operating 16 hours a day, we at Bond Metal L.L.C have the capability to achieve the impossible...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          With <strong>10 TRUMPF press brakes operating 16 hours a day</strong>, we at Bond Metal L.L.C have the capacity to achieve the impossible. Our high-precision equipment, operated by exceptionally skilled technicians and engineers, has successfully produced some of the most intricate and precise metal fabricated parts imaginable across the UAE.
        </p>
        <p className={styles.secDesc}>
          Our advanced CNC bending division handles a vast spectrum of materials ranging from mild steel and aluminum to stainless steel and premium exotic alloys. By combining European manufacturing technology with robust engineering protocols, we guarantee zero-tolerance precision that perfectly caters to high-compliance industries such as architectural facades, automotive, aerospace, and heavy industrial machinery.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          What We Can Do?
        </h3>
        <p className={styles.secDesc}>
          Our facility is engineered for both massive scalability and microscopic precision. Our full capabilities include:
        </p>
        
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}>Our raw tonnage capacity extensively <strong>ranges from 36 to 250 tons</strong>, easily accommodating both light-gauge delicate work and heavy structural plate forming.</li>
          <li style={{ marginBottom: '10px' }}>We utilize advanced <strong>stage bending</strong> methodologies to drastically increase overall productivity on complex, multi-angled parts.</li>
          <li style={{ marginBottom: '10px' }}>Lightning-fast bending times are achieved thanks to our ultra high-speed electric and hydraulic rams.</li>
          <li style={{ marginBottom: '10px' }}>Our <strong>Angle Controlled Bending (ACB)</strong> systems utilize integrated laser and hard tooling sensors. This compensates in real-time for any variations in sheet thickness, grain direction, and material tensile strength, ensuring 100% accurate and consistent bend angles every time.</li>
          <li style={{ marginBottom: '10px' }}>All our heavy-duty brakes are fully <strong>CNC-controlled and digitally networked</strong>, directly integrating with our CAD division to ensure maximum design flexibility, rapid setup, and flawless repeatability.</li>
          <li style={{ marginBottom: '10px' }}>We utilize responsive, independent <strong>6-axis back gauges</strong> to process highly challenging geometric folds safely and accurately.</li>
          <li style={{ marginBottom: '10px' }}>Our TRUMPF machines effortlessly handle <strong>up to 10-foot bending lengths</strong> and feature an extended stroke capacity of up to 14 inches for deep box and wide part bending.</li>
          <li style={{ marginBottom: '10px' }}>Integrated <strong>Ergonomic lift assists</strong> help dramatically improve part accuracy while safely supporting our technicians when manipulating massive, heavy-gauge sheets.</li>
          <li style={{ marginBottom: '10px' }}><strong>Lower bed die shifting</strong> allows us to execute precise hemming and pressing operations entirely within a single setup, rapidly cutting down lead times.</li>
          <li style={{ marginBottom: '10px' }}>We utilize proprietary <strong>automated die bed crowning</strong> for undeniably perfect bend accuracy across the entire linear length of the metal.</li>
          <li style={{ marginBottom: '10px' }}>A massive, in-house selection of standard and bespoke custom tooling is permanently available on our shop floor.</li>
        </ul>
        
        <p className={styles.secDesc} style={{ color: 'var(--gold)', marginTop: '2.5rem', fontWeight: 500 }}>
          Bond Metal L.L.C guarantees unmatched speed, accuracy, and reliability. Partner with us for your most demanding metal bending requirements in Dubai, Abu Dhabi, and the rest of the Middle East.
        </p>
      </>
    ),
    features: ['10 TRUMPF Press Brakes', 'Angle Controlled Bending (ACB)', '6-Axis CNC Networking', '10-Foot Bending Length'],
    benefits: ['Reduced material waste', 'Short lead times', 'Flawless structural integrity', 'Zero-tolerance precision']
  },
  'sheet-rolling': {
    title: 'Sheet Rolling and Break Forming in Abu Dhabi UAE',
    subtitle: 'Foremost company for steel plate and structural rolling',
    icon: <Ruler size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.38.jpg',
    desc: 'Sheet Rolling division is the foremost company for steel plate rolling, brake forming, and structural steel rolling in Abu Dhabi...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          The Sheet Rolling division at <strong>Bond Metal Fabrication L.L.C</strong> is established as the foremost operation for heavy steel plate rolling, high-tonnage brake forming, and complex structural steel rolling in Abu Dhabi. We cater exclusively to customers who require immense, heavy-duty steel plate components, offering a complete and meticulous range of industrial services. 
        </p>
        <p className={styles.secDesc}>
          Our engineering assistance extends far beyond Abu Dhabi—delivering flawlessly rolled products to industrial customers across Dubai, Qatar, Bahrain, Iran, and various other locations requiring entirely unique structural solutions for their custom mega-projects. We pride ourselves on exceptionally timely delivery schedules and continually surpassing our customer expectations.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Heavy Duty Steel Plate Rolling Capabilities
        </h3>
        <p className={styles.secDesc}>
          Our sprawling facility is equipped with top-tier 3-roll and 4-roll plate bending machines capable of shaping immensely thick material plates into perfect cylinders, pipe segments, and heavy industrial cones. Our focus is squarely on sectors that demand zero-defect tolerances such as pressure vessel manufacturing, oil & gas storage tanks, and heavy architectural frameworks. 
        </p>
        <p className={styles.secDesc}>
          From massive-scale curvature to tight-radius cylinders, our machinery exerts controlled pressure ensuring that the structural integrity and grain structure of the steel remain completely uncompromised.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Precision Brake Forming & Structural Bending
        </h3>
        <p className={styles.secDesc}>
          As a result of our decades of combined engineering experience in the UAE, Bond Metal is uniquely equipped to handle profound structural steel profiles including I-Beams, H-Beams, structural channels, and robust angle irons. By utilizing specialized stretching and compression techniques, we eliminate the structural warping typically associated with heavy plate forming.
        </p>
        
        <p className={styles.secDesc}>
          Our team comprises highly skilled and talented metalworking employees who consistently produce top-notch, reliable products. Furthermore, our dedicated Quality Assurance Engineers meticulously monitor, test, and inspect the structural quality of our pieces through various stages of production. This guarantees all final products meet stringent international standards and keep our Dubai footprint continually growing out of pure customer satisfaction.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Across the U.A.E & The Middle East
        </h3>
        <p className={styles.secDesc}>
          At Bond Metal, our ultimate aim is to unequivocally be our customer’s preferred choice for steel plate rolling and structural fabrication. We are always striving to offer high-quality engineering services across the Middle East. The primary regions in the UAE where we frequently deploy our rolled structural assets include:
        </p>
        
        <ul style={{ listStyleType: 'circle', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li><strong>Abu Dhabi</strong> (Headquarter Operations & Primary Logistics)</li>
          <li><strong>Dubai</strong> (Commercial & High-Rise Operations)</li>
          <li><strong>Sharjah</strong></li>
          <li><strong>Ajman</strong></li>
          <li><strong>Ras Al Khaimah</strong></li>
          <li><strong>Fujairah</strong></li>
          <li><strong>Umm Al Quwain</strong></li>
        </ul>
      </>
    ),
    features: [
      '3-Roll & 4-Roll Heavy Plate Bending',
      'Cylinder, Cone, and Pipe Segment Rolling',
      'Multi-Stage Quality Inspections',
      'Export throughout Middle East (Qatar, Bahrain)'
    ],
    benefits: ['Highest quality products', 'Decades of UAE experience', 'Custom project solutions', 'Zero-defect tolerances']
  },
  'brackets-fabrication': {
    title: 'Brackets Fabrication',
    subtitle: 'Personalized Metal Bracket Manufacturing',
    icon: <Wrench size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.3.jpg',
    desc: 'Bond Metal L.L.C has the proficiency to satisfy your personalized metal bracket manufacturing requirements. We provide precisely manufactured brackets in just a matter of days through our state-of-the-art metal 3D printing, advanced CNC machining, sheet metal fabrication, and laser cutting.',
    features: [
      'Custom metal brackets, mounts, or base plates',
      'State-of-the-art metal 3D printing & CNC machining',
      'Laser cutting & sheet metal fabrication',
      'Instant quoting system via CAD file upload',
      'Hundreds of materials available (aluminum, SS, copper, titanium)'
    ],
    benefits: ['Fast turnaround times', 'Extensive material choice', 'Direct shipping across Middle East', 'Exact precision mapping']
  },
  'stainless-steel-fabrication': {
    title: 'Stainless Steel Fabrication in Abu Dhabi & Dubai UAE',
    subtitle: 'Premium Architectural & Industrial Solutions',
    icon: <Shield size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.3.jpg',
    desc: 'Bond Metal Fabrication L.L.C is highly regarded as a premier stainless steel fabrication expert across the UAE, delivering unmatched durability...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          <strong>Bond Metal Fabrication L.L.C</strong> is highly regarded as a premier stainless steel fabrication expert across Dubai, Abu Dhabi, and the broader UAE. Renowned for its unmatched durability, remarkable corrosion resistance, and sleek modern aesthetic, stainless steel requires specialized engineering expertise to manipulate flawlessly. Our teams bring decades of dedicated metalworking experience to every project.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Precision Fabrication & Advanced Welding
        </h3>
        <p className={styles.secDesc}>
          Working with stainless steel requires precise temperature control and pristine environments to prevent contamination and warping. Our dedicated stainless floor operates state-of-the-art CNC laser cutting, press brake forming, and multi-axis machining tools. 
        </p>
        <p className={styles.secDesc}>
          Crucially, we employ masterful <strong>TIG (Tungsten Inert Gas) and MIG welding</strong> techniques. Our certified welders ensure seamless, highly structural joins that are subsequently polished to absolute perfection, leaving zero traces of the fabrication process.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          High-Compliance Sectors We Serve
        </h3>
        <p className={styles.secDesc}>
          We utilize various grades of stainless steel—primarily <strong>Grade 304, Grade 316, and ultra-low carbon 316L</strong>—to satisfy the rigorous demands of specialized industries:
        </p>
        
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}><strong>Hospitality & Commercial Kitchens:</strong> Food-grade fabrication for sanitary prep tables, extraction hoods, custom vats, and hygienic enclosures that are exceptionally easy to sanitize.</li>
          <li style={{ marginBottom: '10px' }}><strong>Medical & Pharmaceutical:</strong> Ultra-clean room components, laboratory benches, and storage units designed with zero-porosity surfaces to prevent bacterial buildup.</li>
          <li style={{ marginBottom: '10px' }}><strong>Marine & Offshore:</strong> Utilizing marine-grade 316L steel enriched with molybdenum to actively resist chloride and saltwater corrosion in the UAE’s humid coastal environments.</li>
          <li style={{ marginBottom: '10px' }}><strong>Luxury Architecture:</strong> High-end aesthetic components including custom skirting, elevator cladding, building facades, and decorative lobby installations.</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Masterful Surface Finishing
        </h3>
        <p className={styles.secDesc}>
          The true value of stainless steel lies in its visual presentation. Bond Metal L.L.C houses a complete finishing department capable of executing any desired texture. From classic <strong>brushed and satin linear finishes</strong> that hide fingerprints in high-traffic areas, to flawless <strong>No. 8 Mirror polishes</strong> that provide breathtaking architectural reflections, we deliver perfection.
        </p>

        <p className={styles.secDesc} style={{ color: 'var(--gold)', marginTop: '2.5rem', fontWeight: 500 }}>
          Partner with Bond Metal L.L.C for your bespoke stainless steel manufacturing needs across Abu Dhabi, Dubai, Sharjah, and the expansive Middle East region.
        </p>
      </>
    ),
    features: ['Grade 304 & 316L Marine Steel', 'Precision TIG/MIG Welding', 'Food & Medical Grade Sanitary Prep', 'Mirror #8 & Satin Brushing'],
    benefits: ['Zero-porosity hygienic surfaces', 'Exceptional rust resistance', 'Decades of structural lifespan', 'Unmatched aesthetic luxury']
  },
  'glass-fabrication': {
    title: 'Glass Fabrication in Abu Dhabi & UAE',
    subtitle: 'Innovative & High-Quality Glass Solutions',
    icon: <Layers size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/CP-22-1-1024x972.webp',
    desc: 'Bond Metal L.L.C Fabrication is a premier glass and aluminum company based in Dubai...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          Bond Metal L.L.C Fabrication is a premier glass and aluminum company based in Dubai, serving the entire UAE. Since its inception in 2008, the company has quickly earned a reputation as a trusted name in Glass Fabrication in Abu Dhabi & UAE. With over a decade of experience, we specialize in delivering innovative and high-quality glass and aluminum solutions for residential, commercial, and industrial projects.
        </p>
        <p className={styles.secDesc}>
          Our extensive range of services is designed to meet the diverse needs of our clients. We offer exceptional window and door glass repair and replacement, frameless shower enclosures, office and kitchen glass partitions, custom mirrors, and aluminum work. Whether it’s a small-scale residential project or a large commercial development, Bond Metal provides precise, high-end results with professionalism.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Our Comprehensive Range of Glass Fabrication Services in Abu Dhabi & UAE
        </h3>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Window and Door Glass Repair and Replacement</h4>
        <p className={styles.secDesc}>
          We offer quick and efficient glass repair and replacement services for windows and doors, ensuring both functionality and aesthetic appeal. Our Glass Fabrication in Abu Dhabi & UAE services help maintain the security, energy efficiency, and appearance of your property with durable solutions.
        </p>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Frameless Shower Enclosures</h4>
        <p className={styles.secDesc}>
          Our frameless shower enclosures bring a sleek, modern design to your bathroom. Each enclosure is tailored to fit your exact dimensions, delivering a stylish and functional solution with expert Glass Fabrication in Abu Dhabi & UAE.
        </p>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Office Glass Partitions</h4>
        <p className={styles.secDesc}>
          Enhance your office space with our high-quality glass partitions. Designed to foster an open, bright, and productive workspace, our Glass Fabrication in Abu Dhabi & UAE ensures top-tier craftsmanship and aesthetic appeal for modern office environments.
        </p>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Kitchen Glass Partitions</h4>
        <p className={styles.secDesc}>
          We specialize in designing glass partitions that seamlessly divide kitchen spaces while maintaining an open and contemporary atmosphere. Our Glass Fabrication in Abu Dhabi & UAE ensures a stylish and practical solution for your home or office kitchen.
        </p>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Custom Mirrors</h4>
        <p className={styles.secDesc}>
          From basic mirrors to intricate, custom designs, our mirror solutions enhance both decor and functionality. Through Glass Fabrication in Abu Dhabi & UAE, we offer high-quality, tailor-made mirrors to meet your design preferences.
        </p>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Aluminum Work</h4>
        <p className={styles.secDesc}>
          In addition to glass fabrication, we provide comprehensive aluminum services, including durable, stylish aluminum frames, facades, and cladding solutions. Our Glass Fabrication in Abu Dhabi & UAE is complemented by expertly crafted aluminum work to complete your project with lasting quality and elegance
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Advantages of Glass Fabrication
        </h3>
        <p className={styles.secDesc}>
          Glass Fabrication in Abu Dhabi & UAE offers a wide range of versatile solutions for both residential and commercial applications. Glass can be used in windows, doors, partitions, shower enclosures, and mirrors, providing both functional and aesthetic benefits. With expert glass fabrication, these elements can enhance any space by adding elegance and practicality.
        </p>
        <p className={styles.secDesc}>
          The use of glass in a space permits the entry of natural light, thus decreasing the requirement for artificial lighting and creating a more comfortable and energy-efficient atmosphere. This is particularly advantageous for those seeking to establish a bright, open, and welcoming environment.
        </p>
        <p className={styles.secDesc}>
          Utilizing glass in any environment allows natural light to flow in, reducing the need for artificial lighting and creating an energy-efficient, comfortable atmosphere. Through Glass Fabrication in Abu Dhabi & UAE, property owners can achieve bright, open, and inviting spaces that enhance both functionality and visual appeal.
        </p>
        <p className={styles.secDesc}>
          Glass is a highly durable material, making it ideal for Glass Fabrication in Abu Dhabi & UAE. It can withstand regular use and exposure to the elements, while being easy to clean and maintain. This durability and low maintenance help customers save time and money over the long term, making glass a smart investment.
        </p>
        <p className={styles.secDesc}>
          Glass is also an eco-friendly option, as it is fully recyclable and retains its properties even after recycling. This factor can be crucial for those looking to minimize their carbon footprint.
        </p>
        <p className={styles.secDesc} style={{ color: 'var(--gold)', marginTop: '2rem' }}>
          <strong>Our Glass Fabrication and Glass Installation Services Are Available in Abu Dhabi, Dubai, Sharjah, Ajman & All over the UAE as well.</strong>
        </p>
      </>
    ),
    features: [
      'Window and Door Glass Repair and Replacement',
      'Modern Frameless Shower Enclosures',
      'High-quality Office & Kitchen Glass Partitions',
      'Custom mirror designs and tailor-made solutions',
      'Comprehensive Aluminum frames, facades, and cladding'
    ],
    benefits: ['Enhanced natural lighting', 'High durability and easy maintenance', 'Eco-friendly, 100% recyclable material', 'Versatile and aesthetic applications']
  },
  'aluminium-fabrication': {
    title: 'Aluminium Fabrication Abu Dhabi & UAE',
    subtitle: 'Superior Aluminium Fabrication Services',
    icon: <Layout size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/CP-22-2-1024x971.webp',
    desc: 'BOND METAL FABRICATION LLC is recognized as a leading provider of aluminium fabrication services in Abu Dhabi, Dubai, and across the UAE...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          At BOND METAL FABRICATION LLC, we are proud to be recognized as one of the leading providers of aluminium fabrication services in Abu Dhabi, Dubai, and across the UAE. Our reputation has been built on a solid foundation of impeccable workmanship, unparalleled service, and commitment to our clients.
        </p>
        <p className={styles.secDesc}>
          Our team is proficient in utilizing state-of-the-art machinery to fabricate superior aluminium products. Our advanced tools, including CNC machines, TIG/MIG welding equipment, and precision cutting tools, enable us to work with exceptional accuracy and efficiency.
        </p>
        <p className={styles.secDesc}>
          The process of creating final products from aluminum involves cutting, shaping, and molding the material. Aluminium is a widely used choice for fabrication due to its properties such as being lightweight, corrosion-resistant, strong, non-sparking, non-magnetic and easy to work with. Additionally, its non-toxic nature makes it suitable for use in food preparation equipment and its reflective and non-combustible characteristics make it popular in lighting fixtures. Aluminum is also an environmentally friendly option as it can be easily recycled.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Advantages of Our Aluminium Fabrication
        </h3>
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}>Our Aluminums are very a lightweight material, which can be an important consideration for certain applications, such as in transportation or construction. This means that it is easy to transport and handle, which can save time and labor costs.</li>
          <li style={{ marginBottom: '10px' }}>This is highly resistant to corrosion, making it an ideal choice for outdoor or harsh environments. This can be especially beneficial for customers who will be using the finished product in areas with high humidity, saltwater, or other corrosive elements.</li>
          <li style={{ marginBottom: '10px' }}>Best strong and durable material, which can provide long-term performance and value for the customer. It is also non-sparking and non-magnetic, making it safe for use in certain industries such as healthcare, pharmaceutical, food and aerospace.</li>
          <li style={{ marginBottom: '10px' }}>Lighter and more eco-friendly material.</li>
          <li style={{ marginBottom: '10px' }}>It is 100% recyclable and can be recycled without losing any of its properties. This can be an important consideration for customers who are looking to reduce their environmental impact.</li>
          <li style={{ marginBottom: '10px' }}>Our Aluminums are very relatively easy to work with and is versatile, which can make it more cost-effective and efficient for the customer. This can reduce lead times and costs associated with fabrication, and improve the final product quality.</li>
        </ul>

        <p className={styles.secDesc} style={{ marginTop: '2rem' }}>
          Whether you require intricate architectural structures, durable machinery parts, or custom aluminium fixtures, BOND METAL FABRICATION LLC is your trusted partner in Abu Dhabi, Dubai, and throughout the UAE. We welcome the opportunity to bring your vision to life with our expert fabrication services.
        </p>
      </>
    ),
    features: ['Advanced CNC Machining', 'TIG/MIG Welding', 'Anti-Corrosive Treatments', 'Custom Intricate Architectural Structures'],
    benefits: ['Eco-friendly properties', 'Cost-effective processing', 'Exceptional durability', 'Versatile applications']
  },
  'bollard-design': {
    title: 'Best Bollard Design and Manufacture in Abu Dhabi & UAE',
    subtitle: 'Safety & Perimeter Protection',
    icon: <Box size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.jpg',
    desc: 'Bond Metal L.L.C specializes in Bollard Design and Manufacture in Abu Dhabi & UAE, offering a diverse range of bollards...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          Bond Metal L.L.C specializes in Bollard Design and Manufacture in Abu Dhabi & UAE, offering a diverse range of bollards under its physical protection product line. Our bollards not only provide physical security but also enhance the aesthetic appeal of architecture and streetscapes.
        </p>
        <p className={styles.secDesc}>
          We offer a wide selection of bollards in various materials, designs, and protection levels, all customizable to complement your property’s architecture and landscape. These include stainless steel, mild steel, galvanized steel, wrought iron, wood, concrete, PVC, and polycarbonate bollards, available in custom sizes and finishes like mirror, satin, and rustic.
        </p>
        <p className={styles.secDesc}>
          As a leader in Bollard Design and Manufacture in Abu Dhabi & UAE, Bond Metal L.L.C also provides PAS68 crash-rated bollards, including fixed and hydraulic telescopic models, as well as fold-down, retractable, and removable bollards that can be manually or remotely operated.
        </p>
        <p className={styles.secDesc}>
          With an in-house design and development team, Bond Metal L.L.C offers tailored solutions for Bollard Design and Manufacture in Abu Dhabi & UAE, using special-grade materials and coatings to ensure long-lasting durability and security. Contact us today to learn more about our bollards for deterrence, segregation, demarcation, perimeter protection, and counter-terrorism—all at competitive prices with fast delivery times.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Our Bollard Features
        </h3>
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}>They offer robust protection against harsh weather and chemical exposure.</li>
          <li style={{ marginBottom: '10px' }}>Provide reliable security and locking mechanisms.</li>
          <li style={{ marginBottom: '10px' }}>Cost-effective and simple to install.</li>
          <li style={{ marginBottom: '10px' }}>Can be easily removed and locked.</li>
          <li style={{ marginBottom: '10px' }}>Reflective tapes are applied on the surface for warning purposes.</li>
          <li style={{ marginBottom: '10px' }}>Available in a range of shapes and sizes.</li>
          <li style={{ marginBottom: '10px' }}>Avoid clutter around storefronts by using bollards.</li>
          <li style={{ marginBottom: '10px' }}>Provide a comprehensive anti-theft system.</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          High-Grade Materials
        </h3>
        <p className={styles.secDesc}>
          We manufacture bollards using stainless steel, which offers resistance to wear and corrosion. Also, we manufacture bollards using stainless steel and mild steel, utilizing Grades such as 316, 316L, and 304. These grades contain molybdenum, an alloy that enhances resistance to chloride environments and meet USA standards for stainless steel grating.
        </p>
        <p className={styles.secDesc}>
          <strong>SS 304</strong> is a widely used grade of stainless steel, with 16 to 24% chromium, 35% nickel, small amounts of manganese and carbon. The most commonly used type of SS 304 is 18-8, with a 18% chromium and 8% nickel ratio.
        </p>
        <p className={styles.secDesc}>
          <strong>SS 316 and 316L</strong> are the second most commonly used type of stainless steel, with similar properties to SS 304, but with the addition of 2 to 3% molybdenum for resistance against industrial solvents.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Check Our Various Types of Bollards:
        </h3>
        <ul style={{ listStyleType: 'none', color: 'var(--silver)', paddingLeft: '0', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '5px' }}>✓ BNB 7180 Asset Protection Bollard</li>
          <li style={{ marginBottom: '5px' }}>✓ BNB 7181 Asset Protection Bollards</li>
        </ul>
      </>
    ),
    features: ['Fixed & Hydraulic Telescopic Models', 'PAS68 Crash-Rated Bollards', 'High-Grade SS 304 & 316L', 'Reflective Tapes for Warning'],
    benefits: ['Counter-Terrorism Security', 'Weather & Chemical Resistance', 'Cost-effective installation', 'Aesthetic streetscape enhancement']
  },
  'canopy-fabrication': {
    title: 'Canopy Manufacture and Supplier in Abu Dhabi Dubai UAE',
    subtitle: 'Protective Entrance & Shelter Solutions',
    icon: <Wind size={48} />,
    image: 'https://bondmetal.ae/wp-content/uploads/2023/02/WhatsApp-Image-2023-02-26-at-16.39.38.jpg',
    desc: 'Bond Metal Fabrication L.L.C specializes in manufacturing and supplying top-grade canopies...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          Bond Metal Fabrication L.L.C is a reputable company in UAE that specializes in manufacturing and supplying top-grade canopies for both commercial and personal use. With years of experience in the industry, we have established ourselves as a leading firm known for our commitment to quality, high structural integrity, and efficiency.
        </p>

        <p className={styles.secDesc}>
          We offer a wide range of canopies that are not only highly functional but also visually appealing architectural centerpieces. By making use of the finest materials—such as structural steel, graded aluminium, and premium tensile fabric—we construct designs that cater to varying aesthetic tastes and rigorous structural demands.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Comprehensive Design and Customization
        </h3>
        <p className={styles.secDesc}>
          Every project is unique, and our team of experts assists with custom CAD designs, engineering calculations, and seamless installation. We ensure that our clients receive a canopy structure meticulously tailored to their space, offering the best value for their investment. From modern glass entrance canopies to expansive outdoor shade structures, Bond Metal is the perfect choice for executing complex architectural visions.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Why Choose Our Metal Canopies?
        </h3>
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}><strong>Harsh Weather Resilience:</strong> Built to withstand the UAE's intense UV rays, heat, and seasonal atmospheric conditions.</li>
          <li style={{ marginBottom: '10px' }}><strong>Material Excellence:</strong> We integrate powder-coated aluminium, rust-resistant stainless steel, laminated glass, and high-tensile fabrics.</li>
          <li style={{ marginBottom: '10px' }}><strong>Architectural Aesthetics:</strong> Enhances the facade and visual footprint of commercial establishments, hotels, and luxury private villas.</li>
          <li style={{ marginBottom: '10px' }}><strong>Turnkey Solutions:</strong> From concept and 3D modeling to structural foundation execution and final finishing.</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Signature Canopy Projects
        </h3>
        <p className={styles.secDesc}>
          We take pride in our extensive portfolio, which includes landmark installations and challenging structural feats across the Emirates:
        </p>
        <ul style={{ listStyleType: 'circle', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}><strong>60-Meter Entrance Canopy for Hotel Tower:</strong> A massive spanning structure engineered for an elegant passenger drop-off zone.</li>
          <li style={{ marginBottom: '10px' }}><strong>Vida Dubai Mall:</strong> High-end architectural canopy and shading solutions integrated with main structural elements.</li>
          <li style={{ marginBottom: '10px' }}><strong>ACP Cladding Works in Abu Dhabi:</strong> Fusing durable aluminium composite panels into our canopy designs for seamless facade continuation.</li>
        </ul>

        <p className={styles.secDesc} style={{ color: 'var(--gold)', marginTop: '2.5rem', fontWeight: 500 }}>
          Our Canopy Manufacturing and Installation Services Are Available in Abu Dhabi, Dubai, Sharjah, Ajman & All over the UAE.
        </p>
      </>
    ),
    features: ['Tensile Fabric Slabs', 'Glass Canopies', 'Structural Steel Frames', 'Integrated Lighting'],
    benefits: ['Sun & Rain protection', 'Entrance aesthetics', 'Property value addition', 'Structural safety']
  },
  'handrails-bollards-installation': {
    title: 'Fabrication and Installation of Handrails and Bollards',
    subtitle: 'Dubai and Abu Dhabi Safety & Architectural Protection',
    icon: <ShieldCheck size={48} />,
    image: 'https://images.unsplash.com/photo-1541123437800-4713da3629f1?w=1200&q=80',
    desc: 'The #Fabrication and Installation of Handrails and Bollards – Dubai and Abu Dhabi plays a crucial role in urban infrastructure, building safety, and access control...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          The #Fabrication and Installation of Handrails and Bollards – Dubai and Abu Dhabi plays a crucial role in urban infrastructure, building safety, and access control. Whether it’s a commercial building, residential complex, public facility, or industrial site, handrails and bollards serve as vital components for security, safety, and functionality.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          What Are Handrails and Bollards?
        </h3>
        
        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Handrails:</h4>
        <p className={styles.secDesc}>
          Handrails are structural support systems designed to offer stability and safety, particularly along staircases, ramps, balconies, and walkways. In both public and private buildings, #handrail installation is essential to meet safety regulations and enhance user comfort.
        </p>
        <p className={styles.secDesc} style={{ marginBottom: '10px' }}>They can be fabricated using a variety of materials including:</p>
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '5px' }}><strong>Stainless steel:</strong> modern and rust-resistant</li>
          <li style={{ marginBottom: '5px' }}><strong>Aluminium:</strong> lightweight and durable</li>
          <li style={{ marginBottom: '5px' }}><strong>Glass + Metal combinations:</strong> for premium architectural projects</li>
          <li style={{ marginBottom: '5px' }}><strong>Mild steel with powder coating:</strong> suitable for high-durability needs</li>
        </ul>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Bollards:</h4>
        <p className={styles.secDesc}>
          Bollards are short, sturdy posts installed to control traffic, restrict unauthorized access, and protect people and property. In cities like Dubai and Abu Dhabi, #bollard installation is widely used around malls, government buildings, sidewalks, and parking zones.
        </p>
        <p className={styles.secDesc} style={{ marginBottom: '10px' }}>Common types include:</p>
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '5px' }}><strong>Fixed Bollards:</strong> permanent traffic barriers</li>
          <li style={{ marginBottom: '5px' }}><strong>Removable Bollards:</strong> for flexible access control</li>
          <li style={{ marginBottom: '5px' }}><strong>Automatic/Retractable Bollards:</strong> used in high-security areas</li>
          <li style={{ marginBottom: '5px' }}><strong>Decorative Bollards:</strong> combining safety with architectural design</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Importance of Professional Fabrication and Installation
        </h3>
        <p className={styles.secDesc}>
          In the UAE, where public safety and building compliance are paramount, ensuring quality #fabrication and installation of handrails and bollards is critical. A professionally installed system offers:
        </p>
        <ul style={{ listStyleType: 'none', color: 'var(--silver)', paddingLeft: '0', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '10px' }}>✅ Enhanced safety for pedestrians and building occupants</li>
          <li style={{ marginBottom: '10px' }}>✅ Controlled access and vehicle restriction</li>
          <li style={{ marginBottom: '10px' }}>✅ Structural integrity that withstands heavy use and harsh weather</li>
          <li style={{ marginBottom: '10px' }}>✅ Long-lasting, low-maintenance solutions</li>
          <li style={{ marginBottom: '10px' }}>✅ Compliance with local building codes and ADA accessibility standards</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Applications in Dubai & Abu Dhabi Projects
        </h3>
        <p className={styles.secDesc}>Our handrail and bollard solutions are widely implemented in:</p>
        <ul style={{ listStyleType: 'circle', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Commercial buildings and shopping malls</li>
          <li>Hotels and residential towers</li>
          <li>Hospitals and educational institutions</li>
          <li>Industrial zones and logistics hubs</li>
          <li>Public parks, walkways, and transportation terminals</li>
        </ul>
      </>
    ),
    features: ['Fixed & Removable Bollards', 'Decorative Handrails', 'Impact Resistance Testing', 'Corrosion-Free Anchoring'],
    benefits: ['Enhanced site security', 'Professional aesthetic', 'Pedestrian safety', 'Long-term durability']
  },
  'car-park-shade': {
    title: 'Fabrication and Installation of Car Park Shade and Tensile Shade Structure',
    subtitle: 'Advanced Climate Protection & Aesthetics',
    icon: <Sun size={48} />,
    image: 'https://images.unsplash.com/photo-1470723710355-95304d8aece4?w=1200&q=80',
    desc: 'In the intense climate of the UAE, sun protection is not a luxury—it’s a necessity. Our Fabrication and Installation of Car Park Shade offers durable shading solutions...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          In the intense climate of the UAE, sun protection is not a luxury—it’s a necessity. Our <strong>Fabrication and Installation of Car Park Shade and Tensile Shade Structure – Dubai and Abu Dhabi</strong> offers durable, modern, and efficient shading solutions designed to withstand extreme temperatures, continuous UV exposure, and occasional harsh weather. 
        </p>
        <p className={styles.secDesc}>
          At Bond Metal L.L.C, our custom-engineered shade structures serve both highly functional and aesthetic purposes across residential, commercial, and government sectors. From preventing thermal damage to vehicle interiors to providing comfortable cooling zones, our structures are built to perform year-round while seamlessly matching surrounding architecture.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Car Park Shade Fabrication & Installation
        </h3>
        <p className={styles.secDesc}>
          Our car park shade structures are custom-engineered to protect vehicles from direct sunlight, penetrating dust, and sudden rain. Built with heavy-duty structural frames and expert craftsmanship, our parking covers maintain absolute stability under high wind loads. We offer a variety of highly sought-after shade geometries:
        </p>
        <ul style={{ listStyleType: 'disc', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '5px' }}><strong>Cantilever Shades:</strong> Unobstructed parking access with sleek, one-sided support columns.</li>
          <li style={{ marginBottom: '5px' }}><strong>Pyramid Type Shades:</strong> Classic geometric stability offering maximum vertical clearance.</li>
          <li style={{ marginBottom: '5px' }}><strong>Arch Type / Umbrella Shades:</strong> Elegant curves designed for luxury residential and hospitality sectors.</li>
          <li style={{ marginBottom: '5px' }}><strong>Wave Style Structures:</strong> Dynamic, modern forms that beautifully complement contemporary facades.</li>
          <li style={{ marginBottom: '5px' }}><strong>Sail Shades:</strong> Minimalist, tensioned triangular or quad covers that create an artistic overhead canopy.</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Tensile Shade Structure Fabrication & Installation
        </h3>
        <p className={styles.secDesc}>
          Tensile structures represent the pinnacle of modern architectural fabrications, offering expansive, eye-catching, and remarkably durable shade. Through advanced membrane engineering, these lightweight yet incredibly robust designs provide massive wide-area coverage without the need for heavy, intrusive structural supports, giving an airy and open feel to the protected space.
        </p>

        <h4 style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.5rem', color: '#fff' }}>Key Engineering Features:</h4>
        <ul style={{ listStyleType: 'circle', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '20px', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '5px' }}>High-tensile membrane materials including premium PVC, PTFE, and HDPE mesh.</li>
          <li style={{ marginBottom: '5px' }}>Completely fire-retardant and 100% waterproof fabric options.</li>
          <li style={{ marginBottom: '5px' }}>Structures aggressively rated for high wind loads, sandstorms, and coastal salt exposure.</li>
          <li style={{ marginBottom: '5px' }}>Powder-coated, epoxy-painted, or hot-dip galvanized steel sub-structures ensuring zero rust.</li>
          <li style={{ marginBottom: '5px' }}>Low maintenance, easily washable surfaces with built-in UV-reflective technology.</li>
        </ul>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Applications in Dubai & Abu Dhabi Projects
        </h3>
        <p className={styles.secDesc}>Our shade structures are trusted across top-tier venues and public properties in the UAE:</p>
        <ul style={{ listStyleType: 'none', color: 'var(--silver)', marginBottom: '20px', paddingLeft: '0', lineHeight: '1.8' }}>
          <li style={{ marginBottom: '5px' }}>✓ Residential villas, high-rise apartment clusters, and luxury estates.</li>
          <li style={{ marginBottom: '5px' }}>✓ Mega shopping malls, superstores, and commercial office complexes.</li>
          <li style={{ marginBottom: '5px' }}>✓ Critical facilities including hospitals, clinics, and government headquarters.</li>
          <li style={{ marginBottom: '5px' }}>✓ Outdoor pool sides, public parks, playgrounds, and massive open-air stadiums.</li>
          <li style={{ marginBottom: '5px' }}>✓ Airports, mosques, and large educational institutions requiring high-capacity shading.</li>
        </ul>
      </>
    ),
    features: ['High-Grade HDPE/PVC Fabric', 'Cantilever & Pyramid Designs', 'Hot-Dip Galvanized Frames', 'Maximum UV Protection'],
    benefits: ['Vehicle interior protection', 'Temperature reduction', 'Weather resistance', 'Architectural enhancement']
  },
  'pergola-making': {
    title: 'Pergola Making And Installation in Abu Dhabi & Dubai UAE',
    subtitle: 'Luxury Outdoor Living Spaces',
    icon: <Grid size={48} />,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=1200&q=80',
    desc: 'Custom-designed pergolas that transform outdoor areas into high-end living spaces. From classic wooden designs to modern aluminium and steel structures, we provide durable shading solutions...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          Bond Metal Fabrication L.L.C is a leading provider of premium pergola design and construction services in Dubai and the broader UAE. Our team of expert contractors specialize in creating beautiful, highly functional pergolas that seamlessly enhance the architectural look and feel of any outdoor space.
        </p>
        <p className={styles.secDesc}>
          With over 15 years of dedicated experience in the industry, we have established our reputation as a trusted pergola manufacturer and supplier known for our high-quality craftsmanship, high-grade materials, and meticulous attention to detail. Whether it’s for a luxury villa, a private individual house, or an expansive commercial outdoor lounge, our pergolas add an immediate sense of warmth, elegance, and welcoming comfort.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Professional Manufacturing & Supply
        </h3>
        <p className={styles.secDesc}>
          As a professional pergola manufacturing company, we don't just assemble—we manufacture and install completely unique elements tailored precisely to your spatial and aesthetic needs. Additionally, we possess the vast inventory and capability to supply premium, pre-fabricated pergolas to other contractors and DIY enthusiasts across the region.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Types of Pergolas We Offer
        </h3>
        <p className={styles.secDesc}>
          Every property demands a distinct style. We offer an extensive portfolio of pergola architectures designed to integrate flawlessly into your garden, terrace, or rooftop:
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
          <ul style={{ listStyleType: 'disc', color: 'var(--silver)', paddingLeft: '20px', lineHeight: '1.8', margin: 0 }}>
            <li><strong>Wooden Pergola:</strong> Classic, rustic charm with weather-treated timber.</li>
            <li><strong>Aluminum Pergola:</strong> Sleek, modern, and entirely rust-free.</li>
            <li><strong>PVC / Vinyl Pergola:</strong> Extremely low-maintenance and versatile.</li>
            <li><strong>Retractable Pergola:</strong> Motorized louvers for adaptable sun and rain control.</li>
            <li><strong>Attached Pergola:</strong> Seamlessly extending your indoor space outwards.</li>
            <li><strong>Gazebo Pergola:</strong> Freestanding, luxurious structural centerpieces.</li>
            <li><strong>Lattice Pergola:</strong> Beautiful, intricate intersecting structures for climbing plants.</li>
          </ul>
          <ul style={{ listStyleType: 'disc', color: 'var(--silver)', paddingLeft: '20px', lineHeight: '1.8', margin: 0 }}>
            <li><strong>Modern Pergola:Minimalist, sharp architectural lines.</strong></li>
            <li><strong>Custom-Designed Pergola:</strong> Crafted specifically to your unique vision.</li>
            <li><strong>Glass Pergola:</strong> Enclosed, transparent luxury offering full weather protection.</li>
            <li><strong>Metal & Steel Pergola:</strong> Unrivaled durability and heavy-duty performance.</li>
            <li><strong>Shade Sail Pergola:</strong> Tensioned fabric incorporated into robust framing.</li>
            <li><strong>Garden & Sunshade Pergolas:</strong> Perfect for residential landscapes and pool decks.</li>
          </ul>
        </div>

        <p className={styles.secDesc} style={{ color: 'var(--gold)', marginTop: '2.5rem', fontWeight: 500 }}>
          Bond Metal L.L.C fabricates and installs pergolas in Abu Dhabi, Dubai, throughout the UAE, and across the Middle East. Contact us today to transform your outdoor space!
        </p>
      </>
    ),
    features: ['Custom Wood & Aluminum', 'Motorized Retractable Roofs', 'Weather-Treated Finishes', 'Integrated LED Lighting'],
    benefits: ['Lifestyle enhancement', 'Increased property value', 'Comfortable outdoor shading', 'Completely bespoke designs']
  },
  'handrail-fabrication': {
    title: 'Stainless Steel Handrails in Abu Dhabi & Dubai UAE',
    subtitle: 'Architectural Stainless Steel Railings',
    icon: <Hammer size={48} />,
    image: 'https://images.unsplash.com/photo-1510521212584-6353a479ff73?w=1200&q=80',
    desc: 'Our Brushed steel handrails offer a sleek and sophisticated look that is perfect for both indoor and outdoor settings...',
    fullContent: (
      <>
        <p className={styles.secDesc}>
          Our brushed and polished steel handrails offer a sleek, sophisticated architectural look that is perfect for both indoor and outdoor applications, whether in a high-end residential villa or a sprawling commercial complex. 
        </p>
        <p className={styles.secDesc}>
          The expert fabrication team at Bond Metal L.L.C offers a wide variety of handrail solutions manufactured precisely from premium steel tube, rod, and heavy-duty wire. Ranging from affordable, heavy-duty wire rope designs to our ultra-premium steel-and-glass combinations, our railings guarantee absolute rigidity, unmatched durability, and striking style. With our diverse range of engineering options, you can be certain to find the perfect handrail to suit your structural needs and budgetary framework.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Precision Stainless Steel Handrail Fabrication
        </h3>
        <p className={styles.secDesc}>
          Bond Metal L.L.C Fabrication in Dubai, UAE provides high-quality stainless steel handrail manufacturing and installation. We specialize in producing custom-made architectural safety barriers that meet exact structural loads and client specifications. 
        </p>
        <p className={styles.secDesc}>
          By utilizing marine-grade and architectural-grade stainless steel (such as Grades 304 and 316), our handrails actively resist corrosion from the harsh UAE atmosphere, humidity, and coastal salt, ensuring a pristine appearance for decades without constant maintenance.
        </p>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          The Bond Metal Railing Range
        </h3>
        <p className={styles.secDesc}>
          Our dynamic selection of handrails is designed to cater to modern minimalist structures and large-scale industrial complexes alike. Our product lineup includes:
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' }}>
          <ul style={{ listStyleType: 'disc', color: 'var(--silver)', paddingLeft: '20px', lineHeight: '1.8', margin: 0 }}>
            <li><strong>Modern Glass Railings:</strong> Seamless steel framing with tempered glass infills.</li>
            <li><strong>Capsule & Round Pipe Railings:</strong> Ergonomic designs for high-traffic corridors.</li>
            <li><strong>Spiral Staircase Railings:</strong> Precision-curved steel mapped perfectly to intricate stairs.</li>
            <li><strong>Balcony Handrails:</strong> High wind-load rated systems for luxury apartments.</li>
          </ul>
          <ul style={{ listStyleType: 'disc', color: 'var(--silver)', paddingLeft: '20px', lineHeight: '1.8', margin: 0 }}>
            <li><strong>Step & Ramp Railings:</strong> Fully compliant safety barriers for accessibility ramps.</li>
            <li><strong>S-Grip Railings:</strong> Advanced, heavy-duty structural gripping bases.</li>
            <li><strong>Wire Rope Balustrades:</strong> Industrial-chic designs utilizing marine-grade cables.</li>
            <li><strong>Brushed & Mirror Finishes:</strong> Tailored surface polishes to match surrounding interiors.</li>
          </ul>
        </div>

        <h3 style={{ fontSize: '1.5rem', margin: '2.5rem 0 1rem', color: 'var(--gold)' }}>
          Commitment to Superior Quality
        </h3>
        <p className={styles.secDesc}>
          With our unwavering commitment to quality and customer satisfaction, we ensure that every single product undergoes rigorous load-bearing and welding inspection checks at every stage of the production process. Our systems are engineered to meet strict international safety specifications and the exacting standards of our clients.
        </p>

        <p className={styles.secDesc} style={{ color: 'var(--gold)', marginTop: '2.5rem', fontWeight: 500 }}>
          Bond Metal L.L.C is a distinguished leading supplier and installer of stainless-steel handrails across the UAE and the broader Middle East regions, including Doha (Qatar), Oman, and Kuwait.
        </p>
      </>
    ),
    features: ['Grade 304 & 316 Steel', 'Glass Infill Integration', 'Rigorous Load Testing', 'Mirror & Brushed Polishes'],
    benefits: ['Maximum pedestrian safety', 'Corrosion resistance', 'Sleek modern looks', 'Code compliant installation']
  }
};

export default function ServicePage() {
  const params = useParams();
  const slug = params.slug as string;
  const data = servicesData[slug];

  if (!data) return notFound();

  return (
    <main className={styles.wrapper}>
      {/* Hero Banner */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image 
            src={data.image} 
            alt={data.title}
            fill
            className={styles.heroImg}
          />
          <div className={styles.overlay} />
        </div>
        <div className="container">
          <motion.div 
            className={styles.heroContent}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
            <div className={styles.icon}>{data.icon}</div>
            <h1 className={styles.title}>{data.title}</h1>
            <p className={styles.subtitle}>{data.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.main}>
        <div className="container">
          <div className={styles.grid}>
            
            {/* Description Side */}
            <div className={styles.description}>
              <h2 className={styles.secTitle}>Overview</h2>
              {data.fullContent ? (
                <div>
                  {data.fullContent}
                </div>
              ) : (
                <p className={styles.secDesc}>{data.desc}</p>
              )}
              
              <div className={styles.featureGrid}>
                {data.features.map((feature: string, i: number) => (
                  <div key={i} className={styles.feature}>
                    <CheckCircle2 size={20} className={styles.check} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar / Benefits */}
            <aside className={styles.sidebar}>
              <div className={styles.benefitCard}>
                <h3 className={styles.benefitTitle}>Key Benefits</h3>
                <ul className={styles.benefitList}>
                  {data.benefits.map((benefit: string, i: number) => (
                    <li key={i} className={styles.benefitItem}>
                      <ArrowRight size={14} className={styles.arrow} />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-premium">
                  Request a Quote
                </Link>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </main>
  );
}
